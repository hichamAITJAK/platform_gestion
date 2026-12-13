<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/** Only Karim (role owner, active account). Everyone else gets 403 forbidden. */
class OwnerOnly
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        if (! $user || ! $user->active || ! $user->isOwner()) {
            return response()->json(['code' => 'forbidden', 'message' => 'Not allowed.'], 403);
        }

        return $next($request);
    }
}
