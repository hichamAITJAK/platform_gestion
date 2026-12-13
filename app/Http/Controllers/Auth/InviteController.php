<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\View\View;

/**
 * The link in the invite e-mail: a new team leader sets a password (docs/04, TeamSync).
 * Tokens come from the 'invites' password broker (config/auth.php, valid 7 days, one use).
 */
class InviteController extends Controller
{
    public function show(Request $request, string $token): View
    {
        return view('auth.set-password', ['token' => $token, 'email' => (string) $request->query('email', '')]);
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

        $status = Password::broker('invites')->reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function (User $user, string $password) {
                if ($user->role !== 'manager' || ! $user->active) {
                    return;     // only active team leaders use invite links
                }
                $user->forceFill(['password' => $password, 'remember_token' => Str::random(60)])->save();
            }
        );

        $user = User::where('email', Str::lower((string) $request->input('email')))->first();
        if ($status !== Password::PASSWORD_RESET || ! $user || $user->role !== 'manager' || ! $user->active || ! $user->password) {
            return back()->withInput($request->only('email'))
                ->withErrors(['token' => 'This link does not work any more. Ask Karim to send you a new one.']);
        }

        return redirect('/login')->with('status', 'Your password is saved. Sign in with your e-mail and new password.');
    }
}
