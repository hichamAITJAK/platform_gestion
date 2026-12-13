<?php

namespace Tests\Feature;

use App\Models\User;
use App\Services\DocumentStore;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

/**
 * App v128: team users are Managers or Partners in Finances (docs/04 "Team users: Manager and Partner",
 * acceptance tests 15b, 15c), and Finances year documents are merged by entry id when two people save
 * at the same time (docs/04 "Several people writing").
 */
class V128RolesTest extends TestCase
{
    use RefreshDatabase;

    private User $owner;

    /** Faizat (fs1): manager Omar, partners Pia and Pam. Snack (fs2): partner Pat, and Olga (old data: only fin.view, no role). */
    private const MEMBERS = [
        ['id' => 'u1', 'name' => 'Omar', 'email' => 'omar@example.test', 'role' => 'manager', 'fin' => ['all' => false, 'spaces' => ['fs1']]],
        ['id' => 'p1', 'name' => 'Pia', 'email' => 'pia@example.test', 'role' => 'partner', 'fin' => ['all' => false, 'spaces' => ['fs1']]],
        ['id' => 'p2', 'name' => 'Pam', 'email' => 'pam@example.test', 'role' => 'partner', 'fin' => ['all' => false, 'spaces' => ['fs1']]],
        ['id' => 'p3', 'name' => 'Pat', 'email' => 'pat@example.test', 'role' => 'partner', 'fin' => ['all' => false, 'spaces' => ['fs2']]],
        ['id' => 'o9', 'name' => 'Olga', 'email' => 'olga@example.test', 'fin' => ['all' => false, 'view' => ['fs2']]],
    ];

    private const MAIN = ['rate' => 10, 'years' => [2026], 'spaces' => [
        ['id' => 'fs1', 'name' => 'Faizat', 'projects' => [['id' => 'fp1', 'name' => 'Eclat']]],
        ['id' => 'fs2', 'name' => 'Snack', 'projects' => []],
    ], 'debts' => [['id' => 'd1', 'l' => 'Loan', 'a' => 1]], 'cats' => []];

    private const K1 = ['id' => 'k1', 'k' => 'in', 'a' => 1000, 'c' => 'MAD', 'd' => '2026-12-01', 's' => 'fs1', 'l' => 'Karim sale', 't' => 1];

    private const K2 = ['id' => 'k2', 'k' => 'out', 'a' => 200, 'c' => 'MAD', 'd' => '2026-12-02', 's' => 'fs2', 'l' => 'Snack rent', 't' => 2];

    private const K3 = ['id' => 'k3', 'k' => 'out', 'a' => 30, 'c' => 'MAD', 'd' => '2026-12-03', 's' => 'personal', 'l' => 'Groceries', 't' => 3];

