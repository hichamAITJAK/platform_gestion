<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\DB;

/**
 * What a manager (team leader) may read and write — docs/04 "Managers", same as mgr_view() and
 * mgr_merge() in reference-server/mock_server.py. Security is here, never only in the page.
 *
 * A (read)  = the Finances business ids the manager may see (wsg/main.spaces[].id), from
 *             ws/meta.team.members[].fin (kept in manager_finance_access by TeamSync on every save of ws/meta).
 * W (write) = the part of A shared as "Can add entries" (can_edit). The rest of A is view only (a partner).
 * Every write rule uses W, never A. Never Personal, never Debt, never another business.
 *
 * "by" on an entry = the ws/meta.team.members[].id of the team user who ADDED it (Karim's own have none).
 * It is stamped only on a manager's new entries; any edit keeps the "by" the entry already had.
 */
class ManagerFilter
{
    private const YEAR_RE = '/^wsg\/y(\d{4})$/';

    private const ID_RE = '/^[A-Za-z0-9_-]{1,64}$/';

    public function __construct(private DocumentStore $store) {}

    /**
     * This manager's Finances access right now (recomputed on every request).
     *
     * @return array{read: list<string>, write: list<string>, ro: list<string>}
     */
    public function access(User $user): array
    {
        $rows = DB::table('manager_finance_access')->where('user_id', $user->id)->get(['all_spaces', 'space_id', 'can_edit']);
        $clean = fn (array $ids) => array_values(array_unique(array_filter($ids, fn ($id) => is_string($id) && $id !== '' && $id !== 'personal')));
        if ($rows->contains(fn ($r) => (bool) $r->all_spaces)) {
            $main = self::decode($this->store->get('wsg/main')['data']);
            $all = $clean(array_map(fn ($s) => $s->id ?? null, self::objects($main->spaces ?? null)));

            return ['read' => $all, 'write' => $all, 'ro' => []];
        }
        $read = $clean($rows->pluck('space_id')->all());
        $write = $clean($rows->filter(fn ($r) => (bool) $r->can_edit)->pluck('space_id')->all());

        return ['read' => $read, 'write' => $write, 'ro' => array_values(array_diff($read, $write))];
    }

    /** A: the Finances business ids this manager may see. */
    public function allowed(User $user): array
    {
        return $this->access($user)['read'];
    }

    /** Documents a manager may read: ws/meta, wsg/main, wsg/y{YYYY} (filtered). Anything else → data null. */
    public static function readable(string $path): bool
    {
        return $path === 'ws/meta' || self::writable($path);
    }

    /** Documents a manager may write (merged): wsg/main and wsg/y{YYYY}. Anything else → 403. */
    public static function writable(string $path): bool
    {
        return $path === 'wsg/main' || (bool) preg_match(self::YEAR_RE, $path);
    }

    /** The year of a wsg/y{YYYY} path, or null. */
    public static function year(string $path): ?int
    {
        return preg_match(self::YEAR_RE, $path, $m) ? (int) $m[1] : null;
    }

    /** The part of a document a manager gets (JSON text), or null. $allowed = A. */
    public function view(string $path, ?string $json, array $allowed): ?string
    {
        if ($json === null || ! self::readable($path)) {
            return null;
        }
        $d = self::decode($json);
        $in = fn ($id) => is_string($id) && in_array($id, $allowed, true);

        if ($path === 'ws/meta') {
            $biz = [];
            foreach (self::objects($d->biz ?? null) as $b) {
                if ($in($b->fin ?? null)) {
                    $biz[] = ['id' => $b->id ?? null, 'name' => $b->name ?? null, 'color' => $b->color ?? null, 'cat' => $b->cat ?? null, 'fin' => $b->fin];
                }
            }
            $used = array_column($biz, 'cat');
            $cats = array_values(array_filter(self::objects($d->cats ?? null), fn ($c) => in_array($c->id ?? null, $used, true)));
            $out = ['v' => 3, 'cats' => $cats, 'biz' => $biz, 'projects' => [], 'trash' => [], 'team' => ['members' => []]];
        } elseif ($path === 'wsg/main') {
            $spaces = array_values(array_filter(self::objects($d->spaces ?? null), fn ($s) => $in($s->id ?? null)));
            $out = ['rate' => $d->rate ?? 10, 'years' => is_array($d->years ?? null) ? $d->years : [], 'spaces' => $spaces, 'debts' => [], 'cats' => []];
        } else {
            $out = ['entries' => array_values(array_filter(self::objects($d->entries ?? null), fn ($e) => $in($e->s ?? null)))];
        }

        return json_encode($out, DocumentStore::JSON_FLAGS);
    }

    /**
     * Does this save add an entry to a view-only business (A minus W)? Then it is refused (403).
     * An entry counts as new only if its id was never in this document (now, or in the kept history):
     * an out-of-date page that still shows an entry Karim deleted is not refused, the merge just keeps
     * the server's copy. Changing, moving or deleting a view-only entry is never refused either: the
     * merge ignores it, so nothing changes there whatever the browser sends.
     */
    public function refused(string $path, ?string $current, object $new, array $readOnly): bool
    {
        if (! $readOnly || self::year($path) === null) {
            return false;
        }
        $known = [];
        foreach (self::objects(self::decode($current)->entries ?? null) as $e) {
            if (is_string($e->id ?? null)) {
                $known[$e->id] = true;
            }
        }
        foreach (self::objects($new->entries ?? null) as $e) {
            if (! is_string($e->s ?? null) || ! in_array($e->s, $readOnly, true)) {
                continue;
            }
            $id = $e->id ?? null;
            if (! is_string($id) || ! preg_match(self::ID_RE, $id)) {
                return true;
            }
            if (! isset($known[$id]) && ! DB::table('document_audit')->where('path', $path)
                ->where('previous', 'like', '%"id":"'.str_replace('_', '\\_', $id).'"%')->exists()) {
                return true;
            }
        }

        return false;
    }

