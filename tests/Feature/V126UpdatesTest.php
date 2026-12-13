<?php

namespace Tests\Feature;

use App\Mail\ManagerInvite;
use App\Models\User;
use App\Services\DocumentStore;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

/**
 * App v115–v126 on the server: note portals, vision board sheets, finance sharing per team member
 * (can add entries / partner view only), Karim setting a team password, and who added each entry ("by").
 */
class V126UpdatesTest extends TestCase
{
    use RefreshDatabase;

    private User $owner;

    private const NOTE = 'NoTe00000000000000000000';

    private const NOTE_OFF = 'NoTeOfF00000000000000000';

    private const BOARD = 'BoArD00000000000000000aa';

    private function meta(array $members = []): array
    {
        return [
            'v' => 3, 'cats' => [], 'projects' => [], 'trash' => [], 'pins' => [],
            'biz' => [['id' => 'b1', 'name' => 'Faizat', 'fin' => 'fs1'], ['id' => 'b2', 'name' => 'Snack', 'fin' => 'fs2']],
            'team' => ['members' => $members],
            'portals' => [
                ['id' => 'x1', 'token' => self::NOTE, 'kind' => 'note', 'ref' => 'n1', 'on' => true],
                ['id' => 'x2', 'token' => self::NOTE_OFF, 'kind' => 'note', 'ref' => 'n1', 'on' => false],
                ['id' => 'x3', 'token' => self::BOARD, 'kind' => 'board', 'ref' => 'vb1', 'on' => true],
            ],
        ];
    }

    /** Omar: Faizat (fs1) "can add entries", Snack (fs2) "partner · view only". */
    private const OMAR = ['id' => 'u1', 'name' => 'Omar', 'email' => 'omar@example.test', 'fin' => ['all' => false, 'spaces' => ['fs1'], 'view' => ['fs2']]];

    private const Y2026 = ['entries' => [
        ['id' => 'k1', 'k' => 'in', 'a' => 1000, 'c' => 'MAD', 'd' => '2026-12-01', 's' => 'fs1', 'l' => 'Karim sale', 't' => 1],
        ['id' => 'k2', 'k' => 'in', 'a' => 500, 'c' => 'MAD', 'd' => '2026-12-02', 's' => 'fs2', 'l' => 'Snack sale', 't' => 2],
    ]];

    protected function setUp(): void
    {
        parent::setUp();
        Mail::fake();
        $this->owner = User::factory()->create(['name' => 'Karim', 'email' => 'karim@example.test']);
        $this->actingAs($this->owner);
        $docs = [
            'wsn/main' => ['books' => [['id' => 'bk1', 'name' => 'Ideas', 'pages' => [
                ['id' => 'n1', 'title' => 'Shared note', 'share' => ['u1' => 'editor']],
                ['id' => 'n2', 'title' => 'Private note'],
            ]]], 'quick' => [['id' => 'q', 'text' => 'SECRET QUICK NOTE']]],
            'wsn/n1' => ['blocks' => [['id' => 'a', 'type' => 'text', 'text' => 'note text']]],
            'wsn/n2' => ['blocks' => [['id' => 'b', 'type' => 'text', 'text' => 'PRIVATE NOTE']]],
            'wsv/main' => ['boards' => [
                ['id' => 'vb1', 'title' => 'Dream', 'sheets' => [['id' => '', 'name' => 'Sheet 1'], ['id' => 'sA', 'name' => 'Plan B']]],
                ['id' => 'vb2', 'title' => 'Private board', 'sheets' => [['id' => '', 'name' => 'Sheet 1'], ['id' => 'sZ', 'name' => 'Secret']]],
            ]],
            'wsv/vb1' => ['nodes' => [['id' => 'x', 'text' => 'board']]],
            'wsv/vb1-sA' => ['nodes' => [['id' => 'y', 'text' => 'sheet B']]],
            'wsv/vb1-sQ' => ['nodes' => [['id' => 'q', 'text' => 'NOT LISTED']]],
            'wsv/vb2-sZ' => ['nodes' => [['id' => 'z', 'text' => 'SECRET SHEET']]],
            'wst/main' => ['items' => [['id' => 't1', 'text' => 'Secret to-do']]],
            'wsg/main' => ['rate' => 10, 'years' => [2026], 'spaces' => [
                ['id' => 'fs1', 'name' => 'Faizat', 'projects' => []], ['id' => 'fs2', 'name' => 'Snack', 'projects' => [['id' => 'sp', 'name' => 'Kiosk']]],
            ]],
            'wsg/y2026' => self::Y2026,
        ];
        foreach ($docs as $p => $d) {
            $this->putJson('/api/docs/'.$p, ['data' => $d])->assertOk();
        }
        $this->putJson('/api/docs/ws/meta', ['data' => $this->meta([self::OMAR])])->assertOk();
        auth()->logout();
    }

