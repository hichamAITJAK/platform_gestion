<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;

/**
 * What a portal visitor (public link /portal/{token}, no account) may read — docs/04 "Portals",
 * the same as portal_view() in reference-server/mock_server.py. Read-only, always filtered here.
 * One exception (Karim, 14 Dec 2026): a note portal Karim made editable (portals[].edit === true) lets the
 * visitor save that one note, as a guest — see mayEdit() and GuestNote.
 *
 * kinds: project (its pages), board (a general vision board and its extra sheets), lib (a library item),
 *        bp (a blueprint and its items), sheet (a Drawing sheet), note (a Notebook page, wsn/<id>).
 *
 * The source of truth is ws/meta.portals. The `portals` table is a cache of it (rebuilt every time
 * ws/meta is saved), used to turn away unknown tokens fast and to keep each portal's file ids.
 */
class PortalFilter
{
    public const TOKEN_RE = '/^[A-Za-z0-9]{24}$/';

    private const KINDS = ['project', 'board', 'lib', 'bp', 'sheet', 'note'];

    private const FILES_TTL = 300;   // seconds: the file list of a portal is kept 5 minutes (docs/04)

    public function __construct(private DocumentStore $store) {}

    /** ws/meta.portals → the portals table. Run after every save of ws/meta (and after an import). */
    public function rebuild(): void
    {
        $meta = ManagerFilter::decode($this->store->get('ws/meta')['data']);
        $rows = [];
        foreach (is_array($meta->portals ?? null) ? $meta->portals : [] as $x) {
            $token = is_object($x) ? ($x->token ?? null) : null;
            if (! is_string($token) || ! preg_match(self::TOKEN_RE, $token) || isset($rows[$token])
                || ! in_array($x->kind ?? null, self::KINDS, true)) {
                continue;   // the first portal with a token wins, as in the mock
            }
            $rows[$token] = [
                'token' => $token, 'portal_id' => mb_substr((string) ($x->id ?? ''), 0, 64), 'kind' => $x->kind,
                'ref' => mb_substr(is_scalar($x->ref ?? null) ? (string) $x->ref : '', 0, 64),
                'on_flag' => ! empty($x->on), 'asset_ids' => null, 'updated_at' => now(),
            ];
        }
        DB::transaction(function () use ($rows) {
            DB::table('portals')->delete();
            foreach (array_chunk(array_values($rows), 200) as $chunk) {
                DB::table('portals')->insert($chunk);
            }
        });
    }

    /**
     * One document as this portal shows it: ['data' => JSON text or null, 'version' => int].
     * The version moves when the document or ws/meta changes (turning the portal off, a new link…),
     * so the visitor's page picks up changes on its next poll.
     */
    public function read(string $token, string $path, ?array $p = null): array
    {
        $p ??= $this->resolve($token);
        if ($path === 'ws/meta') {
            return ['data' => $p['meta'], 'version' => $p['metaVersion']];
        }
        $doc = $this->store->get($path);
        if (array_key_exists($path, $p['special'])) {
            $data = $p['special'][$path];
        } elseif (isset($p['allowed'][$path])) {
            $data = $doc['data'];
        } else {
            $data = null;
        }

        return ['data' => $data, 'version' => $p['metaVersion'] + $doc['version']];
    }

    /**
     * Live updates for a portal page: the documents whose version is not the one the browser has.
     *
     * @param  array<string,int>  $known
     * @return list<array{path: string, data: ?string, version: int}>
     */
    public function changedSince(string $token, array $known): array
    {
        $p = $this->resolve($token);
        $paths = array_values(array_filter(array_keys($known), fn ($k) => is_string($k) && DocumentStore::validPath($k)));
        $versions = $paths ? DB::table('documents')->whereIn('path', $paths)->pluck('version', 'path')->all() : [];
        $out = [];
        foreach ($known as $path => $v) {
            $path = (string) $path;
            $now = $path === 'ws/meta' ? $p['metaVersion'] : $p['metaVersion'] + (int) ($versions[$path] ?? 0);
            if ($now !== (int) $v) {
                $out[] = ['path' => $path] + (DocumentStore::validPath($path) ? $this->read($token, $path, $p) : ['data' => null, 'version' => $now]);
            }
        }

        return $out;
    }

