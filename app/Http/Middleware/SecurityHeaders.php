<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * docs/04 "General", on every answer:
 *  - pages (HTML): the Content-Security-Policy (config workspace.csp), and no framing by other sites;
 *  - HTTPS: Strict-Transport-Security (HSTS), one year;
 *  - all: nosniff, and the address is not sent to other sites.
 * An answer that already has its own rule keeps it (files from /_blob, portal pages).
 */
class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $res = $next($request);
        $h = $res->headers;
        if (str_starts_with(strtolower((string) $h->get('Content-Type', 'text/html')), 'text/html') && ! $h->has('Content-Security-Policy')) {
            $h->set('Content-Security-Policy', config('workspace.csp'));
            $h->set('X-Frame-Options', 'DENY');
        }
        if (config('workspace.https') && $request->secure()) {
            $h->set('Strict-Transport-Security', 'max-age=31536000');
        }
        $h->set('X-Content-Type-Options', 'nosniff');
        if (! $h->has('Referrer-Policy')) {
            $h->set('Referrer-Policy', 'same-origin');
        }

        return $res;
    }
}
