<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** docs/04 "HTTPS only": a plain http request is sent to the same address on https (when workspace.https is on). */
class ForceHttps
{
    public function handle(Request $request, Closure $next): Response
    {
        if (config('workspace.https') && ! $request->secure()) {
            // 308 keeps POST a POST; GET and HEAD get the usual 301.
            return redirect()->to('https://'.$request->getHttpHost().$request->getRequestUri(), $request->isMethodCacheable() ? 301 : 308);
        }

        return $next($request);
    }
}
