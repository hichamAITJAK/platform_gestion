<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

/**
 * POST /api/team/password {member_id, name, email, password} — Karim (owner only) sets a team user's
 * password from the Team page (app v124, docs/03). Creates or updates that member's login.
 * The password goes only into users.password (hashed); it is never kept in ws/meta. No e-mail is sent.
 *
 * The Team page saves ws/meta a moment later, so the account may not exist yet: it is created here
 * and TeamSync finds it by member id. Finances access still comes only from ws/meta (no access = no sign-in).
 */
class TeamPasswordController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $v = Validator::make($request->all(), [
            'member_id' => ['required', 'string', 'regex:/^[A-Za-z0-9_-]{1,64}$/'],
            'name' => ['nullable', 'string', 'max:120'],
            'email' => ['required', 'string', 'email', 'max:190'],
            'password' => ['required', 'string', 'min:8', 'max:200'],
        ], [
            'password.min' => 'The password needs at least 8 characters.',
            'email.email' => 'That e-mail doesn\'t look right.',
        ]);
        if ($v->fails()) {
            return DocumentController::error(422, 'invalid', $v->errors()->first());
        }

        $memberId = $request->string('member_id')->toString();
        $email = Str::lower(trim($request->string('email')->toString()));
        $name = mb_substr(trim($request->string('name')->toString()) ?: $email, 0, 120);

        // This member's account. An account found by e-mail is used only if it is switched off
        // (someone removed from the Team page and added again); never another member's active login.
        $user = User::where('role', 'manager')->where('member_id', $memberId)->first();
        $byEmail = User::where('email', $email)->first();
        if ($byEmail && $byEmail->isOwner()) {
            return DocumentController::error(422, 'invalid', 'This e-mail is your own sign-in.');
        }
        if ($byEmail && (! $user || $byEmail->id !== $user->id)) {
            if ($user || $byEmail->active) {
                return DocumentController::error(422, 'invalid', 'Another account already uses this e-mail.');
            }
            $user = $byEmail;
        }

        DB::transaction(function () use (&$user, $memberId, $email, $name, $request) {
            $user ??= new User(['role' => 'manager', 'active' => true]);
            $user->forceFill([
                'name' => $name, 'email' => $email, 'member_id' => $memberId, 'role' => 'manager',
                'password' => Hash::make($request->string('password')->toString()),
                'remember_token' => Str::random(60),
            ])->save();
            // A new password signs them out everywhere and kills any old invite link.
            DB::table('sessions')->where('user_id', $user->id)->delete();
            DB::table('password_reset_tokens')->where('email', $email)->delete();
        });

        return response()->json(['ok' => true]);
    }
}
