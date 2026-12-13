<?php

use Illuminate\Auth\AuthenticationException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

$isApi = fn (Request $request) => $request->is('api/*');

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) use ($isApi): void {
        $middleware->redirectGuestsTo('/login');
        // docs/04: HTTPS only, and the security headers on every answer.
        $middleware->prepend(\App\Http\Middleware\ForceHttps::class);
        $middleware->append(\App\Http\Middleware\SecurityHeaders::class);
        // Portal visitors only read (the poll is a POST but changes nothing): no CSRF token needed.
        $middleware->validateCsrfTokens(except: ['api/portal/*']);
        // Documents are stored exactly as the app sends them: no trimming, no "" → null.
        $middleware->trimStrings(except: [$isApi]);
        $middleware->convertEmptyStringsToNull(except: [$isApi]);
    })
    ->withExceptions(function (Exceptions $exceptions) use ($isApi): void {
        // API errors are always {"code","message"} (docs/03).
        // No session → 401 (the shim then opens /login). A stale CSRF token (session expired or signed in
        // again in another tab) is also answered 401, so the page reloads through /login and gets a fresh one.
        $exceptions->render(function (AuthenticationException $e, Request $request) use ($isApi) {
            if ($isApi($request)) {
                return response()->json(['code' => 'unauthenticated', 'message' => 'Please sign in again.'], 401);
            }
        });
        $exceptions->render(function (HttpExceptionInterface $e, Request $request) use ($isApi) {
            // Too many wrong 6-digit codes: show it on the code page, not as a bare error page.
            if ($e->getStatusCode() === 429 && $request->is('two-factor-challenge')) {
                return redirect('/two-factor-challenge')->withErrors(['code' => 'Too many tries. Wait a minute, then try again.']);
            }
            if (! $isApi($request)) {
                return null;
            }
            $status = $e->getStatusCode();
            if ($status === 419) {
                return response()->json(['code' => 'unauthenticated', 'message' => 'Please sign in again.'], 401);
            }
            $code = [400 => 'bad_request', 403 => 'forbidden', 404 => 'not_found', 405 => 'method_not_allowed',
                413 => 'too_large', 429 => 'too_many_requests'][$status] ?? 'http_'.$status;

            return response()->json(['code' => $code, 'message' => $e->getMessage() ?: $code], $status, $e->getHeaders());
        });
    })->create();