    private function portal(string $token, string $path): mixed
    {
        return $this->getJson("/api/portal/$token/docs/$path")->assertOk()->json('data');
    }

    private function asOmar(): static
    {
        return $this->actingAs(User::where('member_id', 'u1')->firstOrFail());
    }

    private function entries(): array
    {
        return json_decode(app(DocumentStore::class)->get('wsg/y2026')['data'], true)['entries'];
    }

    // ---------- Portals ----------

    public function test_a_note_portal_shows_that_note_only(): void
    {
        $this->get('/portal/'.self::NOTE)->assertOk();
        $this->assertSame(['books' => [['id' => 'bk1', 'name' => '', 'pages' => [['id' => 'n1', 'title' => 'Shared note']]]], 'quick' => []],
            $this->portal(self::NOTE, 'wsn/main'), 'only that page, no sharing list, no quick notes');
        $this->assertSame('note text', $this->portal(self::NOTE, 'wsn/n1')['blocks'][0]['text']);
        $this->assertNull($this->portal(self::NOTE, 'wsn/n2'));
        $this->assertNull($this->portal(self::NOTE, 'wst/main'));
        $this->assertSame('note', $this->portal(self::NOTE, 'ws/meta')['portals'][0]['kind']);
    }

    public function test_a_note_portal_that_is_off_shows_only_that_it_is_off(): void
    {
        $meta = $this->portal(self::NOTE_OFF, 'ws/meta');
        $this->assertSame([['id' => 'x2', 'token' => self::NOTE_OFF, 'kind' => 'note', 'ref' => 'n1', 'on' => false]], $meta['portals']);
        $this->assertNull($this->portal(self::NOTE_OFF, 'wsn/main'));
        $this->assertNull($this->portal(self::NOTE_OFF, 'wsn/n1'));
        // The served app checks "off" before looking for the item, so the visitor reads "This portal is off".
        $this->assertStringContainsString('if(!x.on)return msg("This portal is off"', file_get_contents(public_path('app/app.js')));
    }

    public function test_a_board_portal_reads_its_own_sheets_and_nothing_else(): void
    {
        $this->assertSame('sheet B', $this->portal(self::BOARD, 'wsv/vb1-sA')['nodes'][0]['text']);
        $this->assertSame('board', $this->portal(self::BOARD, 'wsv/vb1')['nodes'][0]['text']);
        $this->assertNull($this->portal(self::BOARD, 'wsv/vb1-sQ'), 'a sheet the board does not list');
        $this->assertNull($this->portal(self::BOARD, 'wsv/vb2-sZ'), "another board's sheet");
        $this->assertNull($this->portal(self::BOARD, 'wsv/vb2'));
        $this->assertNull($this->portal(self::BOARD, 'wst/main'));
        $this->putJson('/api/portal/'.self::BOARD.'/docs/wsv/vb1-sA', ['data' => []])->assertStatus(405);
    }

    public function test_karim_reads_writes_and_deletes_board_sheet_documents(): void
    {
        $this->actingAs($this->owner);
        $this->putJson('/api/docs/wsv/vb1-sNew', ['data' => ['nodes' => [], 'edges' => []]])->assertOk()->assertJsonPath('version', 1);
        $this->getJson('/api/docs/wsv/vb1-sNew')->assertOk()->assertJsonPath('data.edges', []);
        $this->deleteJson('/api/docs/wsv/vb1-sNew')->assertOk();
        $this->getJson('/api/docs/wsv/vb1-sNew')->assertOk()->assertJsonPath('data', null);
    }

    // ---------- Finance sharing: can add entries / partner (view only) ----------

