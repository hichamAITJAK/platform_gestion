<?php

namespace App\Providers;

use App\Actions\Fortify\ResetUserPassword;
use App\Models\User;
use App\Services\TeamSync;
use Illuminate\Auth\Events\Login;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Laravel\Fortify\Fortify;

class FortifyServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        Fortify::loginView(fn () => view('auth.login'));
        Fortify::twoFactorChallengeView(fn () => view('auth.two-factor-challenge'));
        Fortify::confirmPasswordView(fn () => view('auth.confirm-password'));
        Fortify::resetUserPasswordsUsing(ResetUserPassword::class);

        // Who may sign in: Karim (owner), and team leaders still on the Team page with some Finances
        // access (docs/04: no access → no sign-in). A switched-off account cannot sign in.
        // With two-step sign-in on, the 6-digit code is asked after this check passes.
        Fortify::authenticateUsing(function (Request $request) {
            $user = User::where('email', (string) $request->input('email'))->first();

            if ($user && $user->active && $user->password
                && Hash::check((string) $request->input('password'), $user->password)
                && ($user->isOwner() || TeamSync::hasAccess($user))) {
                return $user;
            }

            return null;
        });

        // Saved only when the sign-in is complete (after the code, if two-step sign-in is on).
        Event::listen(Login::class, fn (Login $e) => $e->user instanceof User
            ? $e->user->forceFill(['last_login_at' => now()])->saveQuietly() : null);

        // Login throttle (5 wrong tries a minute per e-mail + IP, docs/03) is Fortify's built-in
        // EnsureLoginIsNotThrottled step, switched on by 'limiters.login' => null in config/fortify.php.

        // The 6-digit code: 5 tries a minute for one sign-in attempt and one address.
        RateLimiter::for('two-factor', fn (Request $request) => Limit::perMinute(5)
            ->by(($request->session()->get('login.id') ?? 'none').'|'.$request->ip()));
    }
}
