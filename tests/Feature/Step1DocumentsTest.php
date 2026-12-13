<?php

namespace Tests\Feature;

use App\Console\Commands\WorkspaceFrontend;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

/** Step 1 — documents API + owner sign-in (CLAUDE.md, docs/03, docs/09 tests 1–4, 6–9). */
class Step1DocumentsTest extends TestCase
{
    use RefreshDatabase;

    private function owner(array $attrs = []): User
    {
        return User::factory()->create(array_merge(['name' => 'Karim', 'email' => 'owner@example.test'], $attrs));
    }

    /** PUT the raw JSON text the browser would send (JSON.stringify of {data}). */
    private function putRaw(string $path, string $dataJson)
    {
        return $this->call('PUT', '/api/docs/'.$path, [], [], [], [
            'CONTENT_TYPE' => 'application/json', 'HTTP_ACCEPT' => 'application/json',
        ], '{"data":'.$dataJson.'}');
    }

    // ---------- sign-in ----------

    public function test_api_without_session_is_401(): void
    {
        $this->getJson('/api/docs/ws/meta')->assertStatus(401)->assertJson(['code' => 'unauthenticated']);
        $this->putJson('/api/docs/ws/meta', ['data' => []])->assertStatus(401);
        $this->postJson('/api/docs/poll', ['paths' => []])->assertStatus(401);
        $this->getJson('/api/docs?collection=wsp')->assertStatus(401);
        $this->getJson('/api/me')->assertStatus(401);
    }

    public function test_page_without_session_goes_to_login(): void
    {
        $this->get('/')->assertRedirect('/login');
    }

    public function test_login_page_has_the_workspace_look(): void
    {
        $this->get('/login')->assertOk()
            ->assertSee('#0A66E8', false)->assertSee('Plus Jakarta Sans', false)
            ->assertSee('name="remember"', false)->assertSee('name="_token"', false);
    }

    public function test_owner_signs_in_and_out(): void
    {
        $user = $this->owner(['password' => 'a-long-test-password']);

        $this->post('/login', ['email' => 'owner@example.test', 'password' => 'a-long-test-password'])->assertRedirect('/');
        $this->assertAuthenticatedAs($user);
        $this->assertNotNull($user->fresh()->last_login_at);

        $this->get('/logout')->assertRedirect('/login');
        $this->assertGuest();
        $this->getJson('/api/docs/ws/meta')->assertStatus(401);
    }

    public function test_wrong_password_and_throttle_after_5_tries(): void
    {
        $this->owner(['password' => 'a-long-test-password']);

        for ($i = 0; $i < 5; $i++) {
            $this->post('/login', ['email' => 'owner@example.test', 'password' => 'wrong'])->assertSessionHasErrors('email');
        }
        $this->assertGuest();

        // 6th try, even with the right password, is blocked for a minute.
        $this->post('/login', ['email' => 'owner@example.test', 'password' => 'a-long-test-password'])->assertSessionHasErrors('email');
        $this->assertStringContainsString('Too many login attempts', session('errors')->first('email'));
        $this->assertGuest();
    }

    public function test_only_an_active_owner_can_sign_in_in_step_1(): void
    {
        User::factory()->manager()->create(['email' => 'm@example.test', 'password' => 'a-long-test-password']);
        $this->owner(['email' => 'off@example.test', 'password' => 'a-long-test-password', 'active' => false]);

        $this->post('/login', ['email' => 'm@example.test', 'password' => 'a-long-test-password'])->assertSessionHasErrors('email');
        $this->post('/login', ['email' => 'off@example.test', 'password' => 'a-long-test-password'])->assertSessionHasErrors('email');
        $this->assertGuest();
    }

    // ---------- the page ----------

