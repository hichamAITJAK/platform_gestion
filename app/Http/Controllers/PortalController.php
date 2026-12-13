<?php

namespace App\Http\Controllers;

use App\Services\DocumentStore;
use App\Services\PortalFilter;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

/**
 * Public portal links (docs/03 "Portals", docs/04): no account, read-only, only what that portal shows.
 *   GET  /portal/{token}                     the app itself (portal mode is switched on by claude-shim.js)
 *   GET  /api/portal/{token}/docs/{path}     one document, filtered (same shape as /api/docs/{path})
 *   POST /api/portal/{token}/docs/poll       live updates, filtered
 * Files: /_blob/{id} serves a visitor only the files used by a portal they opened (AssetController).
 */
class PortalController extends Controller
{
    public function __construct(private PortalFilter $portals) {}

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
