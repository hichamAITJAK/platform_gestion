<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

/**
 * Splits the one-file app (frontend/index.html, the master copy — the same file the app on Claude makes)
 * into the three files the server sends:
 *
 *   resources/frontend/index.html   the page, with <link> and <script src> instead of the inline CSS and JS
 *   public/app/app.css              the CSS, byte for byte
 *   public/app/app.js               the JS, byte for byte
 *
 * It also copies frontend/claude-shim.js to public/claude-shim.js.
 * Nothing inside the CSS or JS changes, and the files load in the same order as before.
 * Run it again after every new version of frontend/index.html:   php artisan workspace:frontend
 */
class WorkspaceFrontend extends Command
{
    protected $signature = 'workspace:frontend {--from= : The one-file app to split (default frontend/index.html)}';

    protected $description = 'Split frontend/index.html into the page, app.css and app.js that the server sends';

    public function handle(): int
    {
        $from = $this->option('from') ?: base_path('frontend/index.html');
        if (! is_file($from)) {
            $this->error("Not found: {$from}");

            return self::FAILURE;
        }
        $html = file_get_contents($from);

        try {
            [$page, $css, $js] = self::split($html);
        } catch (\RuntimeException $e) {
            $this->error($e->getMessage().' Nothing was changed.');

            return self::FAILURE;
        }

        @mkdir(public_path('app'), 0755, true);
        @mkdir(resource_path('frontend'), 0755, true);
        file_put_contents(public_path('app/app.css'), $css);
        file_put_contents(public_path('app/app.js'), $js);
        file_put_contents(resource_path('frontend/index.html'), $page);

        $shim = dirname($from).'/claude-shim.js';
        if (is_file($shim)) {
            copy($shim, public_path('claude-shim.js'));
        }

        $kb = fn ($s) => number_format(strlen($s) / 1024, 0).' KB';
        $this->info('Done. The server now sends:');
        $this->line('  resources/frontend/index.html  '.$kb($page));
        $this->line('  public/app/app.css             '.$kb($css));
        $this->line('  public/app/app.js              '.$kb($js));
        if (is_file($shim)) {
            $this->line('  public/claude-shim.js          (copied)');
        }

        return self::SUCCESS;
    }

    /**
     * @return array{0: string, 1: string, 2: string} [page, css, js]
     *
     * The app has exactly one inline <style> (in <head>) and one inline <script> (end of <body>).
     * If that ever changes, stop instead of guessing.
     */
    public static function split(string $html): array
    {
        if (preg_match_all('#<style>(.*?)</style>#s', $html, $styles, PREG_OFFSET_CAPTURE) !== 1) {
            throw new \RuntimeException('Expected exactly one <style> block in the app.');
        }
        if (preg_match_all('#<script>(.*?)</script>#s', $html, $scripts, PREG_OFFSET_CAPTURE) !== 1) {
            throw new \RuntimeException('Expected exactly one inline <script> block in the app.');
        }
        if (preg_match_all('#<style[\s>]|<script[\s>]#', $html) !== 2) {
            throw new \RuntimeException('The app has other <style> or <script> tags; the split would not be safe.');
        }

        $css = $styles[1][0][0];
        $js = $scripts[1][0][0];
        $v = fn ($s) => substr(hash('sha256', $s), 0, 10);   // new version → new address, so browsers never keep an old copy

        $page = $html;
        // Replace the later block first so the earlier offset stays right.
        [$sAll, $sPos] = $scripts[0][0];
        $page = substr_replace($page, '<script src="/app/app.js?v='.$v($js).'"></script>', $sPos, strlen($sAll));
        [$cAll, $cPos] = $styles[0][0];
        $page = substr_replace($page, '<link rel="stylesheet" href="/app/app.css?v='.$v($css).'">', $cPos, strlen($cAll));

        return [$page, $css, $js];
    }

    /** The opposite of split(): put app.css and app.js back inline. Used by the tests to prove nothing was lost. */
    public static function join(string $page, string $css, string $js): string
    {
        $page = preg_replace_callback('#<link rel="stylesheet" href="/app/app\.css\?v=[0-9a-f]{10}">#', fn () => '<style>'.$css.'</style>', $page, 1);

        return preg_replace_callback('#<script src="/app/app\.js\?v=[0-9a-f]{10}"></script>#', fn () => '<script>'.$js.'</script>', $page, 1);
    }
}
