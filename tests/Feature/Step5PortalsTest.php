<?php

namespace Tests\Feature;

use App\Models\User;
use App\Services\AssetStore;
use App\Services\DocumentStore;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

/** Step 5 — public portal links (docs/04 "Portals", docs/09 tests 16–19, portal_view() in the mock). */
class Step5PortalsTest extends TestCase
{
    use RefreshDatabase;

    private User $owner;

    private const T = [
        'project' => 'PrOjEcT0000000000000000a', 'archived' => 'ArChIvEd000000000000000a', 'board' => 'BoArD00000000000000000aa',
        'bizboard' => 'BiZbOaRd0000000000000000', 'lib' => 'LiBrArY00000000000000000', 'bp' => 'BlUePrInT000000000000000',
        'sheet' => 'ShEeT0000000000000000000', 'off' => 'OfF00000000000000000000a',
    ];

    private function meta(array $portals = null): array
    {
        $t = self::T;

        return [
            'v' => 3,
            'cats' => [['id' => 'c1', 'name' => 'E-commerce']],
            'biz' => [['id' => 'b1', 'name' => 'Faizat', 'color' => 'violet', 'cat' => 'c1', 'fin' => 'fs1'], ['id' => 'b2', 'name' => 'Other']],
            'projects' => [
                ['id' => 'p1', 'name' => 'Ramadan', 'biz' => 'b1', 'status' => 'active', 'pages' => [['id' => 'pg1', 'kind' => 'images', 'title' => 'Pics'], ['id' => 'pg2', 'kind' => 'note', 'title' => 'Brief']]],
                ['id' => 'p2', 'name' => 'Secret project', 'biz' => 'b2', 'pages' => [['id' => 'pgX', 'kind' => 'note', 'title' => 'Secret']]],
                ['id' => 'p3', 'name' => 'Old', 'biz' => 'b1', 'archived' => true, 'pages' => [['id' => 'pgA', 'kind' => 'note', 'title' => 'Old']]],
            ],
            'trash' => [['type' => 'page', 'at' => 0]],
            'team' => ['members' => [['id' => 'u1', 'name' => 'Omar', 'email' => 'omar@example.test']]],
            'portals' => $portals ?? [
                ['id' => 'x1', 'token' => $t['project'], 'kind' => 'project', 'ref' => 'p1', 'on' => true, 'created' => 1],
                ['id' => 'x2', 'token' => $t['archived'], 'kind' => 'project', 'ref' => 'p3', 'on' => true],
                ['id' => 'x3', 'token' => $t['board'], 'kind' => 'board', 'ref' => 'vb1', 'on' => true],
                ['id' => 'x4', 'token' => $t['bizboard'], 'kind' => 'board', 'ref' => 'vb2', 'on' => true],
                ['id' => 'x5', 'token' => $t['lib'], 'kind' => 'lib', 'ref' => 'l1', 'on' => true],
                ['id' => 'x6', 'token' => $t['bp'], 'kind' => 'bp', 'ref' => 'bp1', 'on' => true],
                ['id' => 'x7', 'token' => $t['sheet'], 'kind' => 'sheet', 'ref' => 's1', 'on' => true],
                ['id' => 'x8', 'token' => $t['off'], 'kind' => 'project', 'ref' => 'p1', 'on' => false],
            ],
            'portalBase' => 'https://portal.example.test',
            'pins' => [],
        ];
    }

