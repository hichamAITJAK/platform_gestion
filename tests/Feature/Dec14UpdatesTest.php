<?php

namespace Tests\Feature;

use App\Models\User;
use App\Services\DocumentStore;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

/**
 * Karim's changes of 14 Dec 2026 (docs/04):
 *  - a note portal can be made editable: the visitor saves that one note as a guest, cleaned by the server;
 *  - Karim's Personal expenses can be shared with a manager (never a partner).
 */
class Dec14UpdatesTest extends TestCase
{
    use RefreshDatabase;

    private const ED = 'EdItAbLeNoTe000000000000';   // editable note portal

    private const RO = 'ReAdOnLyNoTe000000000000';   // same kind, not editable

    private const OFF = 'OfFeDiTaBlE0000000000000';  // editable but off

    private const NOTE = ['title' => 'Shopping', 'pinned' => true, 'blocks' => [
        ['id' => 'a1', 'type' => 'text', 'text' => 'Buy', 'html' => '<b>Buy</b>'],
        ['id' => 'a2', 'type' => 'todo', 'text' => 'Milk', 'html' => 'Milk', 'done' => false, 'inbox' => ['at' => 5, 'seen' => true]],
        ['id' => 'a3', 'type' => 'image', 'aid' => 'IMGkarim', 'w' => 300],
        ['id' => 'a4', 'type' => 'divider', 'w' => 2, 'line' => 'solid', 'color' => '#e4e4e7'],
    ]];

    private User $owner;

