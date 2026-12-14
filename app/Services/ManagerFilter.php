<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\DB;

/**
 * What a team user (Manager or Partner, app v128) may read and write — docs/04 "Team users: Manager and
 * Partner", as mgr_view(), people(), team_merge(), member_role() and merge_entries() in
 * reference-server/mock_server.py. Security is here, never only in the page.
 *
 * A = the Finances business ids of this team user (wsg/main.spaces[].id), from ws/meta.team.members[].fin
 *     (kept in manager_finance_access by TeamSync on every save of ws/meta). Read AND write use A.
 *     fin.all (managers only) = every business; otherwise fin.spaces (an old fin.view counts too).
 *
 * Entries (wsg/y{YYYY}):
 *  - "by"  = the member id of who ADDED the entry: set by the server on new entries, kept on edits.
 *  - "for" = a manager adds entries for Karim ("owner") or for a partner of that business.
 *  - A manager changes or deletes any entry in A, and adds entries for Karim or a partner.
 *  - A partner only looks (since 14 Dec 2026): his saves change nothing (DocumentController).
 *  - A server entry that lives in another business is never touched.
 *  - Personal expenses (entries with s = "personal") are in A only for a manager Karim shared them with
 *    (fin.personal, since 14 Dec 2026). Never for a partner; Debt is never shared.
 */
class ManagerFilter
{
    private const YEAR_RE = '/^wsg\/y(\d{4})$/';

    private const ID_RE = '/^[A-Za-z0-9_-]{1,64}$/';

    /** The "business id" of Personal expenses entries, and of its row in manager_finance_access. */
    public const PERSONAL = 'personal';

    public function __construct(private DocumentStore $store) {}

    /** A: the Finances business ids this team user may see and write (recomputed on every request). */
    public function allowed(User $user): array
    {
        $rows = DB::table('manager_finance_access')->where('user_id', $user->id)->get(['all_spaces', 'space_id']);
        $A = $rows->contains(fn ($r) => (bool) $r->all_spaces) ? $this->allSpaces() : self::clean($rows->pluck('space_id')->all());
        if ($user->role === 'manager' && $rows->contains(fn ($r) => $r->space_id === self::PERSONAL)) {
            $A[] = self::PERSONAL;     // Karim shared his Personal expenses with this manager
        }

        return $A;
    }

    /** Has this manager been given Karim's Personal expenses? (shown in ws-user as "per") */
    public static function hasPersonal(User $user): bool
    {
        return $user->role === 'manager'
            && DB::table('manager_finance_access')->where('user_id', $user->id)->where('space_id', self::PERSONAL)->exists();
    }

    /** Every Finances business id (wsg/main.spaces[].id). */
    public function allSpaces(?object $main = null): array
    {
        $main ??= self::decode($this->store->get('wsg/main')['data']);

        return self::clean(array_map(fn ($s) => $s->id ?? null, self::objects($main->spaces ?? null)));
    }

    /**
     * The role of a ws/meta.team.members[] entry, as the app's memRole(): "partner" if role is "partner",
     * or (old data, no role) if fin has only "view" businesses; otherwise "manager".
     */
    public static function memberRole(object $m): string
    {
        if (($m->role ?? null) === 'partner') {
            return 'partner';
        }
        $fin = $m->fin ?? null;
        $count = fn ($l) => is_array($l) ? count($l) : 0;
        if (empty($m->role) && is_object($fin) && empty($fin->all) && $count($fin->view ?? null) > 0 && $count($fin->spaces ?? null) === 0) {
            return 'partner';
        }

        return 'manager';
    }

    /** The businesses of a member: fin.all (managers only) = all, else fin.spaces ∪ fin.view. Null = no fin. */
    public static function memberSpaces(object $m, string $role, array $all): array
    {
        $fin = $m->fin ?? null;
        if (! is_object($fin)) {
            return [];
        }
        if ($role === 'manager' && ! empty($fin->all)) {
            return $all;
        }
        $list = fn ($l) => is_array($l) ? $l : [];

        return self::clean([...$list($fin->spaces ?? null), ...$list($fin->view ?? null)]);
    }

