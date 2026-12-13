<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Mail\PasswordResetLink;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\View\View;

/**
 * "Forgot your password?" on the sign-in page (Karim and the team leaders).
 * The answer is always the same, so nobody can find out which e-mails have an account.
 * Links: 'users' password broker (config/auth.php) — 60 minutes, one use, one e-mail a minute.
 * A new password signs the account out everywhere. Two-step sign-in (if on) is still asked.
 */
class PasswordResetController extends Controller
{
    private const SENT = 'If this e-mail has an account, a link to choose a new password is on its way. It works for 60 minutes.';

    public function request(): View
    {
        return view('auth.forgot-password');
    }

    public function send(Request $request): RedirectResponse
    {
        $request->validate(['email' => ['required', 'email', 'max:190']], ['email.email' => 'Type a valid e-mail address.']);
        $email = Str::lower(trim((string) $request->input('email')));

        if (User::where('email', $email)->where('active', true)->exists()) {
            try {
                Password::broker('users')->sendResetLink(['email' => $email], function (User $user, string $token) {
                    $url = url('/reset-password/'.$token).'?email='.rawurlencode($user->email);
                    Mail::to($user->email)->send(new PasswordResetLink($user->name, $url));
                });
            } catch (\Throwable $e) {
                report($e);
            }
        }

        return back()->with('status', self::SENT);
    }

    public function show(Request $request, string $token): View
    {
        return view('auth.set-password', [
            'token' => $token, 'email' => (string) $request->query('email', ''),
            'title' => 'Choose a new password', 'action' => '/reset-password', 'button' => 'Save my new password',
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'token' => ['required', 'string'],
            'email' => ['required', 'email'],
            'password' => ['required', 'string', 'min:12', 'max:200', 'confirmed'],
        ], [
            'password.min' => 'The password needs at least 12 characters.',
            'password.confirmed' => 'The two passwords are not the same.',
        ]);

        $done = false;
        $status = Password::broker('users')->reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function (User $user, string $password) use (&$done) {
                if (! $user->active) {
                    return;
                }
                $user->forceFill(['password' => $password, 'remember_token' => Str::random(60)])->save();
                DB::table('sessions')->where('user_id', $user->id)->delete();   // signed out everywhere
                $done = true;
            }
        );

        if ($status !== Password::PASSWORD_RESET || ! $done) {
            return back()->withInput($request->only('email'))
                ->withErrors(['token' => 'This link does not work any more. Ask for a new one with "Forgot your password?".']);
        }

        return redirect('/login')->with('status', 'Your new password is saved. Sign in with it.');
    }
}