    private const DOCS = [
        'wsp/pg1' => ['items' => [['id' => 'i1', 'name' => 'a.png', 'aid' => 'IMGp1']]],
        'wsp/pg2' => ['blocks' => [['t' => 'p', 'x' => 'Brief text']]],
        'wsp/pgX' => ['blocks' => [['t' => 'p', 'x' => 'SECRET PAGE'], ['aid' => 'IMGsecret']]],
        'wsp/pgA' => ['blocks' => [['t' => 'p', 'x' => 'archived page']]],
        'wsv/main' => ['boards' => [['id' => 'vb1', 'title' => 'Dream', 'stage' => 'idea'], ['id' => 'vb2', 'title' => 'Biz board', 'biz' => 'b1'], ['id' => 'vb3', 'title' => 'Private board']]],
        'wsv/vb1' => ['items' => [['id' => 'n', 'aid' => 'IMGboard']]],
        'wsv/vb2' => ['items' => []],
        'wsv/vb3' => ['items' => [['id' => 'z', 'aid' => 'IMGprivate']]],
        'wsy/main' => [
            'items' => [['id' => 'l1', 'kind' => 'file', 'title' => 'Contracts', 'files' => [['aid' => 'PDFl1', 'name' => 'c.pdf']]], ['id' => 'l2', 'kind' => 'guide', 'title' => 'Guide'], ['id' => 'l3', 'kind' => 'link', 'title' => 'Private link']],
            'bps' => [['id' => 'bp1', 'title' => 'Launch', 'rows' => [['t' => 'it', 'ref' => 'l2'], ['t' => 'h', 'x' => 'Step']]], ['id' => 'bp2', 'title' => 'Other bp', 'rows' => [['t' => 'it', 'ref' => 'l3']]]],
        ],
        'wsy/l1' => ['blocks' => []],
        'wsy/l2' => ['blocks' => [['t' => 'p', 'x' => 'guide text']]],
        'wsy/l3' => ['blocks' => [['t' => 'p', 'x' => 'PRIVATE LINK']]],
        'wsd/main' => ['sheets' => [['id' => 's1', 'title' => 'Plan'], ['id' => 's2', 'title' => 'Private sheet']]],
        'wsd/s1' => ['items' => [['id' => 'k', 't' => 'line']]],
        'wsd/s2' => ['items' => [['id' => 'q', 't' => 'SECRET SHEET']]],
        'wst/main' => ['items' => [['id' => 't1', 'text' => 'Secret to-do']]],
        'wsl/main' => ['v' => 1, 'ct' => 'VAULT-CIPHERTEXT'],
        'wsg/main' => ['rate' => 10, 'spaces' => [['id' => 'fs1', 'name' => 'Money']]],
    ];

    protected function setUp(): void
    {
        parent::setUp();
        Storage::fake('assets');
        $this->owner = User::factory()->create();
        $this->actingAs($this->owner);
        foreach (self::DOCS as $p => $d) {
            $this->putJson('/api/docs/'.$p, ['data' => $d])->assertOk();
        }
        $this->putJson('/api/docs/ws/meta', ['data' => $this->meta()])->assertOk();
        auth()->logout();
    }

    private function read(string $kind, string $path): mixed
    {
        return $this->getJson('/api/portal/'.self::T[$kind].'/docs/'.$path)->assertOk()->json('data');
    }

    private function empty(): array
    {
        return ['v' => 3, 'cats' => [], 'biz' => [], 'projects' => [], 'trash' => [], 'team' => ['members' => []]];
    }

    private function portal(string $key): array
    {
        return collect($this->meta()['portals'])->firstWhere('token', self::T[$key]);
    }

    // ---------- the page ----------

    public function test_portal_page_needs_no_account_and_is_not_indexed(): void
    {
        $res = $this->get('/portal/'.self::T['project'])->assertOk()
            ->assertHeader('X-Robots-Tag', 'noindex, nofollow');
        $html = $res->getContent();
        $this->assertStringContainsString('<script src="/claude-shim.js"></script>', $html);
        $this->assertStringNotContainsString('name="ws-user"', $html, 'no account → no ws-user');
        $this->getJson('/api/portal/'.self::T['project'].'/docs/ws/meta')->assertHeader('X-Robots-Tag', 'noindex, nofollow');
        $this->get('/portal/short')->assertNotFound();
    }

    // ---------- each kind (tests 16, 17) ----------