    /**
     * The team members of ws/meta: id, name, role, businesses.
     *
     * @return list<array{id: string, name: string, role: string, spaces: list<string>}>
     */
    public function members(?array $all = null): array
    {
        $meta = self::decode($this->store->get('ws/meta')['data']);
        $all ??= $this->allSpaces();
        $out = [];
        foreach (self::objects($meta->team->members ?? null) as $m) {
            $id = $m->id ?? null;
            if (! is_string($id) || ! preg_match(self::ID_RE, $id)) {
                continue;
            }
            $role = self::memberRole($m);
            $out[] = ['id' => $id, 'name' => is_string($m->name ?? null) ? $m->name : '', 'role' => $role, 'spaces' => self::memberSpaces($m, $role, $all)];
        }

        return $out;
    }

    /**
     * "people" in a team user's wsg/main: every team member (him too) with at least one business in A,
     * with only their businesses inside A. Built on each read, never stored.
     */
    public function people(array $allowed, ?array $all = null): array
    {
        $out = [];
        foreach ($this->members($all) as $m) {
            $spaces = array_values(array_intersect($m['spaces'], $allowed));
            if ($spaces) {
                $out[] = ['id' => $m['id'], 'name' => $m['name'], 'role' => $m['role'], 'spaces' => $spaces];
            }
        }

        return $out;
    }

    /** Documents a team user may read: ws/meta, wsg/main, wsg/y{YYYY} (filtered). Anything else → data null. */
    public static function readable(string $path): bool
    {
        return $path === 'ws/meta' || self::writable($path);
    }

    /** Documents a team user may write (merged): wsg/main and wsg/y{YYYY}. Anything else → 403. */
    public static function writable(string $path): bool
    {
        return $path === 'wsg/main' || (bool) preg_match(self::YEAR_RE, $path);
    }

    /** The year of a wsg/y{YYYY} path, or null. */
    public static function year(string $path): ?int
    {
        return preg_match(self::YEAR_RE, $path, $m) ? (int) $m[1] : null;
    }

