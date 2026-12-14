<?php

namespace App\Http\Controllers;

use App\Services\DocumentStore;
use App\Services\GuestNote;
use App\Services\PortalFilter;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

/**
 * Public portal links (docs/03 "Portals", docs/04): no account, read-only, only what that portal shows.
 *   GET  /portal/{token}                     the app itself (portal mode is switched on by claude-shim.js)
 *   GET  /api/portal/{token}/docs/{path}     one document, filtered (same shape as /api/docs/{path})
 *   POST /api/portal/{token}/docs/poll       live updates, filtered
 *   PUT  /api/portal/{token}/docs/{path}     only the note of an editable note portal, saved as a guest (GuestNote)
 * Files: /_blob/{id} serves a visitor only the files used by a portal they opened (AssetController).
 */
class PortalController extends Controller
{
    public function __construct(private PortalFilter $portals, private DocumentStore $store) {}

    public function page(Request $request, string $token): Response
    {
        // Remember which portals this browser opened, so /_blob/{id} can show their pictures.
        $opened = array_values(array_unique([...array_slice((array) $request->session()->get('portal_tokens', []), -19), $token]));
        $request->session()->put('portal_tokens', $opened);

        return AppShellController::page(null);   // same app, no ws-user (no account)
    }

    public function show(string $token, string $path): Response
    {
        $doc = $this->portals->read($token, $path);

        return DocumentController::doc($path, $doc['data'], $doc['version']);
    }

    /** A guest's save of the note of an editable note portal (no account: user_id stays empty in document_audit). */
    public function update(Request $request, string $token, string $path): Response|JsonResponse
    {
        if (! DocumentStore::validPath($path)) {
            return DocumentController::badPath();
        }
        $raw = $request->getContent();
        if (strlen($raw) > GuestNote::MAX_BYTES) {
            return DocumentController::tooLarge();
        }
        if (! $this->portals->mayEdit($token, $path)) {
            return DocumentController::error(403, 'read_only', 'This portal is read-only.');
        }
        try {
            $body = json_decode($raw, false, 512, JSON_THROW_ON_ERROR);
        } catch (\JsonException) {
            return DocumentController::error(400, 'bad_json', 'The body is not valid JSON.');
        }
        $data = $body instanceof \stdClass ? ($body->data ?? null) : null;
        if (! $data instanceof \stdClass || ! is_array($data->blocks ?? null)) {
            return DocumentController::error(400, 'bad_json', 'The body must be {"data": {"blocks": […]}}.');
        }

        $tooBig = false;
        $this->store->change($path, function (?string $current) use ($data, &$tooBig) {
            $json = GuestNote::merge($current, $data);
            if (strlen($json) > DocumentStore::MAX_BYTES) {
                $tooBig = true;

                return $current;
            }

            return $json;
        }, 'put', null, $request->ip(), true);
        if ($tooBig) {
            return DocumentController::tooLarge();
        }
        $doc = $this->portals->read($token, $path);

        return DocumentController::doc($path, $doc['data'], $doc['version']);
    }

    public function poll(Request $request, string $token): Response|JsonResponse
    {
        $paths = $request->json('paths', []);
        if (! is_array($paths)) {
            return DocumentController::error(400, 'bad_body', 'paths must be an object.');
        }
        if (count($paths) > 500) {
            return DocumentController::error(400, 'too_many_paths', 'Too many documents in one poll.');
        }
        $parts = [];
        foreach ($this->portals->changedSince($token, $paths) as $c) {
            $parts[] = '{"path":'.json_encode($c['path'], DocumentStore::JSON_FLAGS).',"data":'.($c['data'] ?? 'null').',"version":'.$c['version'].'}';
        }

        return response('{"changed":['.implode(',', $parts).']}', 200, ['Content-Type' => 'application/json']);
    }
}
