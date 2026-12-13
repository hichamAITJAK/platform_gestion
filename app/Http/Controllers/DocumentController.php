<?php

namespace App\Http\Controllers;

use App\Services\DocumentStore;
use App\Services\ManagerFilter;
use App\Services\PortalFilter;
use App\Services\TeamSync;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

/**
 * /api/docs — the app's documents (docs/03). Same answers as reference-server/mock_server.py.
 * Karim (owner) reads and writes every document as it is. A manager (team leader) gets only
 * Finances: reads are filtered and writes are merged on the server (ManagerFilter, docs/04).
 */
class DocumentController extends Controller
{
    public function __construct(private DocumentStore $store, private ManagerFilter $filter) {}

    /** The Finances businesses of a signed-in manager (set by ActiveAccount), or null for Karim. */
    private function allowed(Request $request): ?array
    {
        return $request->user()->isOwner() ? null : (array) $request->attributes->get('ws.allowed', []);
    }

    /** What this user may see of a document's JSON text. */
    private function visible(?array $allowed, string $path, ?string $json): ?string
    {
        return $allowed === null ? $json : $this->filter->view($path, $json, $allowed);
    }

    /** GET /api/docs/{path} → {"path","data","version"} (missing → data null, version 0) */
    public function show(Request $request, string $path): Response|JsonResponse
    {
        if (! DocumentStore::validPath($path)) {
            return self::badPath();
        }
        $doc = $this->store->get($path);

        return self::doc($path, $this->visible($this->allowed($request), $path, $doc['data']), $doc['version']);
    }

    /** PUT /api/docs/{path}  body {"data": <json>} → {"path","data","version"} */
    public function update(Request $request, string $path): Response|JsonResponse
    {
        if (! DocumentStore::validPath($path)) {
            return self::badPath();
        }

        $raw = $request->getContent();
        if (strlen($raw) > DocumentStore::MAX_BYTES + 1024) {
            return self::tooLarge();
        }

        // Decode to objects (not PHP arrays) so {} stays {} and [] stays [].
        try {
            $body = json_decode($raw, false, 4096, JSON_THROW_ON_ERROR);
        } catch (\JsonException) {
            return self::error(400, 'bad_json', 'The body is not valid JSON.');
        }
        if (! $body instanceof \stdClass || ! property_exists($body, 'data')) {
            return self::error(400, 'bad_json', 'The body must be {"data": …}.');
        }

        $allowed = $this->allowed($request);
        if ($allowed !== null) {
            return $this->managerUpdate($request, $path, $body->data, $allowed);
        }

        if (ManagerFilter::year($path) !== null && $body->data instanceof \stdClass) {
            // Finances entries: an entry already on the server keeps its "by" (who added it), docs/04.
            return $this->ownerYearUpdate($request, $path, $body->data);
        }

        $json = $body->data === null ? null : json_encode($body->data, DocumentStore::JSON_FLAGS);
        if ($json !== null && strlen($json) > DocumentStore::MAX_BYTES) {
            return self::tooLarge();
        }

        $version = $this->store->write($path, $json, 'put', $request->user()->id, $request->ip());
        if ($path === 'ws/meta') {
            $this->afterMetaSaved();
        }

        return self::doc($path, $json, $version);
    }

    /** Karim's save of wsg/y{YYYY}: as sent, except that entries already on the server keep their "by". */
    private function ownerYearUpdate(Request $request, string $path, \stdClass $data): Response|JsonResponse
    {
        $tooBig = false;
        $res = $this->store->change($path, function (?string $current) use ($data, &$tooBig) {
            $json = json_encode(ManagerFilter::keepAuthors($current, $data), DocumentStore::JSON_FLAGS);
            if (strlen($json) > DocumentStore::MAX_BYTES) {
                $tooBig = true;

                return $current;
            }

            return $json;
        }, 'put', $request->user()->id, $request->ip());
        if ($tooBig) {
            return self::tooLarge();
        }

        return self::doc($path, $res['data'], $res['version']);
    }

