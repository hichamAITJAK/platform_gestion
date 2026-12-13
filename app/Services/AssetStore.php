<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

/**
 * Uploaded files (docs/03 "Files"). Bytes on disk at storage/app/assets/{aa}/{id}, a row in `assets`.
 * Also used by `workspace:import-assets` (step 3), which keeps Claude's asset ids.
 */
class AssetStore
{
    public const ID_RE = '/^[A-Za-z0-9_-]{1,64}$/';

    public static function validId(string $id): bool
    {
        return (bool) preg_match(self::ID_RE, $id);
    }

    /** 32 random url-safe characters (24 random bytes). */
    public static function newId(): string
    {
        return rtrim(strtr(base64_encode(random_bytes(24)), '+/', '-_'), '=');
    }

    public static function relPath(string $id): string
    {
        return substr($id, 0, 2).'/'.$id;
    }

    public static function absPath(string $id): string
    {
        return Storage::disk('assets')->path(self::relPath($id));
    }

    /**
     * The type to store, or null if it is not allowed. Parameters (";codecs=opus") are kept;
     * the main type must be in the list. No type → guessed from the file name's extension.
     */
    public static function acceptedType(?string $type, ?string $name): ?string
    {
        $type = strtolower(trim((string) $type));
        if (! preg_match('#^[a-z0-9.+-]+/[a-z0-9.+-]+(\s*;\s*[a-z0-9.+-]+=[a-z0-9.+"\', -]*)*$#', $type)) {
            $type = '';
        }
        $main = trim(explode(';', $type)[0]);

        if ($main === '' || $main === 'application/octet-stream') {
            $ext = strtolower(pathinfo((string) $name, PATHINFO_EXTENSION));
            $main = $type = config('workspace.assets.extensions')[$ext] ?? '';
        }

        return in_array($main, config('workspace.assets.types'), true) ? substr($type, 0, 120) : null;
    }

    /** Bytes used by the files that are not deleted. */
    public function usage(): int
    {
        return (int) DB::table('assets')->whereNull('deleted_at')->sum('bytes');
    }

    /** Copy a file into the store under $id (new random id when null). Returns the id. */
    public function put(string $sourcePath, string $mime, ?string $name, ?int $userId, ?string $id = null): string
    {
        $id ??= self::newId();
        $bytes = filesize($sourcePath);
        $sha = hash_file('sha256', $sourcePath);

        $disk = Storage::disk('assets');
        $stream = fopen($sourcePath, 'rb');
        try {
            $disk->writeStream(self::relPath($id), $stream);
        } finally {
            if (is_resource($stream)) {
                fclose($stream);
            }
        }

        try {
            DB::table('assets')->upsert([[
                'id' => $id, 'mime' => $mime, 'bytes' => $bytes, 'name' => $name !== null ? mb_substr($name, 0, 255) : null,
                'sha256' => $sha, 'uploaded_by' => $userId, 'created_at' => now(), 'deleted_at' => null,
            ]], ['id'], ['mime', 'bytes', 'name', 'sha256', 'uploaded_by', 'created_at', 'deleted_at']);
        } catch (\Throwable $e) {
            $disk->delete(self::relPath($id));
            throw $e;
        }

        return $id;
    }

    /** Soft delete: hidden from the list and /_blob at once; the file is purged after 30 days (step 6). */
    public function delete(string $id): void
    {
        DB::table('assets')->where('id', $id)->whereNull('deleted_at')->update(['deleted_at' => now()]);
    }

    /** @return object{id:string,mime:string,bytes:int}|null  a live (not deleted) asset whose file exists */
    public function find(string $id): ?object
    {
        if (! self::validId($id)) {
            return null;
        }
        $row = DB::table('assets')->where('id', $id)->whereNull('deleted_at')->first(['id', 'mime', 'bytes']);

        return $row && is_file(self::absPath($id)) ? $row : null;
    }
}