    /**
     * A manager's save, merged into what the server has: only their "can add entries" businesses
     * ($writable = W) change. $new is the decoded body data (objects). $by (their member id) is
     * stamped on the entries they add; an entry they change keeps the "by" it had (or none).
     */
    public function merge(string $path, ?string $current, object $new, array $writable, string $by): string
    {
        $cur = self::decode($current);
        $in = fn ($id) => is_string($id) && in_array($id, $writable, true);

        if ($path === 'wsg/main') {
            // Only spaces[i].projects of the manager's W spaces can change; everything else stays as on the server.
            $theirs = [];
            foreach (self::objects($new->spaces ?? null) as $s) {
                if ($in($s->id ?? null)) {
                    $theirs[$s->id] = $s;
                }
            }
            $spaces = [];
            foreach (self::objects($cur->spaces ?? null) as $s) {
                if (is_string($s->id ?? null) && isset($theirs[$s->id]) && is_array($theirs[$s->id]->projects ?? null)) {
                    $s = clone $s;
                    $s->projects = $theirs[$s->id]->projects;
                }
                $spaces[] = $s;
            }
            $cur->spaces = $spaces;
            // A year the manager's page knows about (the entry window opens a new year) is added.
            $years = is_array($cur->years ?? null) ? $cur->years : [];
            foreach (is_array($new->years ?? null) ? $new->years : [] as $y) {
                if (is_int($y) && $y >= 1900 && $y <= 2999 && ! in_array($y, $years, true)) {
                    $years[] = $y;
                }
            }
            sort($years);
            $cur->years = $years;

            return json_encode($cur, DocumentStore::JSON_FLAGS);
        }

        // wsg/y{YYYY}: the server's entries outside W stay as they are; inside W the manager's list wins
        // (add, change, delete). Order as the app keeps it: changed entries stay in place, new ones go last.
        $outside = [];
        foreach (self::objects($cur->entries ?? null) as $e) {
            if (! $in($e->s ?? null) && is_string($e->id ?? null)) {
                $outside[$e->id] = true;
            }
        }
        $theirs = $loose = [];
        foreach (self::objects($new->entries ?? null) as $e) {
            if (! $in($e->s ?? null) || (is_string($e->id ?? null) && isset($outside[$e->id]))) {
                continue;   // view only, another business, Personal, or an id that belongs to an entry outside W
            }
            if (is_string($e->id ?? null)) {
                $theirs[$e->id] = $e;
            } else {
                $loose[] = $e;
            }
        }
        $out = [];
        foreach (self::objects($cur->entries ?? null) as $e) {
            if (! $in($e->s ?? null)) {
                $out[] = $e;               // not theirs to change: untouched
            } elseif (is_string($e->id ?? null) && isset($theirs[$e->id])) {
                $out[] = self::same($e, $theirs[$e->id]) ? $e : self::withBy($theirs[$e->id], $e->by ?? null);
                unset($theirs[$e->id]);
            }                              // else: deleted by the manager
        }
        foreach ([...array_values($theirs), ...$loose] as $e) {
            $out[] = self::withBy($e, $by);   // new: added by this manager, whatever "by" the browser sent
        }
        $cur->entries = $out;

        return json_encode($cur, DocumentStore::JSON_FLAGS);
    }

    /**
     * Karim's save of a wsg/y{YYYY} document: an entry that is already on the server keeps the "by"
     * it had (or none), whatever the browser sends. His new entries are left as they are.
     */
    public static function keepAuthors(?string $current, object $new): object
    {
        if (! is_array($new->entries ?? null)) {
            return $new;
        }
        $had = [];
        foreach (self::objects(self::decode($current)->entries ?? null) as $e) {
            if (is_string($e->id ?? null)) {
                $had[$e->id] = $e->by ?? null;
            }
        }
        $new = clone $new;
        $new->entries = array_map(function ($e) use ($had) {
            return is_object($e) && is_string($e->id ?? null) && array_key_exists($e->id, $had) ? self::withBy($e, $had[$e->id]) : $e;
        }, $new->entries);

        return $new;
    }

    /** JSON text → object ({} if empty or not an object). Objects stay objects. */
    public static function decode(?string $json): object
    {
        if ($json === null) {
            return new \stdClass;
        }
        $d = json_decode($json, false, 4096);

        return is_object($d) ? $d : new \stdClass;
    }

    /** Only the objects of a list (anything else in it is ignored). */
    private static function objects(mixed $list): array
    {
        return is_array($list) ? array_values(array_filter($list, 'is_object')) : [];
    }

    /** A copy of the entry with this "by" (none when null). */
    private static function withBy(object $e, mixed $by): object
    {
        $e = clone $e;
        unset($e->by);
        if (is_string($by) && $by !== '') {
            $e->by = $by;
        }

        return $e;
    }

    /** Same entry, apart from "by" (key order does not matter). */
    private static function same(object $a, object $b): bool
    {
        $norm = function ($v) use (&$norm) {
            if (is_object($v)) {
                $v = get_object_vars($v);
                ksort($v);

                return ['{}' => array_map($norm, $v)];
            }

            return is_array($v) ? array_map($norm, $v) : $v;
        };
        $a = clone $a;
        $b = clone $b;
        unset($a->by, $b->by);

        return $norm($a) === $norm($b);
    }
}