    protected function setUp(): void
    {
        parent::setUp();
        Mail::fake();
        $this->owner = User::factory()->create(['name' => 'Karim']);
        $this->actingAs($this->owner);
        $this->putJson('/api/docs/wsn/main', ['data' => ['books' => [['id' => 'bk1', 'name' => 'Home', 'pages' => [
            ['id' => 'n1', 'title' => 'Shopping', 'share' => ['u1' => 'edit']], ['id' => 'n2', 'title' => 'Diary'],
        ]]], 'quick' => []]])->assertOk();
        $this->putJson('/api/docs/wsn/n1', ['data' => self::NOTE])->assertOk();
        $this->putJson('/api/docs/wsn/n2', ['data' => ['blocks' => [['id' => 'd1', 'type' => 'text', 'text' => 'PRIVATE DIARY']]]])->assertOk();
        $this->putJson('/api/docs/wsg/main', ['data' => ['rate' => 10, 'years' => [2026], 'spaces' => [['id' => 'fs1', 'name' => 'Faizat', 'projects' => []]],
            'debts' => [['id' => 'd1', 'l' => 'Loan', 'a' => 1]], 'cats' => []]])->assertOk();
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [
            ['id' => 'k1', 'k' => 'in', 'a' => 1000, 'c' => 'MAD', 'd' => '2026-12-01', 's' => 'fs1', 'l' => 'Sale'],
            ['id' => 'k3', 'k' => 'out', 'a' => 30, 'c' => 'MAD', 'd' => '2026-12-03', 's' => 'personal', 'l' => 'Groceries'],
        ]]])->assertOk();
        $this->saveMeta();
        auth()->logout();
    }

    /** ws/meta with the three note portals and these team members. */
    private function saveMeta(array $members = []): void
    {
        $this->actingAs($this->owner)->putJson('/api/docs/ws/meta', ['data' => ['v' => 3, 'cats' => [], 'projects' => [], 'trash' => [],
            'biz' => [['id' => 'b1', 'name' => 'Faizat', 'fin' => 'fs1']],
            'team' => ['members' => $members],
            'portals' => [
                ['id' => 'x1', 'token' => self::ED, 'kind' => 'note', 'ref' => 'n1', 'on' => true, 'edit' => true],
                ['id' => 'x2', 'token' => self::RO, 'kind' => 'note', 'ref' => 'n1', 'on' => true],
                ['id' => 'x3', 'token' => self::OFF, 'kind' => 'note', 'ref' => 'n1', 'on' => false, 'edit' => true],
            ]]])->assertOk();
    }

    private function note(): array
    {
        return json_decode(app(DocumentStore::class)->get('wsn/n1')['data'], true);
    }

    private function guestPut(string $token, string $path, array $data)
    {
        return $this->putJson("/api/portal/$token/docs/$path", ['data' => $data, 'base' => 1]);
    }

    // ---------- Editable note portal ----------

    public function test_a_guest_saves_the_note_of_an_editable_note_portal(): void
    {
        $blocks = self::NOTE['blocks'];
        $blocks[1]['done'] = true;                                          // ticks the to-do
        $blocks[] = ['id' => 'g1', 'type' => 'text', 'text' => 'Bread', 'html' => 'Bread'];
        $r = $this->guestPut(self::ED, 'wsn/n1', ['blocks' => $blocks])->assertOk();

        $note = $this->note();
        $this->assertTrue($note['blocks'][1]['done']);
        $this->assertSame(['at' => 5, 'seen' => true], $note['blocks'][1]['inbox']);   // Karim's mark stays
        $this->assertSame('Bread', $note['blocks'][4]['text']);
        $this->assertSame(self::NOTE['blocks'][2], $note['blocks'][2]);                // his picture, untouched
        $this->assertSame('Shopping', $note['title']);
        $this->assertTrue($note['pinned']);
        $this->assertSame($note, $r->json('data'));

        // Saved as a guest: no user in the history, the previous note kept.
        $audit = DB::table('document_audit')->where('path', 'wsn/n1')->orderByDesc('id')->first();
        $this->assertNull($audit->user_id);
        $this->assertSame(self::NOTE, json_decode($audit->previous, true));

        // The version the visitor gets is the portal's, so his next poll sees no change.
        $this->assertSame($this->getJson('/api/portal/'.self::ED.'/docs/wsn/n1')->json('version'), $r->json('version'));
        $this->postJson('/api/portal/'.self::ED.'/docs/poll', ['paths' => ['wsn/n1' => $r->json('version')]])->assertOk()->assertExactJson(['changed' => []]);
    }

    public function test_only_the_note_of_an_editable_portal_that_is_on(): void
    {
        $bad = ['blocks' => [['id' => 'z', 'type' => 'text', 'text' => 'HACKED']]];
        $this->guestPut(self::RO, 'wsn/n1', $bad)->assertStatus(403)->assertJson(['code' => 'read_only']);
        $this->guestPut(self::OFF, 'wsn/n1', $bad)->assertStatus(403);
        foreach (['wsn/n2', 'wsn/main', 'ws/meta', 'wsl/main', 'wsg/y2026', 'wsp/n1'] as $path) {
            $this->guestPut(self::ED, $path, $bad)->assertStatus(403);
        }
        $this->guestPut('NoSuChToKeN0000000000000', 'wsn/n1', $bad)->assertStatus(403);
        $this->deleteJson('/api/portal/'.self::ED.'/docs/wsn/n1')->assertStatus(405);
        $this->putJson('/api/portal/'.self::ED.'/docs/wsn/n1', ['data' => ['nope' => 1]])->assertStatus(400);
        $this->assertSame(self::NOTE, $this->note());
        $this->assertStringContainsString('PRIVATE DIARY', app(DocumentStore::class)->get('wsn/n2')['data']);

        // "edit" must be exactly true.
        $this->actingAs($this->owner)->putJson('/api/docs/ws/meta', ['data' => ['v' => 3, 'portals' => [
            ['id' => 'x1', 'token' => self::ED, 'kind' => 'note', 'ref' => 'n1', 'on' => true, 'edit' => 'yes'],
        ]]])->assertOk();
        auth()->logout();
        $this->guestPut(self::ED, 'wsn/n1', $bad)->assertStatus(403);
    }

    public function test_a_page_removed_from_the_notebook_can_no_longer_be_saved(): void
    {
        $this->actingAs($this->owner)->putJson('/api/docs/wsn/main', ['data' => ['books' => [['id' => 'bk1', 'pages' => []]]]])->assertOk();
        auth()->logout();
        $this->guestPut(self::ED, 'wsn/n1', ['blocks' => []])->assertStatus(403);
    }

    public function test_nothing_harmful_a_guest_sends_is_kept(): void
    {
        $this->guestPut(self::ED, 'wsn/n1', ['evil' => '<script>', 'title' => 'Renamed', 'blocks' => [
            ['id' => 'a1', 'type' => 'text', 'text' => 'Hi', 'onclick' => 'x()', 'html' => '<b onclick="x()">Hi</b><img src=x onerror="alert(1)"><script>alert(2)</script>'
                .'<a href="javascript:alert(3)">link</a><span style="color:#16a34a;background:url(javascript:x)">green</span>'
                .'<span style="font-size:14px;color:red;behavior:url(x)">size</span><i>it</i><div>line two</div>'],
            ['id' => 'a2', 'type' => 'todo', 'text' => 'Milk', 'done' => 'yes', 'inbox' => ['at' => 1, 'seen' => false]],
            ['id' => 'a3', 'type' => 'image', 'aid' => 'IMGstolen', 'w' => 999],                       // his picture changed
            ['id' => 'a4', 'type' => 'divider', 'w' => 2, 'line' => 'solid', 'color' => 'red" onmouseover="x()'],
            ['id' => 'g2', 'type' => 'image', 'aid' => 'IMGother'],                                    // a new picture
            ['id' => 'g3', 'type' => 'script', 'text' => 'x'],
            ['id' => 'bad id!', 'type' => 'text', 'text' => 'x'],
            ['id' => 'g4', 'type' => 'table', 'rows' => [['<b>a</b>', ['x']], ['c']], 'head' => true],
            ['id' => 'g5', 'type' => 'callout', 'text' => 'c', 'tone' => 'blue;x', 'align' => 'left;x'],
        ]])->assertOk();

        $note = $this->note();
        $this->assertArrayNotHasKey('evil', $note);
        $this->assertSame('Shopping', $note['title']);                    // only blocks are the guest's
        $b = array_column($note['blocks'], null, 'id');
        $this->assertSame(['a1', 'a2', 'a3', 'a4', 'g4', 'g5'], array_keys($b));

        $this->assertSame('<b>Hi</b>link<span style="color:#16a34a">green</span><span style="font-size:14px">size</span><i>it</i><br>line two', $b['a1']['html']);
        $this->assertArrayNotHasKey('onclick', $b['a1']);
        $this->assertFalse($b['a2']['done']);
        $this->assertSame(['at' => 5, 'seen' => true], $b['a2']['inbox']);
        $this->assertSame(self::NOTE['blocks'][2], $b['a3']);             // picture: Karim's, as it was
        $this->assertSame('#e4e4e7', $b['a4']['color']);                  // bad colour refused, his stays
        $this->assertSame([['<b>a</b>', ''], ['c']], $b['g4']['rows']);   // plain text (the app escapes cells)
        $this->assertArrayNotHasKey('tone', $b['g5']);
        $this->assertArrayNotHasKey('align', $b['g5']);
        $this->assertStringNotContainsString('javascript', json_encode($note));
        $this->assertStringNotContainsString('onerror', json_encode($note));
    }

    public function test_guest_saves_have_their_own_limit_of_sixty_a_minute(): void
    {
        $blocks = self::NOTE['blocks'];
        for ($i = 0; $i < 60; $i++) {
            $blocks[0]['text'] = "v$i";
            $this->guestPut(self::ED, 'wsn/n1', ['blocks' => $blocks])->assertOk();
        }
        $this->guestPut(self::ED, 'wsn/n1', ['blocks' => $blocks])->assertStatus(429);
        $this->getJson('/api/portal/'.self::ED.'/docs/wsn/n1')->assertOk();    // reading still works
    }

    // ---------- Personal expenses shared with a manager ----------

    private function team(array $omarFin, array $piaFin = ['all' => false, 'spaces' => ['fs1']]): void
    {
        $this->saveMeta([
            ['id' => 'u1', 'name' => 'Omar', 'email' => 'omar@example.test', 'role' => 'manager', 'fin' => $omarFin],
            ['id' => 'p1', 'name' => 'Pia', 'email' => 'pia@example.test', 'role' => 'partner', 'fin' => $piaFin],
        ]);
        auth()->logout();
    }

    private function as(string $mid): static
    {
        return $this->actingAs(User::where('member_id', $mid)->firstOrFail());
    }

    private function ids(): array
    {
        return array_column($this->getJson('/api/docs/wsg/y2026')->assertOk()->json('data.entries'), 'id');
    }

    public function test_personal_is_hidden_from_a_manager_unless_karim_shares_it(): void
    {
        $this->team(['all' => false, 'spaces' => ['fs1']]);
        $this->as('u1');
        $this->assertSame(['k1'], $this->ids());
        $this->assertArrayNotHasKey('per', $this->getJson('/api/me')->json());
        // He cannot add a personal expense either.
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [
            ['id' => 'k1', 'k' => 'in', 'a' => 1000, 'c' => 'MAD', 'd' => '2026-12-01', 's' => 'fs1', 'l' => 'Sale'],
            ['id' => 'm1', 'k' => 'out', 'a' => 5, 'c' => 'MAD', 'd' => '2026-12-04', 's' => 'personal', 'l' => 'Taxi'],
        ]]])->assertOk();
        $this->assertNotContains('m1', array_column(json_decode(app(DocumentStore::class)->get('wsg/y2026')['data'], true)['entries'], 'id'));
    }

    public function test_a_manager_karim_shares_personal_with_sees_and_edits_it(): void
    {
        $this->team(['all' => false, 'spaces' => ['fs1'], 'personal' => true]);
        $this->assertTrue(DB::table('manager_finance_access')->where('space_id', 'personal')->exists());
        $this->as('u1');
        $this->assertSame(['k1', 'k3'], $this->ids());
        $this->assertTrue($this->getJson('/api/me')->json('per'));
        $this->assertStringContainsString('&quot;per&quot;:true', $this->get('/')->getContent());
        $main = $this->getJson('/api/docs/wsg/main')->json('data');
        $this->assertSame([], $main['debts']);                             // Debt is never shared

        [$entries, $v] = [$this->getJson('/api/docs/wsg/y2026')->json('data.entries'), $this->getJson('/api/docs/wsg/y2026')->json('version')];
        $entries[1]['a'] = 35;                                              // edits Groceries
        $entries[] = ['id' => 'm1', 'k' => 'out', 'a' => 5, 'c' => 'MAD', 'd' => '2026-12-04', 's' => 'personal', 'l' => 'Taxi', 'for' => 'p1'];
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => $entries], 'base' => $v])->assertOk();
        $saved = array_column(json_decode(app(DocumentStore::class)->get('wsg/y2026')['data'], true)['entries'], null, 'id');
        $this->assertSame(35, $saved['k3']['a']);
        $this->assertSame('u1', $saved['m1']['by']);
        $this->assertSame('owner', $saved['m1']['for']);                    // a personal expense is always Karim's
    }

    public function test_a_manager_with_all_finances_gets_personal_only_if_ticked(): void
    {
        $this->team(['all' => true]);
        $this->as('u1');
        $this->assertSame(['k1'], $this->ids());
        auth()->logout();
        $this->team(['all' => true, 'personal' => true]);
        $this->as('u1');
        $this->assertSame(['k1', 'k3'], $this->ids());
    }

    public function test_a_partner_never_gets_personal(): void
    {
        $this->team(['all' => false, 'spaces' => ['fs1']], ['all' => false, 'spaces' => ['fs1'], 'personal' => true]);
        $this->assertSame(0, DB::table('manager_finance_access')->where('space_id', 'personal')->count());
        $this->as('p1');
        $this->assertSame(['k1'], $this->ids());
        $this->assertArrayNotHasKey('per', $this->getJson('/api/me')->json());
    }
}
