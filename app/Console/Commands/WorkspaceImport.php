<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Services\DocumentStore;
use App\Services\TeamSync;
use App\Services\WorkspaceCounts;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

/**
 * Imports the Backup file downloaded from the workspace on Claude (docs/07).
 *
 *   php artisan workspace:import backup.json                  import (or re-import) everything
 *   php artisan workspace:import backup.json --dry-run        only check the file and show the counts
 *   php artisan workspace:import backup.json --delete-others  also delete server documents that are not in the file
 *   php artisan workspace:import backup.json --invite         also e-mail the team leaders their invite (docs/07: only when Karim says so)
 *
 * Format: {"app":"karim-workspace","v":3,"at":…,"meta":{…ws/meta…},"docs":{"wst/main":{…},…}}.
 * Everything is checked first, then written in one transaction (all or nothing). Re-runnable: unchanged
 * documents are left alone, changed ones get a new version (open browsers pick them up) and an audit row
 * with the previous JSON. The logins vault is stored as it is, never opened or printed.
 */
class WorkspaceImport extends Command
{
    protected $signature = 'workspace:import {file : The Backup .json from the workspace}
        {--owner= : E-mail of the owner account (default: the only owner)}
        {--dry-run : Check the file and show the counts, write nothing}
        {--delete-others : Delete documents on the server that are not in the file}
        {--invite : E-mail the team leaders their "set your password" invite}';

    protected $description = "Import Karim's Backup file (all documents) into the database";

    public function handle(DocumentStore $store): int
    {
        @ini_set('memory_limit', '1024M');
        $file = (string) $this->argument('file');
        if (! is_file($file)) {
            $this->error("File not found: {$file}");

            return self::FAILURE;
        }

        // ---- 1. Read and check everything before writing anything ----
        try {
            $j = json_decode(file_get_contents($file), false, 4096, JSON_THROW_ON_ERROR);
        } catch (\JsonException $e) {
            $this->error('This is not a valid JSON file ('.$e->getMessage().'). Nothing was imported.');

            return self::FAILURE;
        }
        if (! $j instanceof \stdClass || ($j->app ?? null) !== 'karim-workspace') {
            $this->error('This file is not a Karim\'s Workspace backup ("app" must be "karim-workspace"). Nothing was imported.');

            return self::FAILURE;
        }
        if (! isset($j->meta) || ! $j->meta instanceof \stdClass) {
            $this->error('The backup has no "meta" (ws/meta). Nothing was imported.');

            return self::FAILURE;
        }
        $docsIn = $j->docs ?? new \stdClass;
        if (! $docsIn instanceof \stdClass) {
            $this->error('"docs" must be an object of path → document. Nothing was imported.');

            return self::FAILURE;
        }

        $flags = DocumentStore::JSON_FLAGS;
        $docs = ['ws/meta' => json_encode($j->meta, $flags)];
        $bad = $skipped = $big = [];
        foreach (get_object_vars($docsIn) as $path => $data) {
            $path = (string) $path;
            if (! DocumentStore::validPath($path)) {
                $bad[] = $path;

                continue;
            }
            if ($path === 'ws/meta') {
                $skipped[] = 'ws/meta (inside "docs"; the "meta" field is used)';

                continue;
            }
            if (! $data instanceof \stdClass) {          // same rule as the app's own Restore: documents are objects
                $skipped[] = $path.($data === null ? ' (empty)' : ' (not an object)');

                continue;
            }
            $docs[$path] = json_encode($data, $flags);
        }
        if ($bad) {
            $this->error(count($bad).' document path(s) are not valid: '.implode(', ', array_slice($bad, 0, 10)).'. Nothing was imported.');

            return self::FAILURE;
        }
        foreach ($docs as $path => $json) {
            if (strlen($json) > DocumentStore::MAX_BYTES) {
                $big[] = $path.' ('.round(strlen($json) / 1048576, 1).' MB)';
            }
        }

        // ---- 2. What will change ----
        $current = DB::table('documents')->pluck('data', 'path')->all();
        $new = $changed = $same = 0;
        foreach ($docs as $path => $json) {
            if (! array_key_exists($path, $current) || $current[$path] === null) {
                $new++;
            } elseif ($current[$path] === $json) {
                $same++;
            } else {
                $changed++;
            }
        }
        $others = array_keys(array_filter($current, fn ($d, $p) => $d !== null && ! isset($docs[$p]), ARRAY_FILTER_USE_BOTH));
        sort($others);

        $this->info('Backup from '.($j->at ?? 'unknown date').' — '.count($docs).' documents.');
        $this->table(['In the workspace', 'Count'], WorkspaceCounts::rows($docs));

        $perCollection = [];
        foreach (array_keys($docs) as $p) {
            $c = strstr($p, '/', true);
            $perCollection[$c] = ($perCollection[$c] ?? 0) + 1;
        }
        ksort($perCollection);
        $this->line('Documents per collection: '.implode(', ', array_map(fn ($c, $k) => "{$c} {$k}", array_keys($perCollection), $perCollection)));
        $this->line("New: {$new}   Changed: {$changed}   Unchanged: {$same}");
        foreach ($skipped as $s) {
            $this->warn("Skipped: {$s}");
        }
        foreach ($big as $b) {
            $this->warn("Over 8 MB, imported but the app cannot save it again until it is smaller: {$b}");
        }
        if ($others) {
            $this->warn(count($others).' document(s) on the server are not in this backup: '.implode(', ', array_slice($others, 0, 15)).(count($others) > 15 ? ', …' : ''));
            $this->line($this->option('delete-others') ? '  → they will be deleted (kept 30 days in the audit table).' : '  → kept. Use --delete-others to delete them.');
        }

        if ($this->option('dry-run')) {
            $this->info('Dry run: nothing was written.');

            return self::SUCCESS;
        }

        $owner = $this->owner();
        if (! $owner) {
            return self::FAILURE;
        }

        // ---- 3. Write, all or nothing ----
        DB::transaction(function () use ($docs, $current, $others, $store, $owner) {
            foreach ($docs as $path => $json) {
                if (($current[$path] ?? null) !== $json) {
                    $store->write($path, $json, 'import', $owner->id, null);
                }
            }
            if ($this->option('delete-others')) {
                foreach ($others as $path) {
                    $store->write($path, null, 'import', $owner->id, null);
                }
            }
        });

        $this->info('Imported. '.($new + $changed).' document(s) written'.($this->option('delete-others') && $others ? ', '.count($others).' deleted' : '').'.');

        app(\App\Services\PortalFilter::class)->rebuild();   // portal links as they are in this backup

        // Team page → manager accounts. Invite e-mails only with --invite (docs/07).
        WorkspaceTeamSync::report($this, app(TeamSync::class)->run(false, (bool) $this->option('invite')), (bool) $this->option('invite'));

        $this->line('Next: php artisan workspace:import-assets <files.zip>  (the uploaded files are not in this backup).');

        return self::SUCCESS;
    }

    private function owner(): ?User
    {
        if ($email = $this->option('owner')) {
            $u = User::where('email', $email)->where('role', 'owner')->first();
            if (! $u) {
                $this->error("No owner account with the e-mail {$email}.");
            }

            return $u;
        }
        $owners = User::where('role', 'owner')->get();
        if ($owners->count() === 1) {
            return $owners->first();
        }
        $this->error($owners->isEmpty()
            ? 'There is no owner account yet. Create it first: php artisan workspace:owner'
            : 'There is more than one owner. Say which one with --owner=e-mail.');

        return null;
    }
}
