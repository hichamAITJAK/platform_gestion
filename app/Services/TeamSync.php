<?php

namespace App\Services;

use App\Mail\ManagerInvite;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;

/**
 * ws/meta.team.members → team accounts (docs/03 "POST /api/team/sync", docs/04 "Team users: Manager and Partner").
 *
 * - The e-mail is the login. A new member gets an account with no password and an invite e-mail
 *   with a link to set one (valid 7 days).
 * - Name / e-mail changes follow the Team page. A member removed from the page is switched off
 *   at once (signed out everywhere, invite link killed).
 * - members[].role ("manager" | "partner"; old data without a role: partner if fin has only "view")
 *   is copied into users.role.
 * - members[].fin is copied into manager_finance_access (the Finances businesses of each team user, A):
 *   fin.all (managers only) = every business, otherwise fin.spaces (an old fin.view counts too).
 *   can_edit is no longer used (always 1): the role decides what they may change.
 *   fin.personal === true (managers only) adds a row with space_id "personal": Karim's Personal expenses.
 *
 * Runs after every save of ws/meta by Karim, after an import, and from `php artisan workspace:team-sync`.
 */
class TeamSync
{
    public function __construct(private DocumentStore $store) {}

    /**
     * @param  bool  $inviteNew  e-mail the accounts created now
     * @param  bool  $invitePending  e-mail every active manager who has not set a password yet
     * @return array{created: list<string>, updated: list<string>, disabled: list<string>, invited: list<string>, skipped: list<string>}
     */
    public function run(bool $inviteNew = true, bool $invitePending = false): array
    {
        $report = ['created' => [], 'updated' => [], 'disabled' => [], 'invited' => [], 'skipped' => []];
        $meta = ManagerFilter::decode($this->store->get('ws/meta')['data']);
        $members = is_array($meta->team->members ?? null) ? $meta->team->members : [];

        $toInvite = [];
        $access = [];      // [user_id, all_spaces, space_id, can_edit (always 1)]
        $keep = [];
        $seen = [];

        DB::transaction(function () use ($members, &$report, &$toInvite, &$access, &$keep, &$seen, $inviteNew) {
            foreach ($members as $m) {
                if (! is_object($m)) {
                    continue;
                }
                $label = trim((string) ($m->name ?? '')) ?: '(no name)';
                $id = $m->id ?? null;
                $email = Str::lower(trim((string) ($m->email ?? '')));
                if (! is_string($id) || ! preg_match('/^[A-Za-z0-9_-]{1,64}$/', $id)) {
                    $report['skipped'][] = "$label: no member id";

                    continue;
                }
                if ($email === '') {
                    $report['skipped'][] = "$label: no e-mail on the Team page";

                    continue;
                }
                if (! filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 190) {
                    $report['skipped'][] = "$label: \"$email\" is not an e-mail address";

                    continue;
                }
                if (isset($seen[$email])) {
                    $report['skipped'][] = "$label: same e-mail as another member ($email)";

                    continue;
                }
                $seen[$email] = true;

                $user = User::whereIn('role', ['manager', 'partner'])->where('member_id', $id)->first()
                    ?? User::where('email', $email)->first();
                if ($user && $user->isOwner()) {
                    $report['skipped'][] = "$label: $email is Karim's own sign-in";

                    continue;
                }
                $name = mb_substr($label === '(no name)' ? $email : $label, 0, 120);
                $role = ManagerFilter::memberRole($m);

                if (! $user) {
                    $user = User::create(['name' => $name, 'email' => $email, 'role' => $role, 'member_id' => $id, 'active' => true]);
                    $report['created'][] = $email;
                    $new = true;
                } else {
                    $new = false;
                    $user->name = $name;
                    $user->member_id = $id;
                    $user->role = $role;
                    if ($user->email !== $email) {
                        if (User::where('email', $email)->where('id', '!=', $user->id)->exists()) {
                            $report['skipped'][] = "$label: cannot change the e-mail to $email (already used)";
                        } else {
                            $user->email = $email;
                        }
                    }
                    if (! $user->active) {
                        $user->active = true;
                        $user->remember_token = Str::random(60);
                    }
                    if ($user->isDirty()) {
                        $user->save();
                        $report['updated'][] = $email;
                    }
                }
                $keep[] = $user->id;

                $fin = $m->fin ?? null;     // missing = no access (cannot sign in, gets no invite)
                $before = count($access);
                if (is_object($fin) && ! empty($fin->all) && $role === 'manager') {
                    $access[] = [$user->id, 1, '', 1];
                } elseif (is_object($fin)) {
                    foreach (ManagerFilter::memberSpaces($m, $role, []) as $s) {
                        $access[] = [$user->id, 0, $s, 1];
                    }
                }
                // Personal expenses shared with a manager (fin.personal, managers only — 14 Dec 2026).
                if (is_object($fin) && ($fin->personal ?? null) === true && $role === 'manager') {
                    $access[] = [$user->id, 0, ManagerFilter::PERSONAL, 1];
                }
                if ($new && $inviteNew && count($access) > $before) {
                    $toInvite[$user->id] = $user;
                }
            }

            // Removed from the Team page → switched off and signed out everywhere.
            foreach (User::whereIn('role', ['manager', 'partner'])->where('active', true)->whereNotIn('id', $keep ?: [0])->get() as $u) {
                $u->forceFill(['active' => false, 'remember_token' => Str::random(60)])->save();
                DB::table('sessions')->where('user_id', $u->id)->delete();
                DB::table('password_reset_tokens')->where('email', $u->email)->delete();
                $report['disabled'][] = $u->email;
            }

            // What each manager may see in Finances: only rewritten when it changed.
            $now = DB::table('manager_finance_access')->orderBy('user_id')->orderBy('space_id')
                ->get()->map(fn ($r) => [(int) $r->user_id, (int) $r->all_spaces, $r->space_id, (int) $r->can_edit])->all();
            $want = $access;
            usort($want, fn ($a, $b) => [$a[0], $a[2]] <=> [$b[0], $b[2]]);
            if ($now !== $want) {
                DB::table('manager_finance_access')->delete();
                foreach (array_chunk($want, 500) as $chunk) {
                    DB::table('manager_finance_access')->insert(array_map(
                        fn ($r) => ['user_id' => $r[0], 'all_spaces' => $r[1], 'space_id' => $r[2], 'can_edit' => $r[3]], $chunk));
                }
            }
        });

        if ($invitePending) {
            foreach (User::whereIn('role', ['manager', 'partner'])->where('active', true)->whereNull('password')->get() as $u) {
                if (self::hasAccess($u)) {
                    $toInvite[$u->id] = $u;
                }
            }
        }
        foreach ($toInvite as $u) {
            if ($this->invite($u)) {
                $report['invited'][] = $u->email;
            } else {
                $report['skipped'][] = "$u->name: the invite e-mail to $u->email could not be sent";
            }
        }

        return $report;
    }

    /** A manager may sign in only with some Finances access (docs/04: missing → block sign-in). */
    public static function hasAccess(User $user): bool
    {
        return DB::table('manager_finance_access')->where('user_id', $user->id)->exists();
    }

    /** E-mail a "set your password" link (a new link replaces the old one). */
    public function invite(User $user): bool
    {
        try {
            $token = Password::broker('invites')->createToken($user);
            $url = url('/invite/'.$token).'?email='.rawurlencode($user->email);
            Mail::to($user->email)->send(new ManagerInvite($user->name, $url));

            return true;
        } catch (\Throwable $e) {
            report($e);

            return false;
        }
    }
}
