<?php

namespace App\Services;

use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Facades\DB;

/**
 * The app's documents: {path, data (JSON text), version}. See docs/01 and docs/03.
 *
 * Data is kept as JSON text and sent back as it is (never decoded to PHP arrays here),
 * so empty objects {} stay objects and nothing in the document changes on the way.
 */
class DocumentStore
{
    public const PATH_RE = '/^ws[a-z]?\/[A-Za-z0-9_-]{1,64}$/';
    public const COLLECTION_RE = '/^ws[a-z]?$/';
    public const MAX_BYTES = 8 * 1024 * 1024;

    /** Finances year documents: several people may save them, so each version's content is kept (the merge base). */
    public const YEAR_RE = '/^wsg\/y\d{4}$/';

    /** How the server writes JSON text: the same as the browser's JSON.stringify for anything the app stores. */
    public const JSON_FLAGS = JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_LINE_TERMINATORS | JSON_THROW_ON_ERROR;

    public static function validPath(string $path): bool
    {
        return (bool) preg_match(self::PATH_RE, $path);
    }

    /** @return array{data: ?string, version: int} */
    public function get(string $path): array
    {
        $row = DB::table('documents')->where('path', $path)->first(['data', 'version']);

        return ['data' => $row?->data, 'version' => $row ? (int) $row->version : 0];
    }

    /** Non-deleted documents of one collection: [id => JSON text]. */
    public function collection(string $collection): array
    {
        return DB::table('documents')
            ->where('collection', $collection)->whereNotNull('data')
            ->orderBy('path')->pluck('data', 'path')
            ->mapWithKeys(fn ($data, $path) => [substr($path, strpos($path, '/') + 1) => $data])
            ->all();
    }

    /**
     * The content of an earlier version of a Finances year document (kept 30 days in document_versions).
     *
     * @return array{found: bool, data: ?string}
     */
    public function version(string $path, int $version): array
    {
        $row = DB::table('document_versions')->where('path', $path)->where('version', $version)->first(['data']);

        return ['found' => (bool) $row, 'data' => $row?->data];
    }

    /**
     * Live updates: which of these documents have another version than the browser's.
     * Paths the server doesn't know count as version 0 (as in the reference server).
     *
     * @param  array<string,int>  $known  path => version the browser has
     * @return list<array{path: string, data: ?string, version: int}>
     */
    public function changedSince(array $known): array
    {
        $valid = array_values(array_filter(array_keys($known), fn ($p) => is_string($p) && self::validPath($p)));
        $current = $valid ? DB::table('documents')->whereIn('path', $valid)->pluck('version', 'path')->all() : [];

        $changed = [];
        foreach ($known as $path => $version) {
            $path = (string) $path;
            $now = (int) ($current[$path] ?? 0);
            if ($now !== (int) $version) {
                $changed[$path] = $now;
            }
        }
        if (! $changed) {
            return [];
        }

        $data = DB::table('documents')->whereIn('path', array_keys($changed))->pluck('data', 'path')->all();
        $out = [];
        foreach ($changed as $path => $version) {
            $out[] = ['path' => $path, 'data' => $data[$path] ?? null, 'version' => $version];
        }

        return $out;
    }

    /**
     * Save a whole document (or null = deleted; the row stays so pollers see it).
     * Bumps the version and writes one document_audit row with the previous JSON.
     */
    public function write(string $path, ?string $json, string $action, ?int $userId, ?string $ip): int
    {
        return $this->change($path, fn () => $json, $action, $userId, $ip)['version'];
    }

    /**
     * Read, change and save one document while it is locked, so no other save can slip in between
     * (used for the Finances merges, docs/04). $fn gets the current JSON text (null if none) and its version
     * (0 if none) and returns the new text. With $skipIfSame, nothing is written when the text does not change.
     *
     * @param  callable(?string, int): ?string  $fn
     * @return array{version: int, data: ?string, previous: ?string, written: bool}
     */
    public function change(string $path, callable $fn, string $action, ?int $userId, ?string $ip, bool $skipIfSame = false): array
    {
        for ($try = 1; ; $try++) {
            try {
                return DB::transaction(function () use ($path, $fn, $action, $userId, $ip, $skipIfSame) {
                    $row = DB::table('documents')->where('path', $path)->lockForUpdate()->first(['data', 'version']);
                    $json = $fn($row?->data, $row ? (int) $row->version : 0);
                    if ($skipIfSame && $row && $json === $row->data) {
                        return ['version' => (int) $row->version, 'data' => $json, 'previous' => $row->data, 'written' => false];
                    }
                    $now = now();
                    $bytes = $json === null ? 0 : strlen($json);

                    if ($row) {
                        $version = (int) $row->version + 1;
                        DB::table('documents')->where('path', $path)->update([
                            'data' => $json, 'version' => $version, 'bytes' => $bytes,
                            'updated_by' => $userId, 'updated_at' => $now,
                        ]);
                    } else {
                        $version = 1;
                        DB::table('documents')->insert([
                            'path' => $path, 'collection' => strstr($path, '/', true), 'data' => $json,
                            'version' => $version, 'bytes' => $bytes, 'updated_by' => $userId,
                            'created_at' => $now, 'updated_at' => $now,
                        ]);
                    }

                    DB::table('document_audit')->insert([
                        'path' => $path, 'version' => $version, 'action' => $action, 'user_id' => $userId,
                        'bytes' => $bytes, 'previous' => $row?->data, 'ip_address' => $ip, 'created_at' => $now,
                    ]);

                    if (preg_match(self::YEAR_RE, $path)) {
                        // upsert: a leftover row with this number (e.g. after a partial restore) never blocks a save
                        DB::table('document_versions')->upsert([['path' => $path, 'version' => $version, 'data' => $json, 'created_at' => $now]], ['path', 'version'], ['data', 'created_at']);
                    }

                    return ['version' => $version, 'data' => $json, 'previous' => $row?->data, 'written' => true];
                });
            } catch (UniqueConstraintViolationException $e) {
                // Two first saves of a new document at the same moment: try again, it is an update now.
                if ($try >= 3) {
                    throw $e;
                }
            }
        }
    }
}
