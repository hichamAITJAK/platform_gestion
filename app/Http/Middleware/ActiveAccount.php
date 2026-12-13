<?php

namespace App\Http\Middleware;

use App\Services\ManagerFilter;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

/**
 * On every signed-in request: an account that was switched off (a team leader removed from the
 * Team page) is signed out at once. For a team user (Manager or Partner), the Finances businesses
 * they have now are worked out again (docs/04: Karim can change them any time) and kept in the
 * request as 'ws.allowed' = A (read and write).
 */
class ActiveAccount
{
    public function __construct(private ManagerFilter $filter) {}

    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        if ($user && ! $user->active) {
            Auth::guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return $request->is('api/*')
                ? response()->json(['code' => 'unauthenticated', 'message' => 'Please sign in.'], 401)
                : redirect('/login');
        }
        if ($user && ! $user->isOwner()) {
            $request->attributes->set('ws.allowed', $this->filter->allowed($user));
        }

        return $next($request);
    }
}
