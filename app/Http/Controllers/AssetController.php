<?php

namespace App\Http\Controllers;

use App\Services\AssetRefs;
use App\Services\AssetStore;
use App\Services\ManagerFilter;
use App\Services\PortalFilter;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

/**
 * Files (docs/03): POST/GET/DELETE /api/assets and GET /_blob/{id}.
 * Error codes are the ones the app already understands: too_large, unsupported_type, quota_or_state, store_unavailable.
 */
class AssetController extends Controller
{
    public function __construct(private AssetStore $store) {}

    /** POST /api/assets  multipart: file, optional type → 201 {"id"} */
    public function store(Request $request): JsonResponse
    {
        $file = $request->file('file');
        if ($file && ! $file->isValid()) {
            return in_array($file->getError(), [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true)
                ? DocumentController::error(413, 'too_large', 'Files are limited to 20 MB.')
                : DocumentController::error(503, 'store_unavailable', 'The file could not be received. Try again.');
        }
        if (! $file) {
            return DocumentController::error(422, 'no_file', 'No file in the request.');
        }

        $bytes = $file->getSize();
        if ($bytes > config('workspace.assets.max_file_bytes')) {
            return DocumentController::error(413, 'too_large', 'Files are limited to 20 MB.');
        }

        // The "type" field wins over the file part's own type (as in the reference server).
        $declared = $request->input('type') ?: $file->getClientMimeType();
        $type = AssetStore::acceptedType($declared, $file->getClientOriginalName());
        if ($type === null) {
            return DocumentController::error(415, 'unsupported_type', 'This kind of file cannot be stored.');
        }

        if ($this->store->usage() + $bytes > config('workspace.assets.max_bytes')) {
            return DocumentController::error(507, 'quota_or_state', 'Storage is full. Free some space first.');
        }
        $free = @disk_free_space(storage_path('app'));
        if ($free !== false && $free < $bytes + config('workspace.assets.min_free_disk_bytes')) {
            return DocumentController::error(507, 'store_unavailable', 'The server disk is full.');
        }

        try {
            $id = $this->store->put($file->getRealPath(), $type, $file->getClientOriginalName(), $request->user()->id);
        } catch (\Throwable $e) {
            report($e);

            return DocumentController::error(503, 'store_unavailable', 'The file could not be stored. Try again.');
        }

        return response()->json(['id' => $id], 201);
    }

    /** GET /api/assets → {"assets":[{"id","bytes","type","created"}],"usage":{"bytes","maxBytes"}} */
    public function index(): JsonResponse
    {
        $rows = DB::table('assets')->whereNull('deleted_at')->orderBy('created_at')->get(['id', 'mime', 'bytes', 'created_at']);
        $assets = $rows->map(fn ($a) => [
            'id' => $a->id,
            'bytes' => (int) $a->bytes,
            'sizeBytes' => (int) $a->bytes,   // the app's "Free up space" reads sizeBytes (Claude's name); bytes is docs/03's
            'type' => $a->mime,
            'created' => $a->created_at ? strtotime($a->created_at) : null,   // seconds, as the reference server
        ])->all();

        return response()->json([
            'assets' => $assets,
            'usage' => ['bytes' => (int) $rows->sum('bytes'), 'maxBytes' => (int) config('workspace.assets.max_bytes')],
        ]);
    }

    /** DELETE /api/assets/{id} → 204 */
    public function destroy(string $id): Response|JsonResponse
    {
        if (! AssetStore::validId($id)) {
            return DocumentController::error(404, 'not_found', 'No such file.');
        }
        $this->store->delete($id);

        return response()->noContent();
    }

    /**
     * GET /_blob/{id} — the file, with its stored type, a long private cache and Range (video seek, voice notes).
     * Step 2: the owner only. Managers (step 4) and portal visitors (step 5) are added later.
     * Anyone else gets 404, so ids cannot be probed.
     */
    /**
     * A manager may open a file only if their own (filtered) Finances documents use it
     * (docs/03; in practice none).
     */
    private function managerMaySee(Request $request, string $id): bool
    {
        $filter = app(ManagerFilter::class);
        $allowed = (array) $request->attributes->get('ws.allowed', []);
        $docs = DB::table('documents')->where('collection', 'wsg')->whereNotNull('data')->pluck('data', 'path');
        foreach ($docs as $path => $json) {
            if (isset(AssetRefs::inJson($filter->view($path, $json, $allowed))[$id])) {
                return true;
            }
        }

        return false;
    }

    /** A portal visitor may open a file used by a portal this browser opened (docs/04). */
    private function portalMaySee(Request $request, string $id): bool
    {
        $filter = app(PortalFilter::class);
        foreach ((array) $request->session()->get('portal_tokens', []) as $token) {
            if (is_string($token) && $filter->mayServe($token, $id)) {
                return true;
            }
        }

        return false;
    }

    public function blob(Request $request, string $id): BinaryFileResponse|JsonResponse
    {
        $user = $request->user();
        $asset = (($user && $user->active && ($user->isOwner() || $this->managerMaySee($request, $id)))
            || $this->portalMaySee($request, $id)) ? $this->store->find($id) : null;
        if (! $asset) {
            return DocumentController::error(404, 'not_found', 'No such file.');
        }

        $headers = [
            'Content-Type' => $asset->mime,
            'Cache-Control' => 'private, max-age=31536000, immutable',
            'X-Content-Type-Options' => 'nosniff',
        ];
        // A file opened on its own (an SVG, a text file) must never run scripts on this site.
        // Not for PDFs: Chrome refuses to show a PDF in a sandboxed page.
        if (! str_starts_with($asset->mime, 'application/pdf')) {
            $headers['Content-Security-Policy'] = "default-src 'none'; img-src 'self' data:; media-src 'self'; style-src 'unsafe-inline'; sandbox";
        }

        $res = new BinaryFileResponse(AssetStore::absPath($asset->id), 200, $headers, false, null, false, true);
        $res->setPrivate()->setMaxAge(31536000)->setImmutable();

        return $res;
    }
}
