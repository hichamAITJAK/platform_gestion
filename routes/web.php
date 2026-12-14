<?php

use App\Http\Controllers\AppShellController;
use App\Http\Controllers\AssetController;
use App\Http\Controllers\Auth\InviteController;
use App\Http\Controllers\Auth\PasswordResetController;
use App\Http\Controllers\DocumentController;
use App\Http\Controllers\PortalController;
use App\Http\Controllers\TeamPasswordController;
use App\Http\Middleware\ActiveAccount;
use App\Http\Middleware\OwnerOnly;
use App\Http\Middleware\PortalHeaders;
use App\Services\TeamSync;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

/*
| Pages. GET/POST /login and POST /logout come from Fortify (app/Providers/FortifyServiceProvider.php).
*/
Route::get('/', AppShellController::class)->middleware(['auth', ActiveAccount::class])->name('home');

// The link in a team leader's invite e-mail: set a password (TeamSync, docs/04).
Route::middleware('guest')->group(function () {
    Route::get('/invite/{token}', [InviteController::class, 'show'])->where('token', '[A-Za-z0-9]{1,100}');
    Route::post('/invite', [InviteController::class, 'store'])->middleware('throttle:5,1');

    // "Forgot your password?" (Karim and the team leaders).
    Route::get('/forgot-password', [PasswordResetController::class, 'request']);
    Route::post('/forgot-password', [PasswordResetController::class, 'send'])->middleware('throttle:5,1');
    Route::get('/reset-password/{token}', [PasswordResetController::class, 'show'])->where('token', '[A-Za-z0-9]{1,100}');
    Route::post('/reset-password', [PasswordResetController::class, 'store'])->middleware('throttle:5,1');
});

// Two-step sign-in settings (turn on/off, backup codes). Asks for the password again first (password.confirm).
// The buttons on this page post to Fortify's /user/two-factor-* routes.
Route::get('/security', fn (Request $request) => view('security', ['user' => $request->user()]))
    ->middleware(['auth', 'password.confirm'])->name('security');

// The app's "Sign out" link is a plain link (GET), so /logout also works with GET.
Route::get('/logout', function (Request $request) {
    Auth::guard('web')->logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return redirect('/login');
});

// Public portal links (docs/04): no account, read-only, filtered by app/Services/PortalFilter.php.
Route::middleware(['throttle:portal', PortalHeaders::class])->group(function () {
    Route::get('/portal/{token}', [PortalController::class, 'page'])->where('token', '[A-Za-z0-9]{24}');
    Route::get('/api/portal/{token}/docs/{path}', [PortalController::class, 'show'])->where(['token' => '[A-Za-z0-9]{24}', 'path' => '.*']);
    Route::post('/api/portal/{token}/docs/poll', [PortalController::class, 'poll'])->where('token', '[A-Za-z0-9]{24}');
});
// An editable note portal: the guest's saves (only that note, cleaned by GuestNote). Own limit, so typing never blocks reading.
Route::middleware(['throttle:portal-write', PortalHeaders::class])->group(function () {
    Route::put('/api/portal/{token}/docs/{path}', [PortalController::class, 'update'])->where(['token' => '[A-Za-z0-9]{24}', 'path' => '.*']);
});

// Uploaded files. Who may read which file is checked in the controller (404 for anyone else).
Route::get('/_blob/{id}', [AssetController::class, 'blob'])->where('id', '[A-Za-z0-9_-]{1,64}')->middleware(ActiveAccount::class);

/*
| API (docs/03). Same session cookie + CSRF header as the page. No session → 401 (bootstrap/app.php).
*/
Route::prefix('api')->middleware(['auth', ActiveAccount::class])->group(function () {
    Route::get('me', fn (Request $request) => response()->json($request->user()->wsUser()));

    // Documents: Karim reads and writes everything; a manager gets only Finances, filtered and merged
    // (DocumentController + app/Services/ManagerFilter.php, docs/04).
    Route::get('docs', [DocumentController::class, 'index']);
    Route::post('docs/poll', [DocumentController::class, 'poll']);
    // {path} holds a slash (ws/meta); the controller checks it against the path regex → 400 bad_path.
    Route::get('docs/{path}', [DocumentController::class, 'show'])->where('path', '.*');
    Route::put('docs/{path}', [DocumentController::class, 'update'])->where('path', '.*');
    Route::delete('docs/{path}', [DocumentController::class, 'destroy'])->where('path', '.*');

    Route::middleware(OwnerOnly::class)->group(function () {
        Route::post('assets', [AssetController::class, 'store']);
        Route::get('assets', [AssetController::class, 'index']);
        Route::delete('assets/{id}', [AssetController::class, 'destroy']);

        // Team page → manager accounts. Also runs by itself after every save of ws/meta.
        Route::post('team/sync', fn (TeamSync $sync) => response()->json(
            array_map(fn ($list) => count($list), $sync->run()) + ['ok' => true]));

        // Team page: Karim sets a team user's password (hashed in users.password only, never in ws/meta).
        Route::post('team/password', TeamPasswordController::class);
    });
});
