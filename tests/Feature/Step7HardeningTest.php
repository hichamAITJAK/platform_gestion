<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\File;
use Tests\TestCase;

/** Step 7 — hardening (docs/04 "General", docs/06 §5, docs/09 test 21). */
class Step7HardeningTest extends TestCase
{
    use RefreshDatabase;

    private function https(): void
    {
        config(['workspace.https' => true]);
    }

    public function test_pages_have_the_content_security_policy(): void
    {
        foreach (['/login', '/forgot-password'] as $url) {
            $res = $this->get($url)->assertOk();
            $csp = $res->headers->get('Content-Security-Policy');
            $this->assertStringContainsString("default-src 'self'", $csp, $url);
            $this->assertStringContainsString("frame-ancestors 'none'", $csp, $url);
            $this->assertStringContainsString('font-src https://fonts.gstatic.com', $csp, $url);
            $res->assertHeader('X-Frame-Options', 'DENY')->assertHeader('X-Content-Type-Options', 'nosniff');
        }
        $this->actingAs(User::factory()->create());
        $this->get('/')->assertOk()->assertHeader('Content-Security-Policy', config('workspace.csp'));
    }

    public function test_api_answers_are_nosniff_and_files_keep_their_own_rule(): void
    {
        $this->actingAs(User::factory()->create());
        $this->getJson('/api/docs/ws/meta')->assertOk()->assertHeader('X-Content-Type-Options', 'nosniff')->assertHeaderMissing('Content-Security-Policy');
    }

    public function test_portal_pages_keep_no_referrer_and_get_the_csp(): void
    {
        $res = $this->get('/portal/AbCdEfGhIjKlMnOpQrStUvWx')->assertOk();
        $res->assertHeader('Referrer-Policy', 'no-referrer')->assertHeader('X-Robots-Tag', 'noindex, nofollow');
        $this->assertNotNull($res->headers->get('Content-Security-Policy'));
    }

    public function test_http_is_sent_to_https(): void
    {
        $this->https();
        $this->get('http://ws.example.test/login?x=1')->assertStatus(301)->assertRedirect('https://ws.example.test/login?x=1');
        $this->post('http://ws.example.test/login', [])->assertStatus(308);   // a POST stays a POST
        $this->getJson('http://ws.example.test/api/docs/ws/meta')->assertStatus(301);
    }

    public function test_https_answers_have_hsts(): void
    {
        $this->https();
        $this->get('https://ws.example.test/login')->assertOk()->assertHeader('Strict-Transport-Security', 'max-age=31536000');
        config(['workspace.https' => false]);
        $this->get('http://localhost/login')->assertOk()->assertHeaderMissing('Strict-Transport-Security');
    }

    public function test_session_cookie_is_secure_httponly_lax_on_the_live_server(): void
    {
        $this->https();
        config(['session.secure' => true]);   // the default when FORCE_HTTPS / APP_ENV=production (config/session.php)
        $cookie = collect($this->get('https://ws.example.test/login')->headers->getCookies())->first(fn ($c) => $c->getName() === config('session.cookie'));
        $this->assertNotNull($cookie);
        $this->assertTrue($cookie->isSecure());
        $this->assertTrue($cookie->isHttpOnly());
        $this->assertSame('lax', $cookie->getSameSite());
    }

    public function test_live_server_defaults_to_https_and_secure_cookies(): void
    {
        $read = function (string $file, string $appEnv): array {
            $old = [$_SERVER['APP_ENV'] ?? null, $_ENV['APP_ENV'] ?? null];
            $_SERVER['APP_ENV'] = $_ENV['APP_ENV'] = $appEnv;
            try {
                return require config_path($file);
            } finally {
                [$_SERVER['APP_ENV'], $_ENV['APP_ENV']] = $old;
            }
        };
        $this->assertTrue($read('workspace.php', 'production')['https']);
        $this->assertFalse($read('workspace.php', 'local')['https']);
        $this->assertStringContainsString("env('SESSION_SECURE_COOKIE', (bool) env('FORCE_HTTPS', env('APP_ENV') === 'production'))", file_get_contents(config_path('session.php')));
    }

    public function test_server_made_links_use_https(): void
    {
        $this->https();
        (new \App\Providers\AppServiceProvider($this->app))->boot();
        $this->assertStringStartsWith('https://', url('/invite/abc'));
    }

    // ---------- nightly backup (docs/06 §5, test 21) ----------

    public function test_backup_makes_a_database_dump_and_a_files_archive_and_keeps_14_days(): void
    {
        $tool = config('workspace.backup.mysqldump');
        if (! is_file($tool) && ! (new \Symfony\Component\Process\ExecutableFinder)->find($tool)) {
            $this->markTestSkipped('mysqldump is not on this computer');
        }
        $dir = storage_path('framework/testing/backups');
        File::deleteDirectory($dir);
        config(['workspace.backup.dir' => $dir]);
        File::ensureDirectoryExists($dir);
        touch("$dir/backup-2000-01-01-030000-database.sql.gz", now()->subDays(15)->getTimestamp());
        touch("$dir/backup-2000-01-02-030000-database.sql.gz", now()->subDays(13)->getTimestamp());

        $this->artisan('workspace:backup')->assertSuccessful();

        $db = glob("$dir/backup-*-database.sql.gz");
        $files = glob("$dir/backup-*-files.tar.gz");
        $this->assertCount(2, $db);   // today's + the 13-day-old one; the 15-day-old one is gone
        $this->assertFileDoesNotExist("$dir/backup-2000-01-01-030000-database.sql.gz");
        $this->assertCount(1, $files);
        $new = collect($db)->first(fn ($f) => ! str_contains($f, '2000-01-02'));
        $sql = gzdecode(file_get_contents($new));
        $this->assertStringContainsString('CREATE TABLE `documents`', $sql);
        $this->assertStringContainsString('-- Dump completed', $sql);
        $this->assertGreaterThan(0, filesize($files[0]));
        $this->assertSame([], glob("$dir/*.part"));
        File::deleteDirectory($dir);
    }

    public function test_a_failed_backup_leaves_no_half_file_and_says_so(): void
    {
        $dir = storage_path('framework/testing/backups');
        File::deleteDirectory($dir);
        config(['workspace.backup.dir' => $dir, 'workspace.backup.mysqldump' => 'no-such-mysqldump-tool']);
        $this->artisan('workspace:backup')->assertFailed();
        $this->assertSame([], glob("$dir/*"));
        $this->artisan('workspace:housekeeping')->assertFailed();   // so the scheduler log shows it
        File::deleteDirectory($dir);
    }

    public function test_backups_are_not_in_the_public_folder(): void
    {
        $this->assertStringStartsWith(storage_path(), config('workspace.backup.dir'));
        $this->assertFileExists(storage_path('backups/.gitignore'));
        $this->get('/storage/backups/.gitignore')->assertNotFound();
    }
}