    /**
     * May a visitor of this portal save this document? Only the note of a note portal that is on and that
     * Karim made editable (edit === true), and only while that page still exists in the Notebook.
     */
    public function mayEdit(string $token, string $path): bool
    {
        $p = $this->resolve($token);
        $x = $p['portal'];

        return $x !== null && ($x->kind ?? null) === 'note' && ($x->edit ?? null) === true
            && is_string($x->ref ?? null) && $path === 'wsn/'.$x->ref && isset($p['allowed'][$path]);
    }

    /** May a visitor of this portal open this file? Only files used by what the portal shows. */
    public function mayServe(string $token, string $id): bool
    {
        $row = DB::table('portals')->where('token', $token)->first(['asset_ids', 'updated_at', 'on_flag']);
        if (! $row || ! $row->on_flag) {
            return false;
        }
        $fresh = $row->asset_ids !== null && $row->updated_at && now()->diffInSeconds($row->updated_at, true) < self::FILES_TTL;
        if ($fresh && in_array($id, json_decode($row->asset_ids, true) ?: [], true)) {
            return true;
        }
        // Not in the kept list (or the list is old): look again — a picture may have just been added.
        $p = $this->resolve($token);
        $docs = [$p['meta']];
        foreach ($p['special'] as $json) {
            $docs[] = $json;
        }
        foreach (array_keys($p['allowed']) as $path) {
            $docs[] = $this->store->get($path)['data'];
        }
        $ids = array_keys(AssetRefs::inMany($docs));
        DB::table('portals')->where('token', $token)->update(['asset_ids' => json_encode($ids), 'updated_at' => now()]);

        return in_array($id, $ids, true);
    }