    public function test_access_rows_and_ws_user_show_what_is_view_only(): void
    {
        $omar = User::where('member_id', 'u1')->firstOrFail();
        $rows = DB::table('manager_finance_access')->where('user_id', $omar->id)->orderBy('space_id')->get(['space_id', 'can_edit'])
            ->map(fn ($r) => [$r->space_id, (int) $r->can_edit])->all();
        $this->assertSame([['fs1', 1], ['fs2', 0]], $rows);
        $this->assertSame(['id' => 'u1', 'mid' => 'u1', 'name' => 'Omar', 'role' => 'manager', 'ro' => ['fs2']], $omar->wsUser());
        $page = $this->asOmar()->get('/')->assertOk()->getContent();
        $this->assertStringContainsString('&quot;mid&quot;:&quot;u1&quot;', $page);
        $this->assertStringContainsString('&quot;ro&quot;:[&quot;fs2&quot;]', $page);
    }

    public function test_a_partner_reads_a_view_only_business_but_never_writes_there(): void
    {
        $this->asOmar();
        $this->assertSame(['k1', 'k2'], array_column($this->getJson('/api/docs/wsg/y2026')->json('data.entries'), 'id'), 'reads A');

        // A new entry for the view-only business is refused, and nothing is written.
        $v = $this->getJson('/api/docs/wsg/y2026')->json('version');
        $add = ['id' => 'm9', 'k' => 'in', 'a' => 1, 's' => 'fs2', 'd' => '2026-12-09'];
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [...self::Y2026['entries'], $add]]])
            ->assertStatus(403)->assertJson(['code' => 'view_only']);
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [...self::Y2026['entries'], ['k' => 'in', 'a' => 1, 's' => 'fs2']]]])->assertStatus(403);
        $this->assertSame($v, $this->getJson('/api/docs/wsg/y2026')->json('version'));

        // Changing, moving or deleting a view-only entry changes nothing there (the server's copy stays).
        $changed = ['a' => 1] + self::Y2026['entries'][1];
        $moved = ['s' => 'fs1'] + self::Y2026['entries'][1];
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [self::Y2026['entries'][0], $changed]]])->assertOk();
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [self::Y2026['entries'][0], $moved]]])->assertOk();
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [self::Y2026['entries'][0]]]])->assertOk();
        $this->assertSame(self::Y2026['entries'], $this->entries());

        // Projects of a view-only business cannot change either.
        $main = $this->getJson('/api/docs/wsg/main')->json('data');
        $main['spaces'][1]['projects'] = [];
        $this->putJson('/api/docs/wsg/main', ['data' => $main])->assertOk()->assertJsonPath('data.spaces.1.projects.0.id', 'sp');
    }

    public function test_an_entry_karim_just_deleted_is_not_refused_when_an_old_page_sends_it_back(): void
    {
        $this->actingAs($this->owner);
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [self::Y2026['entries'][0]]]])->assertOk();
        $this->asOmar();
        $mine = ['id' => 'm1', 'k' => 'out', 'a' => 5, 's' => 'fs1', 'd' => '2026-12-10'];
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [...self::Y2026['entries'], $mine]]])->assertOk();
        $this->assertSame(['k1', 'm1'], array_column($this->entries(), 'id'), 'his entry is saved, the deleted one stays deleted');
    }

    public function test_a_partner_with_only_view_only_businesses_cannot_write_at_all(): void
    {
        $this->actingAs($this->owner);
        $this->putJson('/api/docs/ws/meta', ['data' => $this->meta([['fin' => ['all' => false, 'spaces' => [], 'view' => ['fs1', 'fs2']]] + self::OMAR])])->assertOk();
        $this->asOmar();
        $this->getJson('/api/docs/wsg/main')->assertOk()->assertJsonCount(2, 'data.spaces');
        $this->putJson('/api/docs/wsg/y2026', ['data' => self::Y2026])->assertStatus(403)->assertJson(['code' => 'view_only']);
        $this->putJson('/api/docs/wsg/main', ['data' => ['spaces' => []]])->assertStatus(403);
    }

    // ---------- Who added an entry ("by") ----------

    public function test_a_managers_new_entry_gets_their_id_whatever_the_browser_sends(): void
    {
        $this->asOmar();
        $new = ['id' => 'm1', 'k' => 'out', 'a' => 80, 's' => 'fs1', 'd' => '2026-12-05', 'by' => 'someone-else'];
        $res = $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [...self::Y2026['entries'], $new]]])->assertOk();
        $this->assertSame('u1', $res->json('data.entries.2.by'));
        $this->assertSame('u1', $this->entries()[2]['by']);
    }

    public function test_karim_editing_a_managers_entry_keeps_its_by(): void
    {
        $this->asOmar();
        $new = ['id' => 'm1', 'k' => 'out', 'a' => 80, 's' => 'fs1', 'd' => '2026-12-05'];
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [...self::Y2026['entries'], $new]]])->assertOk();

        $this->actingAs($this->owner);
        $e = $this->entries();
        $e[2]['a'] = 99;
        unset($e[2]['by']);                         // even if Karim's page lost it…
        $e[0]['by'] = 'u1';                         // …or claims one of his own entries is Omar's
        $e[] = ['id' => 'k3', 'k' => 'in', 'a' => 7, 's' => 'fs2', 'd' => '2026-12-06'];
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => $e]])->assertOk()->assertJsonPath('data.entries.2.by', 'u1');
        $saved = $this->entries();
        $this->assertSame([99, 'u1'], [$saved[2]['a'], $saved[2]['by']]);
        $this->assertArrayNotHasKey('by', $saved[0]);
        $this->assertArrayNotHasKey('by', $saved[3], "Karim's own new entry has no by");
    }

    public function test_a_manager_editing_karims_entry_adds_no_by_and_editing_his_own_keeps_it(): void
    {
        $this->asOmar();
        $mine = ['id' => 'm1', 'k' => 'out', 'a' => 80, 's' => 'fs1', 'd' => '2026-12-05'];
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [...self::Y2026['entries'], $mine]]])->assertOk();
        $karims = ['a' => 1234, 'by' => 'u1'] + self::Y2026['entries'][0];
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [$karims, self::Y2026['entries'][1], ['a' => 81, 'by' => 'zz'] + $mine]]])->assertOk();
        $saved = $this->entries();
        $this->assertSame(1234, $saved[0]['a']);
        $this->assertArrayNotHasKey('by', $saved[0]);
        $this->assertSame([81, 'u1'], [$saved[2]['a'], $saved[2]['by']]);
    }

    // ---------- Karim sets a team password ----------

    public function test_team_password_is_owner_only_needs_8_characters_and_then_the_user_signs_in(): void
    {
        $body = ['member_id' => 'u7', 'name' => 'Sara', 'email' => 'Sara@Example.test', 'password' => 'sara-pass-123'];

        $this->asOmar()->postJson('/api/team/password', $body)->assertStatus(403);
        auth()->logout();
        $this->postJson('/api/team/password', $body)->assertStatus(401);

        $this->actingAs($this->owner);
        $this->postJson('/api/team/password', ['password' => 'short12'] + $body)->assertStatus(422)->assertJson(['code' => 'invalid']);
        $this->postJson('/api/team/password', ['email' => 'karim@example.test'] + $body)->assertStatus(422);
        $this->postJson('/api/team/password', ['email' => 'omar@example.test'] + $body)->assertStatus(422);
        $this->postJson('/api/team/password', $body)->assertOk()->assertJson(['ok' => true]);

        $sara = User::where('member_id', 'u7')->firstOrFail();
        $this->assertSame(['sara@example.test', 'manager', true], [$sara->email, $sara->role, $sara->active]);
        $this->assertTrue(Hash::check('sara-pass-123', $sara->password));
        $this->assertSame(0, DB::table('documents')->where('data', 'like', '%sara-pass-123%')->count(), 'never in a document');

        // The Team page then saves ws/meta with her Finances access: same account, no invite e-mail.
        $sara2 = ['id' => 'u7', 'name' => 'Sara', 'email' => 'sara@example.test', 'fin' => ['all' => false, 'spaces' => ['fs1']]];
        $this->putJson('/api/docs/ws/meta', ['data' => $this->meta([self::OMAR, $sara2])])->assertOk();
        $this->assertSame(1, User::where('email', 'sara@example.test')->count());
        Mail::assertNotSent(ManagerInvite::class, fn ($m) => $m->hasTo('sara@example.test'));

        auth()->logout();
        $this->post('/login', ['email' => 'sara@example.test', 'password' => 'sara-pass-123'])->assertRedirect('/');
        $this->assertAuthenticatedAs($sara);

        // A new password replaces the old one.
        auth()->logout();
        $this->actingAs($this->owner)->postJson('/api/team/password', ['password' => 'new-sara-pass-9'] + $body)->assertOk();
        $this->assertTrue(Hash::check('new-sara-pass-9', $sara->fresh()->password));
    }
}