    public function test_project_portal_shows_only_that_project_and_its_pages(): void
    {
        $meta = $this->read('project', 'ws/meta');
        $this->assertSame(['p1'], array_column($meta['projects'], 'id'));
        $this->assertSame([['id' => 'b1', 'name' => 'Faizat', 'color' => 'violet', 'cat' => 'c1', 'fin' => 'fs1']], $meta['biz']);
        $this->assertSame([], $meta['cats']);
        $this->assertSame([], $meta['trash']);
        $this->assertSame(['members' => []], $meta['team']);
        $this->assertSame([$this->portal('project')], $meta['portals']);
        $this->assertSame('https://portal.example.test', $meta['portalBase']);

        $this->assertSame(self::DOCS['wsp/pg1'], $this->read('project', 'wsp/pg1'));
        $this->assertSame(self::DOCS['wsp/pg2'], $this->read('project', 'wsp/pg2'));
        foreach (['wsp/pgX', 'wsp/pgA', 'wst/main', 'wsl/main', 'wsg/main', 'wsv/main', 'wsy/main', 'wsd/main', 'wsv/vb1', 'bad/../path'] as $p) {
            $this->assertNull($this->read('project', $p), $p);
        }
    }

    public function test_archived_project_shows_nothing(): void
    {
        $this->assertSame([], $this->read('archived', 'ws/meta')['projects']);
        $this->assertNull($this->read('archived', 'wsp/pgA'));
    }

    public function test_board_portal_only_for_a_general_board(): void
    {
        $this->assertSame(['boards' => [self::DOCS['wsv/main']['boards'][0]]], $this->read('board', 'wsv/main'));
        $this->assertSame(self::DOCS['wsv/vb1'], $this->read('board', 'wsv/vb1'));
        $this->assertNull($this->read('board', 'wsv/vb3'));
        $this->assertSame([], $this->read('board', 'ws/meta')['projects']);
        // A business's board cannot be a portal.
        $this->assertNull($this->read('bizboard', 'wsv/main'));
        $this->assertNull($this->read('bizboard', 'wsv/vb2'));
    }

    public function test_library_item_portal(): void
    {
        $this->assertSame(['items' => [self::DOCS['wsy/main']['items'][0]], 'bps' => []], $this->read('lib', 'wsy/main'));
        $this->assertSame(self::DOCS['wsy/l1'], $this->read('lib', 'wsy/l1'));
        $this->assertNull($this->read('lib', 'wsy/l2'));
    }

    public function test_blueprint_portal_shows_the_blueprint_and_its_items(): void
    {
        $this->assertSame(['items' => [self::DOCS['wsy/main']['items'][1]], 'bps' => [self::DOCS['wsy/main']['bps'][0]]], $this->read('bp', 'wsy/main'));
        $this->assertSame(self::DOCS['wsy/l2'], $this->read('bp', 'wsy/l2'));
        $this->assertNull($this->read('bp', 'wsy/l3'));
        $this->assertNull($this->read('bp', 'wsy/l1'));
    }

    public function test_drawing_sheet_portal(): void
    {
        $this->assertSame(['sheets' => [self::DOCS['wsd/main']['sheets'][0]]], $this->read('sheet', 'wsd/main'));
        $this->assertSame(self::DOCS['wsd/s1'], $this->read('sheet', 'wsd/s1'));
        $this->assertNull($this->read('sheet', 'wsd/s2'));
    }

    // ---------- off, new link, guessing (tests 18, 19) ----------

    public function test_a_portal_that_is_off_shows_only_that_it_is_off(): void
    {
        $meta = $this->read('off', 'ws/meta');
        $this->assertSame(array_merge($this->empty(), ['portals' => [$this->portal('off')], 'portalBase' => 'https://portal.example.test']), $meta);
        $this->assertNull($this->read('off', 'wsp/pg1'));
    }

    public function test_the_served_app_says_this_portal_is_off_without_the_item(): void
    {
        // Acceptance test 18 with the server sending nothing about the item: the app (v114 fix, /* SERVER */)
        // must check "off" before it looks for the item.
        $js = file_get_contents(public_path('app/app.js'));
        $on = strpos($js, 'if(!x.on)return msg("This portal is off",PORTALV?"This link was turned off by its owner."');
        $tg = strpos($js, 'if(!tg)return msg("This link does not work"');
        $this->assertNotFalse($on, 'the v114 portal-off fix is missing: re-apply it in frontend/index.html, then php artisan workspace:frontend');
        $this->assertNotFalse($tg);
        $this->assertLessThan($tg, $on);
        $this->assertStringNotContainsString('if(!x||!tg)return msg(', $js);
    }

