<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** Portal pages and their API: never in search engines, never kept in a shared cache (docs/04). */
class PortalHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $res = $next($request);
        $res->headers->set('X-Robots-Tag', 'noindex, nofollow');
        $res->headers->set('Cache-Control', 'no-store, private');
        $res->headers->set('Referrer-Policy', 'no-referrer');

        return $res;
    }
}