    public function test_page_is_the_app_with_csrf_ws_user_and_shim_injected(): void
    {
        $user = $this->owner(['name' => "Karim 'K' <b>&"]);
        $res = $this->actingAs($user)->get('/')->assertOk()->assertHeader('Content-Type', 'text/html; charset=UTF-8');
        $html = $res->getContent();

        $this->assertMatchesRegularExpression('/<meta name="csrf-token" content="[^"]{20,}">/', $html);
        $this->assertSame(1, preg_match('/<meta name="ws-user" content="([^"]*)">/', $html, $m));
        $this->assertSame(['id' => $user->id, 'name' => "Karim 'K' <b>&", 'role' => 'owner'],
            json_decode(html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5), true));

        $shim = strpos($html, '<script src="/claude-shim.js"></script>');
        $this->assertNotFalse($shim);
        $this->assertLessThan(strpos($html, '<script src="/app/app.js?v='), $shim, 'shim must load before the app script');
        $this->assertLessThan(strpos($html, '</head>'), $shim);

        // Nothing else in the app changed.
        $stripped = preg_replace('/<meta name="csrf-token"[^>]*>\n<meta name="ws-user"[^>]*>\n<script src="\/claude-shim.js"><\/script>\n/', '', $html);
        $original = file_get_contents(resource_path('frontend/index.html'));
        $this->assertSame(preg_replace('/\r?\n/', '', $original), preg_replace('/\r?\n/', '', $stripped));
    }

    public function test_served_app_is_the_app_split_in_three_files_with_nothing_lost(): void
    {
        $src = base_path('frontend/index.html');
        if (! is_file($src)) {
            $this->markTestSkipped('frontend/ not present');
        }
        $page = file_get_contents(resource_path('frontend/index.html'));
        $css = file_get_contents(public_path('app/app.css'));
        $js = file_get_contents(public_path('app/app.js'));

        // Put back together, the three files are byte for byte frontend/index.html (run `php artisan workspace:frontend` if not).
        $this->assertTrue(WorkspaceFrontend::join($page, $css, $js) === file_get_contents($src),
            'The served files are not the current frontend/index.html. Run: php artisan workspace:frontend');
        $this->assertSame(md5_file(base_path('frontend/claude-shim.js')), md5_file(public_path('claude-shim.js')));

        // No CSS or JS left inside the page; it loads them from their own files (with a version, so browsers update).
        $this->assertStringNotContainsString('<style>', $page);
        $this->assertStringNotContainsString('<script>', $page);
        $this->assertMatchesRegularExpression('#<link rel="stylesheet" href="/app/app\.css\?v=[0-9a-f]{10}">\n</head>#', $page);
        $this->assertMatchesRegularExpression('#<script src="/app/app\.js\?v=[0-9a-f]{10}"></script>\n</body>#', $page);
    }

    public function test_split_refuses_an_app_it_does_not_understand(): void
    {
        $this->expectException(\RuntimeException::class);
        WorkspaceFrontend::split('<html><head><style>a{}</style></head><body><script>1</script><script>2</script></body></html>');
    }

    public function test_me(): void
    {
        $user = $this->owner();
        $this->actingAs($user)->getJson('/api/me')->assertExactJson(['id' => $user->id, 'name' => 'Karim', 'role' => 'owner']);
    }

    // ---------- documents ----------

    public function test_missing_document_is_null_version_0(): void
    {
        $res = $this->actingAs($this->owner())->getJson('/api/docs/ws/meta')->assertOk();
        $this->assertSame('{"path":"ws/meta","data":null,"version":0}', $res->getContent());
    }

    public function test_put_get_keeps_the_json_exactly(): void
    {
        $this->actingAs($this->owner());
        // What JSON.stringify makes in the browser: {} stays {}, unicode and "/" not escaped, numbers as JS writes them.
        $json = '{"v":3,"share":{},"pages":[],"paid":{"2026-11-30":1700000000000},"rate":10.5,"tiny":0.1,'
            .'"name":"Café 😀 «Faizat»","url":"https://x.ma/a</script>","q":"say \"hi\"\\\\n","neg":-3,"t":true,"n":null,'
            .'"deep":{"a":[{"b":{}},[],[[]],{"":""}]}}';

        $put = $this->putRaw('wst/main', $json)->assertOk();
        $this->assertSame('{"path":"wst/main","data":'.$json.',"version":1}', $put->getContent());

        $get = $this->getJson('/api/docs/wst/main')->assertOk();
        $this->assertSame('{"path":"wst/main","data":'.$json.',"version":1}', $get->getContent());
    }

    public function test_versions_go_up_and_every_write_is_audited_with_the_previous_json(): void
    {
        $user = $this->owner();
        $this->actingAs($user);

        $this->putRaw('wsg/y2026', '{"entries":[]}')->assertJson(['version' => 1]);
        $this->putRaw('wsg/y2026', '{"entries":[{"id":"e1"}]}')->assertJson(['version' => 2]);
        $this->deleteJson('/api/docs/wsg/y2026')->assertExactJson(['path' => 'wsg/y2026', 'version' => 3]);

        $audit = DB::table('document_audit')->where('path', 'wsg/y2026')->orderBy('id')->get();
        $this->assertSame(['put', 'put', 'delete'], $audit->pluck('action')->all());
        $this->assertSame([1, 2, 3], $audit->pluck('version')->map(fn ($v) => (int) $v)->all());
        $this->assertSame([null, '{"entries":[]}', '{"entries":[{"id":"e1"}]}'], $audit->pluck('previous')->all());
        $this->assertSame([$user->id], $audit->pluck('user_id')->unique()->values()->all());

        $row = DB::table('documents')->where('path', 'wsg/y2026')->first();
        $this->assertSame('wsg', $row->collection);
        $this->assertSame($user->id, (int) $row->updated_by);
    }

    public function test_delete_keeps_the_row_so_pollers_see_it(): void
    {
        $this->actingAs($this->owner());
        $this->putRaw('wsp/pg1', '{"blocks":[]}');
        $this->deleteJson('/api/docs/wsp/pg1')->assertOk();

        $this->assertSame('{"path":"wsp/pg1","data":null,"version":2}', $this->getJson('/api/docs/wsp/pg1')->getContent());
        $this->postJson('/api/docs/poll', ['paths' => ['wsp/pg1' => 1]])
            ->assertExactJson(['changed' => [['path' => 'wsp/pg1', 'data' => null, 'version' => 2]]]);
    }

    public function test_bad_paths_are_400(): void
    {
        $this->actingAs($this->owner());
        $bad = ['xx/meta', 'ws/meta/extra', 'ws/', 'ws', 'ws/a.b', 'WS/meta', 'wsab/meta', 'ws/'.str_repeat('a', 65), 'ws/a%20b', 'poll'];
        foreach ($bad as $p) {
            $this->getJson('/api/docs/'.$p)->assertStatus(400)->assertJson(['code' => 'bad_path']);
            $this->putJson('/api/docs/'.$p, ['data' => []])->assertStatus(400)->assertJson(['code' => 'bad_path']);
            $this->deleteJson('/api/docs/'.$p)->assertStatus(400)->assertJson(['code' => 'bad_path']);
        }
        foreach (['ws/meta', 'wsg/y2026', 'wsp/A_b-1', 'ws/'.str_repeat('a', 64)] as $p) {
            $this->getJson('/api/docs/'.$p)->assertOk();
        }
        $this->assertSame(0, DB::table('documents')->count());
    }

    public function test_more_than_8_mb_is_413(): void
    {
        $this->actingAs($this->owner());
        $big = '"'.str_repeat('x', 8 * 1024 * 1024).'"';
        $this->putRaw('wsn/big', $big)->assertStatus(413)->assertJson(['code' => 'too_large']);

        $justUnder = '"'.str_repeat('x', 8 * 1024 * 1024 - 2).'"';
        $this->putRaw('wsn/big', $justUnder)->assertOk();
    }

    public function test_bad_bodies_are_400(): void
    {
        $this->actingAs($this->owner());
        $this->call('PUT', '/api/docs/ws/meta', [], [], [], ['CONTENT_TYPE' => 'application/json'], '{"data":')
            ->assertStatus(400)->assertJson(['code' => 'bad_json']);
        $this->call('PUT', '/api/docs/ws/meta', [], [], [], ['CONTENT_TYPE' => 'application/json'], '{"other":1}')
            ->assertStatus(400)->assertJson(['code' => 'bad_json']);
        $this->assertSame(0, DB::table('documents')->count());
    }

    public function test_collection_lists_non_deleted_docs_of_that_collection_only(): void
    {
        $this->actingAs($this->owner());
        $this->putRaw('wsp/a1', '{"x":1}');
        $this->putRaw('wsp/b2', '{"x":{}}');
        $this->putRaw('wsp/c3', '{"x":3}');
        $this->putRaw('wst/main', '{"items":[]}');
        $this->deleteJson('/api/docs/wsp/c3');

        $res = $this->getJson('/api/docs?collection=wsp')->assertOk();
        $this->assertSame('{"docs":[{"id":"a1","data":{"x":1}},{"id":"b2","data":{"x":{}}}]}', $res->getContent());

        $this->getJson('/api/docs?collection=nope')->assertExactJson(['docs' => []]);
        $this->getJson('/api/docs')->assertExactJson(['docs' => []]);
    }

    public function test_poll_returns_only_changed_documents(): void
    {
        $this->actingAs($this->owner());
        $this->putRaw('ws/meta', '{"v":3}');
        $this->putRaw('wst/main', '{"items":[]}');

        $res = $this->postJson('/api/docs/poll', ['paths' => [
            'ws/meta' => 1,        // same version → not sent
            'wst/main' => 0,       // browser is behind → sent with data
            'wsp/none' => 0,       // does not exist, browser knows → not sent
            'wsc/main' => 3,       // browser thinks it exists → sent as null / 0
        ]])->assertOk();
        $this->assertSame('{"changed":[{"path":"wst/main","data":{"items":[]},"version":1},{"path":"wsc/main","data":null,"version":0}]}', $res->getContent());

        $this->postJson('/api/docs/poll', ['paths' => []])->assertExactJson(['changed' => []]);
        $this->postJson('/api/docs/poll', [])->assertExactJson(['changed' => []]);
    }

    public function test_logins_vault_is_stored_as_it_is(): void
    {
        $this->actingAs($this->owner());
        $vault = '{"v":1,"salt":"q83vEjRWeJA=","iter":310000,"iv":"AAECAwQFBgcICQoL","ct":"3q2+7w==/+abc","created":1765000000000,"updated":1765000000001}';
        $this->putRaw('wsl/main', $vault)->assertOk();
        $this->assertSame($vault, DB::table('documents')->where('path', 'wsl/main')->value('data'));
        $this->assertSame('{"path":"wsl/main","data":'.$vault.',"version":1}', $this->getJson('/api/docs/wsl/main')->getContent());
    }

    public function test_a_manager_without_finances_access_sees_and_changes_nothing(): void
    {
        // Step 4 rules (docs/04) are tested in Step4ManagersTest; here: no access at all → nothing.
        app(\App\Services\DocumentStore::class)->write('ws/meta', '{"v":3,"biz":[{"id":"b1","fin":"fs1"}]}', 'put', null, null);
        $m = User::factory()->manager()->create(['name' => 'Omar', 'member_id' => 'u1']);
        $this->actingAs($m);
        $this->getJson('/api/docs/ws/meta')->assertOk()->assertJsonPath('data.biz', []);
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => []]])->assertStatus(403)->assertJson(['code' => 'forbidden']);
        $this->putJson('/api/docs/wst/main', ['data' => ['items' => []]])->assertStatus(403);
        $this->deleteJson('/api/docs/wst/main')->assertStatus(403);
        $this->postJson('/api/assets', [])->assertStatus(403);
        $this->getJson('/api/me')->assertExactJson(['id' => 'u1', 'mid' => 'u1', 'name' => 'Omar', 'role' => 'manager', 'ro' => []]);
    }
}