    /**
     * The portal behind a token: its ws/meta view, the documents it may show as they are ('allowed'),
     * and the documents it shows cut down ('special': wsv/main, wsy/main, wsd/main, wsn/main).
     */
    private function resolve(string $token): array
    {
        $empty = ['v' => 3, 'cats' => [], 'biz' => [], 'projects' => [], 'trash' => [], 'team' => ['members' => []]];
        $metaDoc = $this->store->get('ws/meta');
        $p = ['meta' => null, 'metaVersion' => $metaDoc['version'], 'allowed' => [], 'special' => [], 'portal' => null];

        $x = null;
        $meta = null;
        if (preg_match(self::TOKEN_RE, $token) && DB::table('portals')->where('token', $token)->exists()) {
            $meta = ManagerFilter::decode($metaDoc['data']);
            foreach (self::objects($meta->portals ?? null) as $q) {
                if (($q->token ?? null) === $token) {
                    $x = $q;
                    break;
                }
            }
        }
        if (! $x) {
            // Unknown token (or a link that was replaced): the page shows "This link does not work".
            $p['meta'] = self::enc($empty + ['portals' => []]);

            return $p;
        }

        $m = $empty + ['portals' => [$x], 'portalBase' => $meta->portalBase ?? null];
        if (! empty($x->on)) {
            $p['portal'] = $x;
            $ref = $x->ref ?? null;
            switch ($x->kind ?? null) {
                case 'project':
                    foreach (self::objects($meta->projects ?? null) as $pr) {
                        if (($pr->id ?? null) === $ref && empty($pr->archived)) {
                            $m['projects'] = [$pr];
                            $m['biz'] = array_values(array_filter(self::objects($meta->biz ?? null), fn ($b) => ($b->id ?? null) === ($pr->biz ?? null)));
                            foreach (self::objects($pr->pages ?? null) as $pg) {
                                if (is_string($pg->id ?? null)) {
                                    $p['allowed']['wsp/'.$pg->id] = true;
                                }
                            }
                            break;
                        }
                    }
                    break;

                case 'board':    // general vision boards only (not a business's board)
                    $vb = ManagerFilter::decode($this->store->get('wsv/main')['data']);
                    $bs = array_values(array_filter(self::objects($vb->boards ?? null), fn ($b) => ($b->id ?? null) === $ref && empty($b->biz)));
                    if ($bs && is_string($ref)) {
                        $p['allowed']['wsv/'.$ref] = true;
                        // Its extra sheets (app v118): wsv/<boardId>-<sheetId>, only the ones the board lists.
                        foreach (self::objects($bs[0]->sheets ?? null) as $sh) {
                            if (is_string($sh->id ?? null) && $sh->id !== '') {
                                $p['allowed']['wsv/'.$ref.'-'.$sh->id] = true;
                            }
                        }
                        $p['special']['wsv/main'] = self::enc(['boards' => $bs]);
                    }
                    break;

                case 'lib':
                case 'bp':
                    $lb = ManagerFilter::decode($this->store->get('wsy/main')['data']);
                    $items = self::objects($lb->items ?? null);
                    if ($x->kind === 'lib') {
                        $its = array_values(array_filter($items, fn ($i) => ($i->id ?? null) === $ref));
                        $bps = [];
                    } else {
                        $bps = array_values(array_filter(self::objects($lb->bps ?? null), fn ($b) => ($b->id ?? null) === $ref));
                        $refs = [];
                        foreach ($bps as $b) {
                            foreach (self::objects($b->rows ?? null) as $r) {
                                if (($r->t ?? null) === 'it' && isset($r->ref) && is_scalar($r->ref)) {
                                    $refs[] = $r->ref;
                                }
                            }
                        }
                        $its = array_values(array_filter($items, fn ($i) => in_array($i->id ?? null, $refs, true)));
                    }
                    foreach ($its as $i) {
                        if (is_string($i->id ?? null)) {
                            $p['allowed']['wsy/'.$i->id] = true;
                        }
                    }
                    $p['special']['wsy/main'] = self::enc(['items' => $its, 'bps' => $bps]);
                    break;

                case 'note':     // a Notebook page: its book is sent with only that page (no sharing list)
                    $nb = ManagerFilter::decode($this->store->get('wsn/main')['data']);
                    foreach (self::objects($nb->books ?? null) as $book) {
                        foreach (self::objects($book->pages ?? null) as $pg) {
                            if (is_string($ref) && ($pg->id ?? null) === $ref) {
                                $pg = clone $pg;
                                unset($pg->share);
                                $p['allowed']['wsn/'.$ref] = true;
                                $p['special']['wsn/main'] = self::enc(['books' => [['id' => $book->id ?? null, 'name' => '', 'pages' => [$pg]]], 'quick' => []]);
                                break 2;
                            }
                        }
                    }
                    break;

                case 'sheet':    // a Drawing sheet
                    $dw = ManagerFilter::decode($this->store->get('wsd/main')['data']);
                    $sh = array_values(array_filter(self::objects($dw->sheets ?? null), fn ($s) => ($s->id ?? null) === $ref));
                    if ($sh && is_string($ref)) {
                        $p['allowed']['wsd/'.$ref] = true;
                        $p['special']['wsd/main'] = self::enc(['sheets' => $sh]);
                    }
                    break;
            }
        }
        // Only real document paths (an odd id must never reach another kind of document).
        $p['allowed'] = array_filter($p['allowed'], fn ($v, $path) => DocumentStore::validPath($path), ARRAY_FILTER_USE_BOTH);
        $p['meta'] = self::enc($m);

        return $p;
    }

    private static function enc(mixed $v): string
    {
        return json_encode($v, DocumentStore::JSON_FLAGS);
    }

    private static function objects(mixed $list): array
    {
        return is_array($list) ? array_values(array_filter($list, 'is_object')) : [];
    }
}
