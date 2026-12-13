<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Response;

/**
 * Serves the finished app (resources/frontend/index.html, a copy of frontend/index.html) as it is,
 * with three tags added in <head> before the app's script (docs/03):
 *   <meta name="csrf-token">, <meta name="ws-user"> (signed-in pages only), <script src="/claude-shim.js">.
 */
class AppShellController extends Controller
{
    public function __invoke(Request $request): Response
    {
        return self::page($request->user()->wsUser());
    }

    /** @param  array|null  $wsUser  null for portal pages (step 5): no ws-user meta. */
    public static function page(?array $wsUser): Response
    {
        $html = file_get_contents(resource_path('frontend/index.html'));

        $tags = '<meta name="csrf-token" content="'.e(csrf_token()).'">'."\n";
        if ($wsUser !== null) {
            $json = json_encode($wsUser, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
            $tags .= '<meta name="ws-user" content="'.e($json).'">'."\n";
        }
        $tags .= '<script src="/claude-shim.js"></script>'."\n";

        // Right after <meta charset> (keeps the charset first), else right after <head>.
        $charset = '<meta charset="utf-8">';
        $pos = stripos($html, $charset);
        if ($pos !== false) {
            $at = $pos + strlen($charset);
            $html = substr($html, 0, $at)."\n".$tags.ltrim(substr($html, $at), "\r\n");
        } else {
            $html = preg_replace('/<head[^>]*>/i', '$0'."\n".str_replace(['\\', '$'], ['\\\\', '\\$'], $tags), $html, 1);
        }

        return response($html, 200, [
            'Content-Type' => 'text/html; charset=UTF-8',
            'Cache-Control' => 'no-store, private',
        ]);
    }
}