    public function test_unknown_token_and_a_replaced_link_show_nothing(): void
    {
        $nobody = 'ZzZzZzZzZzZzZzZzZzZzZzZz';
        $this->getJson('/api/portal/'.$nobody.'/docs/ws/meta')->assertOk()->assertExactJson(['path' => 'ws/meta', 'data' => $this->empty() + ['portals' => []], 'version' => 1]);
        $this->getJson('/api/portal/'.$nobody.'/docs/wsp/pg1')->assertOk()->assertJsonPath('data', null);
        $this->getJson('/api/portal/'.strtolower(self::T['project']).'/docs/wsp/pg1')->assertJsonPath('data', null);   // tokens are case-sensitive

        // "Make a new link": the old token dies at once.
        $meta = $this->meta();
        $meta['portals'][0]['token'] = 'NeWlInK00000000000000000';
        $this->actingAs($this->owner)->putJson('/api/docs/ws/meta', ['data' => $meta])->assertOk();
        auth()->logout();
        $this->assertSame([], $this->read('project', 'ws/meta')['portals']);
        $this->assertNull($this->read('project', 'wsp/pg1'));
        $this->assertSame(self::DOCS['wsp/pg1'], $this->getJson('/api/portal/NeWlInK00000000000000000/docs/wsp/pg1')->json('data'));
    }

    public function test_portals_are_read_only(): void
    {
        $base = '/api/portal/'.self::T['project'].'/docs/';
        $this->putJson($base.'wsp/pg1', ['data' => ['items' => []]])->assertStatus(403)->assertJson(['code' => 'read_only']);   // only an editable note portal saves (Dec14UpdatesTest)
        $this->deleteJson($base.'wsp/pg1')->assertStatus(405);
        $this->postJson('/api/portal/'.self::T['project'].'/assets', [])->assertNotFound();
        $this->assertSame(self::DOCS['wsp/pg1'], json_decode(app(DocumentStore::class)->get('wsp/pg1')['data'], true));
        // And the visitor gets nothing from the owner's API.
        $this->getJson('/api/docs/wsp/pg1')->assertStatus(401);
    }

    public function test_the_vault_and_other_secrets_never_reach_a_portal(): void
    {
        $all = '';
        foreach (self::T as $kind => $token) {
            foreach (array_merge(['ws/meta'], array_keys(self::DOCS)) as $p) {
                $all .= $this->getJson('/api/portal/'.$token.'/docs/'.$p)->getContent();
            }
            $all .= $this->postJson('/api/portal/'.$token.'/docs/poll', ['paths' => array_fill_keys(array_merge(['ws/meta'], array_keys(self::DOCS)), 0)])->getContent();
            $this->app['cache']->store()->flush();   // only the 60/minute limit, not what we test here
        }
        foreach (['VAULT-CIPHERTEXT', 'Secret to-do', 'Secret project', 'SECRET PAGE', 'Private board', 'PRIVATE LINK', 'SECRET SHEET', 'omar@example.test', 'Money', 'archived page'] as $s) {
            $this->assertStringNotContainsString($s, $all, $s);
        }
    }

    // ---------- live updates ----------

    public function test_poll_sends_changes_filtered_and_turning_off_reaches_the_visitor(): void
    {
        $tok = self::T['project'];
        $v = fn ($p) => $this->getJson("/api/portal/$tok/docs/$p")->json('version');
        $known = ['ws/meta' => $v('ws/meta'), 'wsp/pg1' => $v('wsp/pg1'), 'wsp/pgX' => $v('wsp/pgX')];
        $this->postJson("/api/portal/$tok/docs/poll", ['paths' => $known])->assertExactJson(['changed' => []]);

        $this->actingAs($this->owner)->putJson('/api/docs/wsp/pg1', ['data' => ['items' => []]])->assertOk();
        $this->actingAs($this->owner)->putJson('/api/docs/wsp/pgX', ['data' => ['blocks' => [['x' => 'SECRET 2']]]])->assertOk();
        auth()->logout();
        $changed = collect($this->postJson("/api/portal/$tok/docs/poll", ['paths' => $known])->json('changed'))->keyBy('path');
        $this->assertSame(['items' => []], $changed['wsp/pg1']['data']);
        $this->assertNull($changed['wsp/pgX']['data'] ?? null, 'a page of another project stays hidden');

        $meta = $this->meta();
        $meta['portals'][0]['on'] = false;
        $this->actingAs($this->owner)->putJson('/api/docs/ws/meta', ['data' => $meta])->assertOk();
        auth()->logout();
        $changed = collect($this->postJson("/api/portal/$tok/docs/poll", ['paths' => $known])->json('changed'))->keyBy('path');
        $this->assertFalse($changed['ws/meta']['data']['portals'][0]['on']);
        $this->assertNull($changed['wsp/pg1']['data']);
    }

