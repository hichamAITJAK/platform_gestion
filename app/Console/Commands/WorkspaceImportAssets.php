<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Services\AssetRefs;
use App\Services\AssetStore;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

/**
 * Imports the uploaded files exported from the workspace on Claude (docs/07, "Export all files").
 *
 *   php artisan workspace:import-assets files.zip     (or a folder with the unzipped files)
 *
 * Expected: one file per asset named {aid}.{ext} (any folder inside the zip), plus assets.json
 * [{"aid","name","type","bytes"}]. Each file is stored under the SAME id, so the documents need no change.
 * Re-runnable: a file already stored with the same content is skipped. File names are only used to read the
 * id, never to build a path on the server. At the end it checks every file id the documents use.
 */
class WorkspaceImportAssets extends Command
{
    protected $signature = 'workspace:import-assets {source : The files .zip (or a folder of unzipped files)}';

    protected $description = 'Import the uploaded files (same ids as on Claude) and check that every file the pages use is there';

    public function handle(AssetStore $store): int
    {
        $source = (string) $this->argument('source');
        $isDir = is_dir($source);
        if (! $isDir && ! is_file($source)) {
            $this->error("Not found: {$source}");

            return self::FAILURE;
        }

        // ---- list the entries: [relative name => reader returning a local file path] ----
        $zip = null;
        $entries = [];
        if ($isDir) {
            $base = rtrim(str_replace('\\', '/', realpath($source)), '/');
            $it = new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($source, \FilesystemIterator::SKIP_DOTS));
            foreach ($it as $f) {
                if ($f->isFile()) {
                    $path = str_replace('\\', '/', $f->getRealPath());
                    $entries[substr($path, strlen($base) + 1)] = fn () => $path;
                }
            }
        } else {
            if (! class_exists(\ZipArchive::class)) {
                $this->error('PHP\'s zip extension is not on. Unzip the file and give the folder instead.');

                return self::FAILURE;
            }
            $zip = new \ZipArchive;
            if ($zip->open($source) !== true) {
                $this->error('This is not a zip file that can be opened.');

                return self::FAILURE;
            }
            for ($i = 0; $i < $zip->numFiles; $i++) {
                $name = $zip->getNameIndex($i);
                if ($name !== false && ! str_ends_with($name, '/')) {
                    $entries[$name] = fn () => $this->extract($zip, $name);
                }
            }
        }

        // ---- assets.json (the shortest path wins, normally the root) ----
        $manifest = [];
        $mName = collect(array_keys($entries))->filter(fn ($n) => basename($n) === 'assets.json')->sortBy(fn ($n) => strlen($n))->first();
        if ($mName) {
            $p = $entries[$mName]();
            $list = json_decode((string) file_get_contents($p), true);
            if (! $isDir) {
                @unlink($p);
            }
            foreach (is_array($list) ? $list : [] as $a) {
                if (is_array($a) && isset($a['aid']) && is_string($a['aid'])) {
                    $manifest[$a['aid']] = $a;
                }
            }
            unset($entries[$mName]);
        } else {
            $this->warn('No assets.json found: file types come from the file names.');
        }

        $owners = User::where('role', 'owner')->pluck('id');
        $ownerId = $owners->count() === 1 ? $owners->first() : null;

        $done = $same = $bytes = 0;
        $badNames = $seen = $typeFixed = [];
        $bar = $this->output->createProgressBar(count($entries));
        foreach ($entries as $name => $read) {
            $bar->advance();
            $file = basename($name);
            $aid = explode('.', $file, 2)[0];
            if (! AssetStore::validId($aid)) {
                $badNames[] = $name;

                continue;
            }
            $seen[$aid] = true;
            $info = $manifest[$aid] ?? [];
            $origName = isset($info['name']) && is_string($info['name']) && $info['name'] !== '' ? $info['name'] : $file;
            $type = $this->type((string) ($info['type'] ?? ''), $origName, $file);
            if ($type === 'application/octet-stream' && ! empty($info['type'])) {
                $typeFixed[] = "{$aid} ({$info['type']})";
            }

            $path = $read();
            try {
                $sha = hash_file('sha256', $path);
                $row = DB::table('assets')->where('id', $aid)->first(['sha256', 'deleted_at', 'mime']);
                if ($row && $row->sha256 === $sha && $row->deleted_at === null && $row->mime === $type && is_file(AssetStore::absPath($aid))) {
                    $same++;

                    continue;
                }
                $bytes += filesize($path);
                $store->put($path, $type, $origName, $ownerId, $aid);
                $done++;
            } finally {
                if (! $isDir) {
                    @unlink($path);
                }
            }
        }
        $bar->finish();
        $this->newLine(2);
        $zip?->close();

        // ---- check against what the documents use ----
        $stored = DB::table('assets')->whereNull('deleted_at')->pluck('id')->flip()->all();
        $used = AssetRefs::inMany(DB::table('documents')->whereNotNull('data')->pluck('data'));
        $missing = array_keys(array_diff_key($used, $stored));
        $listedNotInZip = array_keys(array_diff_key($manifest, $seen));
        $unused = array_keys(array_diff_key($seen, $used));

        $this->table(['Files', 'Count'], [
            ['Imported now', $done.' ('.round($bytes / 1048576, 1).' MB)'],
            ['Already there (same content)', $same],
            ['Skipped: name is not a file id', count($badNames)],
            ['In assets.json but not in the zip', count($listedNotInZip)],
            ['Used by your pages', count($used)],
            ['Used by your pages but MISSING on the server', count($missing)],
            ['In the zip but not used by any page', count($unused)],
        ]);
        foreach ($badNames as $n) {
            $this->warn("Skipped (name is not a file id): {$n}");
        }
        if ($typeFixed) {
            $this->warn('Stored as "application/octet-stream" (type not allowed on the server, file kept): '.implode(', ', array_slice($typeFixed, 0, 10)));
        }
        if ($missing) {
            $this->error('Missing files (pages show them as broken): '.implode(', ', array_slice($missing, 0, 20)).(count($missing) > 20 ? ', …' : ''));
            $this->line('Import the documents first (workspace:import), and check the zip has every file.');
        } else {
            $this->info('Every file your pages use is on the server.');
        }
        if ($unused) {
            $this->line('Files not used by any page can be removed later with the app\'s "Free up space".');
        }

        return $missing ? self::FAILURE : self::SUCCESS;
    }

    /** Copy one zip entry to a temporary file and return its path. */
    private function extract(\ZipArchive $zip, string $name): string
    {
        $tmp = tempnam(sys_get_temp_dir(), 'wsasset');
        $in = $zip->getStream($name);
        $out = fopen($tmp, 'wb');
        stream_copy_to_stream($in, $out);
        fclose($in);
        fclose($out);

        return $tmp;
    }

    /**
     * Type to store: an allowed type (or one guessed from the name) is kept; any image/audio/video type is
     * kept too (it was on Claude already); anything else becomes application/octet-stream (download only).
     */
    private function type(string $type, string $origName, string $file): string
    {
        $ok = AssetStore::acceptedType($type, $origName) ?? AssetStore::acceptedType($type, $file);
        if ($ok !== null) {
            return $ok;
        }
        $t = strtolower(trim($type));
        if (preg_match('#^(image|audio|video)/[a-z0-9.+-]+(\s*;\s*[a-z0-9.+-]+=[a-z0-9.+"\', -]*)*$#', $t)) {
            return substr($t, 0, 120);
        }

        return 'application/octet-stream';
    }
}