    protected function setUp(): void
    {
        parent::setUp();
        Mail::fake();
        $this->owner = User::factory()->create(['name' => 'Karim', 'email' => 'karim@example.test']);
        $this->actingAs($this->owner);
        $this->putJson('/api/docs/wsg/main', ['data' => self::MAIN])->assertOk();
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [self::K1, self::K2, self::K3]]])->assertOk();
        $this->putJson('/api/docs/ws/meta', ['data' => ['v' => 3, 'cats' => [], 'projects' => [], 'trash' => [],
            'biz' => [['id' => 'b1', 'name' => 'Faizat', 'fin' => 'fs1'], ['id' => 'b2', 'name' => 'Snack', 'fin' => 'fs2']],
            'team' => ['members' => self::MEMBERS]]])->assertOk();
        auth()->logout();
    }

    private function as(string $mid): static
    {
        return $this->actingAs(User::where('member_id', $mid)->firstOrFail());
    }

    /** The saved entries of 2026, by id. */
    private function saved(): array
    {
        return array_column(json_decode(app(DocumentStore::class)->get('wsg/y2026')['data'], true)['entries'], null, 'id');
    }

    /** What the signed-in user's page has of 2026 (entries list), and its version. */
    private function page(): array
    {
        $r = $this->getJson('/api/docs/wsg/y2026')->assertOk();

        return [$r->json('data.entries'), $r->json('version')];
    }

    private function save(array $entries, ?int $base = null)
    {
        return $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => array_values($entries)], 'base' => $base]);
    }

    // ---------- Roles ----------

    public function test_roles_are_saved_and_the_page_gets_them_without_ro(): void
    {
        $roles = User::whereNotNull('member_id')->orderBy('member_id')->pluck('role', 'member_id')->all();
        $this->assertSame(['o9' => 'partner', 'p1' => 'partner', 'p2' => 'partner', 'p3' => 'partner', 'u1' => 'manager'], $roles);
        $this->assertSame(['id' => 'p1', 'mid' => 'p1', 'name' => 'Pia', 'role' => 'partner'], User::where('member_id', 'p1')->first()->wsUser());
        $page = $this->as('p1')->get('/')->assertOk()->getContent();
        $this->assertStringContainsString('{&quot;id&quot;:&quot;p1&quot;,&quot;mid&quot;:&quot;p1&quot;,&quot;name&quot;:&quot;Pia&quot;,&quot;role&quot;:&quot;partner&quot;}', $page);

        // Karim changes a role on the Team page: the account follows at once.
        $this->actingAs($this->owner);
        $members = self::MEMBERS;
        $members[1]['role'] = 'manager';
        $meta = $this->getJson('/api/docs/ws/meta')->json('data');
        $meta['team']['members'] = $members;
        $this->putJson('/api/docs/ws/meta', ['data' => $meta])->assertOk();
        $this->assertSame('manager', User::where('member_id', 'p1')->first()->role);
    }

    public function test_a_partner_never_gets_all_finances(): void
    {
        $this->actingAs($this->owner);
        $members = self::MEMBERS;
        $members[1]['fin'] = ['all' => true, 'spaces' => ['fs1']];
        $meta = $this->getJson('/api/docs/ws/meta')->json('data');
        $meta['team']['members'] = $members;
        $this->putJson('/api/docs/ws/meta', ['data' => $meta])->assertOk();
        $this->as('p1')->getJson('/api/docs/wsg/main')->assertOk()->assertJsonPath('data.spaces.0.id', 'fs1')->assertJsonCount(1, 'data.spaces');
    }

    // ---------- "people" in a team user's wsg/main ----------

    public function test_people_list_for_a_manager_and_for_a_partner(): void
    {
        $this->assertSame([
            ['id' => 'u1', 'name' => 'Omar', 'role' => 'manager', 'spaces' => ['fs1']],
            ['id' => 'p1', 'name' => 'Pia', 'role' => 'partner', 'spaces' => ['fs1']],
            ['id' => 'p2', 'name' => 'Pam', 'role' => 'partner', 'spaces' => ['fs1']],
        ], $this->as('u1')->getJson('/api/docs/wsg/main')->json('data.people'));

        $this->assertSame([
            ['id' => 'p3', 'name' => 'Pat', 'role' => 'partner', 'spaces' => ['fs2']],
            ['id' => 'o9', 'name' => 'Olga', 'role' => 'partner', 'spaces' => ['fs2']],
        ], $this->as('p3')->getJson('/api/docs/wsg/main')->json('data.people'));

        // Built on each read, never stored; Karim's own document has none.
        $this->as('u1')->putJson('/api/docs/wsg/main', ['data' => $this->getJson('/api/docs/wsg/main')->json('data')])->assertOk()
            ->assertJsonCount(3, 'data.people');
        $this->assertStringNotContainsString('people', app(DocumentStore::class)->get('wsg/main')['data']);
        $this->actingAs($this->owner)->getJson('/api/docs/wsg/main')->assertJsonMissingPath('data.people');
    }

    // ---------- Manager ----------

    public function test_a_managers_new_entry_for_a_partner_is_by_the_manager_for_the_partner(): void
    {
        $this->as('u1');
        [$e, $v] = $this->page();
        $e[] = ['id' => 'm1', 'k' => 'in', 'a' => 50, 'd' => '2026-12-05', 's' => 'fs1', 'for' => 'p1', 'by' => 'p2'];   // forged "by"
        $this->save($e, $v)->assertOk()->assertJsonPath('data.entries.1.by', 'u1')->assertJsonPath('data.entries.1.for', 'p1');
        $this->assertSame(['u1', 'p1'], [$this->saved()['m1']['by'], $this->saved()['m1']['for']]);
    }

    public function test_a_forged_for_becomes_owner_on_new_entries_and_the_old_value_on_edits(): void
    {
        $this->as('u1');
        [$e, $v] = $this->page();
        $e[] = ['id' => 'm1', 'k' => 'in', 'a' => 1, 'd' => '2026-12-05', 's' => 'fs1', 'for' => 'p3'];   // Pat is a partner of Snack, not Faizat
        $e[] = ['id' => 'm2', 'k' => 'in', 'a' => 2, 'd' => '2026-12-05', 's' => 'fs1', 'for' => 'u1'];   // a manager is not a partner
        $e[] = ['id' => 'm3', 'k' => 'in', 'a' => 3, 'd' => '2026-12-05', 's' => 'fs1'];                  // no "for"
        $e[] = ['id' => 'm4', 'k' => 'in', 'a' => 4, 'd' => '2026-12-05', 's' => 'fs1', 'for' => 'p2'];
        $this->save($e, $v)->assertOk();
        $s = $this->saved();
        $this->assertSame(['owner', 'owner', 'owner', 'p2'], [$s['m1']['for'], $s['m2']['for'], $s['m3']['for'], $s['m4']['for']]);

        // Edits: an invalid "for" goes back to the old value, or is removed if there was none.
        [$e, $v] = $this->page();
        $e = array_column($e, null, 'id');
        $e['m4']['for'] = 'p3';
        $e['m4']['a'] = 40;
        $e['k1']['for'] = 'nobody';
        $e['k1']['a'] = 1001;
        $e['m1']['for'] = 'p1';                   // a valid change is kept
        $this->save($e, $v)->assertOk();
        $s = $this->saved();
        $this->assertSame([40, 'p2'], [$s['m4']['a'], $s['m4']['for']]);
        $this->assertSame(1001, $s['k1']['a']);
        $this->assertArrayNotHasKey('for', $s['k1']);
        $this->assertArrayNotHasKey('by', $s['k1'], "Karim's entry stays Karim's");
        $this->assertSame('p1', $s['m1']['for']);
    }

    public function test_a_manager_changes_and_deletes_any_entry_of_his_businesses_and_nothing_else(): void
    {
        // Pia (partner) adds one, then Omar (manager) changes it, deletes Karim's, and tries to touch Snack and Personal.
        $this->as('p1');
        [$e, $v] = $this->page();
        $e[] = ['id' => 'pe1', 'k' => 'in', 'a' => 5, 'd' => '2026-12-06', 's' => 'fs1'];
        $this->save($e, $v)->assertOk();

        $this->as('u1');
        [$e, $v] = $this->page();
        $e = array_column($e, null, 'id');
        $e['pe1']['a'] = 55;
        unset($e['k1']);
        $e['k2'] = ['a' => 1] + self::K2 + ['s' => 'fs2'];          // Snack: not his
        $e['k3'] = ['s' => 'fs1', 'a' => 9] + self::K3;              // a Personal entry pulled into Faizat
        $this->save($e, $v)->assertOk();
        $s = $this->saved();
        $this->assertSame([55, 'p1'], [$s['pe1']['a'], $s['pe1']['by']], 'changed, still added by Pia');
        $this->assertArrayNotHasKey('k1', $s);
        $this->assertSame(self::K2, $s['k2']);
        $this->assertSame(self::K3, $s['k3']);
    }

    // ---------- Partner ----------

    public function test_a_partners_new_entry_is_his_own_and_he_can_edit_and_delete_it(): void
    {
        $this->as('p1');
        [$e, $v] = $this->page();
        $e[] = ['id' => 'pe1', 'k' => 'in', 'a' => 5, 'd' => '2026-12-06', 's' => 'fs1', 'by' => 'u1', 'for' => 'owner'];
        $this->save($e, $v)->assertOk();
        $s = $this->saved()['pe1'];
        $this->assertSame('p1', $s['by']);
        $this->assertArrayNotHasKey('for', $s);

        [$e, $v] = $this->page();
        $e[1]['a'] = 6;
        $e[1]['for'] = 'p2';
        $this->save($e, $v)->assertOk();
        $this->assertSame([6, 'p1'], [$this->saved()['pe1']['a'], $this->saved()['pe1']['by']]);
        $this->assertArrayNotHasKey('for', $this->saved()['pe1']);

        [$e, $v] = $this->page();
        $this->save([$e[0]], $v)->assertOk();
        $this->assertArrayNotHasKey('pe1', $this->saved());
    }

    public function test_a_partner_cannot_change_or_delete_anyone_elses_entry(): void
    {
        $this->as('p2');                                              // Pam adds one
        [$e, $v] = $this->page();
        $e[] = ['id' => 'pam1', 'k' => 'out', 'a' => 7, 'd' => '2026-12-07', 's' => 'fs1'];
        $this->save($e, $v)->assertOk();
        $this->as('u1');                                              // Omar adds one for Pia
        [$e, $v] = $this->page();
        $e[] = ['id' => 'om1', 'k' => 'in', 'a' => 8, 'd' => '2026-12-07', 's' => 'fs1', 'for' => 'p1'];
        $this->save($e, $v)->assertOk();
        $before = $this->saved();

        // Pia forges: changes Karim's, changes Pam's (claiming it is hers), deletes Omar's entry made for her.
        $this->as('p1');
        [$e, $v] = $this->page();
        $e = array_column($e, null, 'id');
        $e['k1']['a'] = 1;
        $e['pam1'] = ['a' => 1, 'by' => 'p1'] + $e['pam1'];
        unset($e['om1']);
        $this->save($e, $v)->assertOk();
        $this->assertSame($before, $this->saved(), 'nothing changed');

        // …also without a base, and with a base from before those entries existed.
        $this->save([self::K1], null)->assertOk();
        $this->save([], 1)->assertOk();
        $this->assertSame($before, $this->saved());
    }

    public function test_an_old_member_with_only_fin_view_and_no_role_acts_as_a_partner(): void
    {
        $this->as('o9');
        $this->get('/')->assertOk()->assertSee('&quot;role&quot;:&quot;partner&quot;', false);
        [$e, $v] = $this->page();
        $this->assertSame(['k2'], array_column($e, 'id'), 'reads Snack');
        $e[0]['a'] = 1;                                                // Karim's: ignored
        $e[] = ['id' => 'ol1', 'k' => 'in', 'a' => 3, 'd' => '2026-12-08', 's' => 'fs2', 'for' => 'owner'];
        $this->save($e, $v)->assertOk();
        $s = $this->saved();
        $this->assertSame(200, $s['k2']['a']);
        $this->assertSame('o9', $s['ol1']['by']);
        $this->assertArrayNotHasKey('for', $s['ol1']);
    }

    // ---------- wsg/main and other documents ----------

    public function test_wsg_main_a_manager_changes_only_projects_of_his_businesses_a_partner_nothing(): void
    {
        $this->as('u1');
        $m = $this->getJson('/api/docs/wsg/main')->json('data');
        $m['spaces'][0]['projects'][] = ['id' => 'fp2', 'name' => 'New project'];
        $m['spaces'][0]['name'] = 'Renamed';
        $m['rate'] = 99;
        $m['years'][] = 2027;
        $this->putJson('/api/docs/wsg/main', ['data' => $m])->assertOk();
        $saved = json_decode(app(DocumentStore::class)->get('wsg/main')['data'], true);
        $this->assertSame(['Eclat', 'New project'], array_column($saved['spaces'][0]['projects'], 'name'));
        $this->assertSame(['Faizat', 10, [2026, 2027]], [$saved['spaces'][0]['name'], $saved['rate'], $saved['years']]);
        $this->assertSame(self::MAIN['debts'], $saved['debts']);

        $this->as('p1');
        $m = $this->getJson('/api/docs/wsg/main')->json('data');
        $m['spaces'][0]['projects'] = [];
        $m['years'][] = 2028;
        $this->putJson('/api/docs/wsg/main', ['data' => $m])->assertOk();
        $saved = json_decode(app(DocumentStore::class)->get('wsg/main')['data'], true);
        $this->assertCount(2, $saved['spaces'][0]['projects'], 'a partner changes no project');
        $this->assertSame([2026, 2027, 2028], $saved['years'], 'only years can grow');
    }

    public function test_team_users_change_no_other_document(): void
    {
        foreach (['u1', 'p1'] as $mid) {
            $this->as($mid);
            $this->putJson('/api/docs/wst/main', ['data' => ['items' => []]])->assertStatus(403);
            $this->deleteJson('/api/docs/wsg/y2026')->assertStatus(403);
            $this->putJson('/api/docs/ws/meta', ['data' => []])->assertStatus(403);
            $this->getJson('/api/docs/wsl/main')->assertOk()->assertJsonPath('data', null);
        }
    }

    // ---------- Several people writing the same year (3-way merge with "base") ----------

    public function test_karim_and_a_manager_saving_at_the_same_time_both_keep_their_entries(): void
    {
        $this->actingAs($this->owner);
        [$karim, $kv] = $this->page();

        // Omar adds an entry; Karim's page has not seen it yet.
        $this->as('u1');
        [$e, $v] = $this->page();
        $e[] = ['id' => 'm1', 'k' => 'in', 'a' => 50, 'd' => '2026-12-05', 's' => 'fs1', 'for' => 'owner'];
        $this->save($e, $v)->assertOk();

        // Karim saves from his old version: adds k4 and deletes k2. Omar's m1 stays.
        $this->actingAs($this->owner);
        $karim = array_values(array_filter($karim, fn ($x) => $x['id'] !== 'k2'));
        $karim[] = ['id' => 'k4', 'k' => 'in', 'a' => 4, 'd' => '2026-12-09', 's' => 'fs2'];
        $res = $this->save($karim, $kv)->assertOk();
        $this->assertSame(['k1', 'k3', 'm1', 'k4'], array_keys($this->saved()));
        $this->assertSame(['k1', 'k3', 'm1', 'k4'], array_column($res->json('data.entries'), 'id'), 'the page gets the merged document');
        $this->assertSame('u1', $this->saved()['m1']['by']);

        // Omar saves from his version (before k4): Karim's new k4 is not deleted, his own change goes in.
        $this->as('u1');
        $e[1]['a'] = 51;
        $this->save($e, $v + 1)->assertOk();
        $s = $this->saved();
        $this->assertSame(['k1', 'k3', 'm1', 'k4'], array_keys($s));
        $this->assertSame(51, $s['m1']['a']);
    }

    public function test_karims_save_from_the_current_version_is_stored_as_sent(): void
    {
        $this->actingAs($this->owner);
        [$e, $v] = $this->page();
        $this->save([self::K1], $v)->assertOk();
        $this->assertSame(['k1'], array_keys($this->saved()));
        // An unknown base (older than 30 days, or before this update): as sent too.
        $this->save([self::K1, self::K2], 999)->assertOk();
        $this->assertSame(['k1', 'k2'], array_keys($this->saved()));
    }
}