    // ---------- files ----------

    private function storeFile(string $id, string $mime = 'image/png'): void
    {
        $tmp = tempnam(sys_get_temp_dir(), 'a');
        file_put_contents($tmp, 'DATA-'.$id);
        app(AssetStore::class)->put($tmp, $mime, $id, $this->owner->id, $id);
        @unlink($tmp);
    }

    public function test_files_only_those_the_opened_portal_shows(): void
    {
        foreach (['IMGp1', 'IMGsecret', 'IMGboard', 'IMGprivate', 'PDFl1'] as $id) {
            $this->storeFile($id, $id === 'PDFl1' ? 'application/pdf' : 'image/png');
        }
        $this->get('/_blob/IMGp1')->assertNotFound();                 // not before opening a portal

        $this->get('/portal/'.self::T['project'])->assertOk();
        $this->get('/_blob/IMGp1')->assertOk()->assertHeader('Content-Type', 'image/png');
        $this->get('/_blob/IMGsecret')->assertNotFound();
        $this->get('/_blob/IMGboard')->assertNotFound();

        $this->get('/portal/'.self::T['lib']);
        $this->get('/_blob/PDFl1')->assertOk();
        $this->get('/portal/'.self::T['board']);
        $this->get('/_blob/IMGboard')->assertOk();
        $this->get('/_blob/IMGprivate')->assertNotFound();

        // A picture added a moment ago shows at once; when the portal is off, files stop.
        $this->storeFile('IMGnew');
        $this->actingAs($this->owner)->putJson('/api/docs/wsp/pg1', ['data' => ['items' => [['aid' => 'IMGp1'], ['aid' => 'IMGnew']]]]);
        auth()->logout();
        $this->get('/_blob/IMGnew')->assertOk();
        $meta = $this->meta();
        $meta['portals'][0]['on'] = false;
        $this->actingAs($this->owner)->putJson('/api/docs/ws/meta', ['data' => $meta]);
        auth()->logout();
        $this->get('/_blob/IMGp1')->assertNotFound();
    }

    // ---------- limits ----------

    public function test_sixty_requests_a_minute_per_address(): void
    {
        $url = '/api/portal/ZzZzZzZzZzZzZzZzZzZzZzZz/docs/ws/meta';
        for ($i = 0; $i < 60; $i++) {
            $this->getJson($url)->assertOk();
        }
        $this->getJson($url)->assertStatus(429)->assertJson(['code' => 'too_many_requests']);
        $this->get('/portal/ZzZzZzZzZzZzZzZzZzZzZzZz')->assertStatus(429);
    }

    public function test_the_portal_cache_follows_the_import(): void
    {
        $file = tempnam(sys_get_temp_dir(), 'bk');
        $meta = $this->meta([['id' => 'x9', 'token' => 'FrOmImPoRt00000000000000', 'kind' => 'sheet', 'ref' => 's1', 'on' => true]]);
        file_put_contents($file, json_encode(['app' => 'karim-workspace', 'v' => 3, 'meta' => $meta, 'docs' => ['wsd/main' => self::DOCS['wsd/main']]]));
        $this->artisan('workspace:import', ['file' => $file])->assertExitCode(0);
        unlink($file);
        $this->assertSame(['FrOmImPoRt00000000000000'], DB::table('portals')->pluck('token')->all());
        $this->assertSame(['sheets' => [self::DOCS['wsd/main']['sheets'][0]]], $this->getJson('/api/portal/FrOmImPoRt00000000000000/docs/wsd/main')->json('data'));
        $this->assertSame([], $this->read('project', 'ws/meta')['portals']);
    }
}
