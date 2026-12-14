<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Middleware\TrustProxies;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Public portal links: 60 requests a minute per address (docs/03), so tokens cannot be guessed.
        RateLimiter::for('portal', fn (Request $request) => Limit::perMinute(60)->by($request->ip()));
        RateLimiter::for('portal-write', fn (Request $request) => Limit::perMinute(60)->by($request->ip()));

        // HTTPS only (docs/04): links made by the server (invite and password e-mails) start with https://.
        if (config('workspace.https')) {
            URL::forceScheme('https');
        }
        if ($proxies = trim((string) config('workspace.trusted_proxies'))) {
            TrustProxies::at($proxies === '*' ? '*' : array_map('trim', explode(',', $proxies)));
        }
    }
}