    /** The part of a document a team user gets (JSON text), or null. $allowed = A. */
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
            $out = ['rate' => $d->rate ?? 10, 'years' => is_array($d->years ?? null) ? $d->years : [], 'spaces' => $spaces, 'debts' => [], 'cats' => [],
                'people' => $this->people($allowed, $this->allSpaces($d))];
        } else {
            $out = ['entries' => array_values(array_filter(self::objects($d->entries ?? null), fn ($e) => $in($e->s ?? null)))];
        }

        return json_encode($out, DocumentStore::JSON_FLAGS);
    }

    /**
     * A team user's save of wsg/main: a manager changes only spaces[].projects of his businesses (A),
     * a partner nothing. For both, a year their page knows about is added (the entry window opens a new year).
     */
    public function teamMain(?string $current, object $new, array $allowed, string $role): string
    {
        $cur = self::decode($current);
        if ($role === 'manager') {
            $theirs = [];
            foreach (self::objects($new->spaces ?? null) as $s) {
                if (is_string($s->id ?? null) && in_array($s->id, $allowed, true)) {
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
        }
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

    /**
     * A team user's save of wsg/y{YYYY}, merged by entry id into what the server has now (team_merge()).
     * $base = the content the page had (the version it sent as "base"); when that version is not known,
     * the current content is used (then everything that differs from the server counts as their change).
     * Only entries with s in A are applied; entries others added meanwhile are kept.
     */
    public function teamYear(?string $base, ?string $current, object $new, array $allowed, string $mid, string $role): string
    {
        $cur = self::decode($current);
        $inA = fn ($s) => is_string($s) && in_array($s, $allowed, true);

        $out = [];
        $n = 0;
        foreach (self::objects($cur->entries ?? null) as $e) {
            $out[is_string($e->id ?? null) ? '#'.$e->id : '~'.$n++] = $e;
        }
        $was = [];   // the page's base
        foreach (self::objects(self::decode($base)->entries ?? null) as $e) {
            if (is_string($e->id ?? null)) {
                $was[$e->id] = $e;
            }
        }
        $sent = [];
        foreach (self::objects($new->entries ?? null) as $e) {
            if (is_string($e->id ?? null)) {
                $sent[$e->id] = true;
            }
        }

        // Partners of each business (a manager adds entries for Karim or for one of them).
        $partners = [];
        if ($role === 'manager') {
            foreach ($this->members() as $m) {
                if ($m['role'] === 'partner') {
                    foreach ($m['spaces'] as $s) {
                        $partners[$s][] = $m['id'];
                    }
                }
            }
        }
        $validFor = fn ($f, $s) => $f === 'owner' || (is_string($f) && in_array($f, $partners[$s] ?? [], true));

        // Added or changed.
        foreach (self::objects($new->entries ?? null) as $e) {
            $id = $e->id ?? null;
            if (! $inA($e->s ?? null) || ! is_string($id) || ! preg_match(self::ID_RE, $id)) {
                continue;                                   // another business, Personal, or no valid id
            }
            $b = $was[$id] ?? null;
            if ($b && self::same($e, $b)) {
                continue;                                   // not changed by this writer
            }
            $now = $out['#'.$id] ?? null;
            if ($now && ! $inA($now->s ?? null)) {
                continue;                                   // lives in another business: never touched
            }
            $old = $now ?? $b;
            if ($role === 'partner') {
                if ($old && ($old->by ?? null) !== $mid) {
                    continue;                               // only his own entries
                }
                $e = self::withBy($e, $mid);
                unset($e->for);
            } else {
                $e = self::withBy($e, $old ? ($old->by ?? null) : $mid);
                if (! $validFor($e->for ?? null, $e->s)) {
                    if (! $old) {
                        $e->for = 'owner';
                    } elseif (isset($old->for)) {
                        $e->for = $old->for;
                    } else {
                        unset($e->for);
                    }
                }
            }
            $out['#'.$id] = $e;
        }

        // Deleted: in the page's base, no longer sent.
        foreach ($was as $id => $b) {
            $now = $out['#'.$id] ?? null;
            if (isset($sent[$id]) || ! $now || ! $inA($b->s ?? null) || ! $inA($now->s ?? null)) {
                continue;
            }
            if ($role === 'partner' && ($now->by ?? null) !== $mid) {
                continue;
            }
            unset($out['#'.$id]);
        }

        $cur->entries = array_values($out);

        return json_encode($cur, DocumentStore::JSON_FLAGS);
    }

    /**
     * Karim's save of wsg/y{YYYY} made from an older version ($base) than the server's: 3-way merge by
     * entry id (merge_entries()). Entries others added meanwhile are kept; what Karim added, changed or
     * deleted compared with $base is applied. Entries already on the server keep their "by".
     */
    public static function ownerMerge(?string $base, ?string $current, object $new): object
    {
        $cur = self::decode($current);
        $out = [];
        $n = 0;
        foreach (self::objects($cur->entries ?? null) as $e) {
            $out[is_string($e->id ?? null) ? '#'.$e->id : '~'.$n++] = $e;
        }
        $was = [];
        foreach (self::objects(self::decode($base)->entries ?? null) as $e) {
            if (is_string($e->id ?? null)) {
                $was[$e->id] = $e;
            }
        }
        $sent = [];
        foreach (is_array($new->entries ?? null) ? $new->entries : [] as $e) {
            if (! is_object($e) || ! is_string($e->id ?? null)) {
                $out['~'.$n++] = $e;
                continue;
            }
            $sent[$e->id] = true;
            $b = $was[$e->id] ?? null;
            if ($b && self::same($e, $b)) {
                continue;
            }
            $old = $out['#'.$e->id] ?? $b;
            $out['#'.$e->id] = $old ? self::withBy($e, $old->by ?? null) : $e;
        }
        foreach ($was as $id => $b) {
            if (! isset($sent[$id])) {
                unset($out['#'.$id]);
            }
        }
        $cur->entries = array_values($out);

        return $cur;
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

    /** Business ids: strings, not empty, not Personal, no doubles. */
    private static function clean(array $ids): array
    {
        return array_values(array_unique(array_filter($ids, fn ($id) => is_string($id) && $id !== '' && $id !== 'personal' && strlen($id) <= 64)));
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