    /**
     * A manager's save (docs/04): only wsg/main and wsg/y{YYYY}, merged into the server's document so
     * only their "can add entries" businesses (W) change. A new entry for a view-only business → 403.
     * Answers with the merged document, filtered to what they may read (A).
     */
    private function managerUpdate(Request $request, string $path, mixed $data, array $allowed): Response|JsonResponse
    {
        $writable = (array) $request->attributes->get('ws.writable', []);
        $readOnly = (array) $request->attributes->get('ws.readonly', []);
        if (! ManagerFilter::writable($path) || ! $allowed) {
            return self::error(403, 'forbidden', 'Managers only change Finances.');
        }
        if (! $writable) {
            return self::viewOnly();
        }
        $data ??= new \stdClass;
        if (! $data instanceof \stdClass) {
            return self::error(400, 'bad_json', 'The data must be an object.');
        }
        $userId = $request->user()->id;
        $by = (string) $request->user()->member_id;

        $tooBig = $refused = false;
        $res = $this->store->change($path, function (?string $current) use ($path, $data, $writable, $readOnly, $by, &$tooBig, &$refused) {
            if ($this->filter->refused($path, $current, $data, $readOnly)) {
                $refused = true;

                return $current;
            }
            $merged = $this->filter->merge($path, $current, $data, $writable, $by);
            if (strlen($merged) > DocumentStore::MAX_BYTES) {
                $tooBig = true;

                return $current;
            }

            return $merged;
        }, 'merge', $userId, $request->ip(), true);
        if ($refused) {
            return self::viewOnly();
        }
        if ($tooBig) {
            return self::tooLarge();
        }

        // A new year: add it to wsg/main.years so Karim's page finds the new document.
        $year = ManagerFilter::year($path);
        if ($year !== null && $res['written'] && $res['previous'] === null) {
            $this->store->change('wsg/main', function (?string $main) use ($year) {
                if ($main === null) {
                    return null;
                }
                $m = ManagerFilter::decode($main);
                $years = is_array($m->years ?? null) ? $m->years : [];
                if (in_array($year, $years, true)) {
                    return $main;
                }
                $years[] = $year;
                sort($years);
                $m->years = $years;

                return json_encode($m, DocumentStore::JSON_FLAGS);
            }, 'merge', $userId, $request->ip(), true);
        }

        return self::doc($path, $this->filter->view($path, $res['data'], $allowed), $res['version']);
    }

    /**
     * Karim saved ws/meta: bring the team leaders' accounts in line with the Team page, and the portal
     * cache in line with the portal links. Never fails the save.
     */
    private function afterMetaSaved(): void
    {
        try {
            app(PortalFilter::class)->rebuild();
        } catch (\Throwable $e) {
            report($e);
        }
        try {
            app(TeamSync::class)->run();
        } catch (\Throwable $e) {
            report($e);
        }
    }

    /** DELETE /api/docs/{path} → {"path","version"}; the row stays with data NULL so pollers see it. */
    public function destroy(Request $request, string $path): JsonResponse
    {
        if (! DocumentStore::validPath($path)) {
            return self::badPath();
        }
        if ($this->allowed($request) !== null) {
            return self::error(403, 'forbidden', 'Managers only change Finances.');
        }
        $version = $this->store->write($path, null, 'delete', $request->user()->id, $request->ip());
        if ($path === 'ws/meta') {
            $this->afterMetaSaved();
        }

        return response()->json(['path' => $path, 'version' => $version], 200, [], JSON_UNESCAPED_SLASHES);
    }

    /** GET /api/docs?collection=wsp → {"docs":[{"id","data"}]} (non-deleted docs; used by the Backup page) */
    public function index(Request $request): Response
    {
        $c = (string) $request->query('collection', '');
        $allowed = $this->allowed($request);
        // A manager lists only the documents they may read (ws/meta, wsg/*), filtered.
        $docs = preg_match(DocumentStore::COLLECTION_RE, $c) && ($allowed === null || in_array($c, ['ws', 'wsg'], true))
            ? $this->store->collection($c) : [];

        $parts = [];
        foreach ($docs as $id => $data) {
            $data = $this->visible($allowed, $c.'/'.$id, $data);
            if ($data !== null) {
                $parts[] = '{"id":'.self::str((string) $id).',"data":'.$data.'}';
            }
        }

        return self::json('{"docs":['.implode(',', $parts).']}');
    }

    /** POST /api/docs/poll  {"paths":{"wst/main":12}} → {"changed":[{"path","data","version"}]} */
    public function poll(Request $request): Response|JsonResponse
    {
        $paths = $request->json('paths', []);
        if (! is_array($paths)) {
            return self::error(400, 'bad_body', 'paths must be an object.');
        }
        if (count($paths) > 2000) {
            return self::error(400, 'too_many_paths', 'Too many documents in one poll.');
        }

        $allowed = $this->allowed($request);
        $parts = [];
        foreach ($this->store->changedSince($paths) as $c) {
            $data = $this->visible($allowed, $c['path'], $c['data']);
            $parts[] = '{"path":'.self::str($c['path']).',"data":'.($data ?? 'null').',"version":'.$c['version'].'}';
        }

        return self::json('{"changed":['.implode(',', $parts).']}');
    }

    // ---- helpers: the stored JSON text goes out as it is, never decoded and re-encoded ----

    public static function doc(string $path, ?string $data, int $version): Response
    {
        return self::json('{"path":'.self::str($path).',"data":'.($data ?? 'null').',"version":'.$version.'}');
    }

    private static function json(string $body): Response
    {
        return response($body, 200, ['Content-Type' => 'application/json']);
    }

    private static function str(string $s): string
    {
        return json_encode($s, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }

    public static function error(int $status, string $code, string $message): JsonResponse
    {
        return response()->json(['code' => $code, 'message' => $message], $status);
    }

    public static function viewOnly(): JsonResponse
    {
        return self::error(403, 'view_only', 'You can only look at this business, not add to it.');
    }

    public static function badPath(): JsonResponse
    {
        return self::error(400, 'bad_path', 'Not a valid document path.');
    }

    public static function tooLarge(): JsonResponse
    {
        return self::error(413, 'too_large', 'Documents are limited to 8 MB.');
    }
}
