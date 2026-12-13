<?php

namespace Tests\Feature;

use App\Mail\ManagerInvite;
use App\Models\User;
use App\Services\DocumentStore;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

/** Step 4 — managers (docs/04 "Managers", docs/09 tests 10–15, mgr_view/mgr_merge in the mock). */
class Step4ManagersTest extends TestCase
{
    use RefreshDatabase;

    private User $owner;

    private const VAULT = '{"v":1,"salt":"c2FsdA==","iter":310000,"iv":"aXY=","ct":"VAULT-CIPHERTEXT","created":1,"updated":2}';

    private function members(array $omarFin = ['all' => false, 'spaces' => ['fs1']], bool $withOmar = true): array
    {
        $m = [];
        if ($withOmar) {
            $m[] = ['id' => 'u1', 'name' => 'Omar', 'email' => 'Omar@Example.test', 'title' => 'Manager', 'c' => 'teal', 'added' => 0] + ($omarFin === [] ? [] : ['fin' => $omarFin]);
        }
        $m[] = ['id' => 'u2', 'name' => 'Sara', 'email' => 'sara@example.test', 'fin' => ['all' => true]];
        $m[] = ['id' => 'u3', 'name' => 'Nofin', 'email' => 'nofin@example.test'];

        return $m;
    }

    private function meta(array $members): array
    {
        return [
            'v' => 3, 'created' => 1,
            'cats' => [['id' => 'c1', 'name' => 'E-commerce'], ['id' => 'c2', 'name' => 'Food'], ['id' => 'c3', 'name' => 'Unused']],
            'biz' => [
                ['id' => 'b1', 'name' => 'Faizat', 'color' => 'violet', 'cat' => 'c1', 'fin' => 'fs1', 'sp' => new \stdClass, 'secret' => 'x'],
                ['id' => 'b2', 'name' => 'Snack', 'color' => 'orange', 'cat' => 'c2', 'fin' => 'fs2'],
                ['id' => 'b3', 'name' => 'No finances', 'cat' => 'c3'],
            ],
            'projects' => [['id' => 'p1', 'name' => 'Secret project', 'biz' => 'b1', 'pages' => []]],
            'trash' => [['type' => 'page', 'at' => 0]],
            'team' => ['members' => $members],
            'portals' => [['id' => 'x', 'token' => str_repeat('A', 24), 'kind' => 'project', 'ref' => 'p1', 'on' => true]],
            'pins' => [],
        ];
    }

    private const MAIN = [
        'rate' => 10.5, 'years' => [2026],
        'spaces' => [
            ['id' => 'fs1', 'name' => 'Faizat', 'color' => 'violet', 'projects' => [['id' => 'fp1', 'name' => 'Eclat']]],
            ['id' => 'fs2', 'name' => 'Snack', 'color' => 'orange', 'projects' => []],
        ],
        'debts' => [['id' => 'd1', 'l' => 'Loan', 'a' => 20000, 's' => 'fs1', 'pays' => []]],
        'cats' => [['id' => 'oc', 'name' => 'old']],
    ];

    private const Y2026 = ['entries' => [
        ['id' => 'e1', 'k' => 'in', 'a' => 1200, 'c' => 'MAD', 'd' => '2026-12-01', 's' => 'fs1', 'p' => 'fp1', 'l' => 'Sales', 't' => 1],
        ['id' => 'e2', 'k' => 'out', 'a' => 300, 'c' => 'MAD', 'd' => '2026-12-02', 's' => 'fs2', 'l' => 'Rent', 't' => 2],
        ['id' => 'e3', 'k' => 'out', 'a' => 50, 'c' => 'MAD', 'd' => '2026-12-03', 's' => 'personal', 'l' => 'Groceries', 't' => 3],
    ]];

    protected function setUp(): void
    {
        parent::setUp();
        Mail::fake();
        Storage::fake('assets');
        $this->owner = User::factory()->create(['name' => 'Karim', 'email' => 'karim@example.test']);
        $this->actingAs($this->owner);
        foreach (['wsg/main' => self::MAIN, 'wsg/y2026' => self::Y2026, 'wst/main' => ['items' => [['id' => 't1', 'text' => 'Secret to-do']]]] as $p => $d) {
            $this->putJson('/api/docs/'.$p, ['data' => $d])->assertOk();
        }
        $this->putJson('/api/docs/wsl/main', ['data' => json_decode(self::VAULT)])->assertOk();
        $this->putJson('/api/docs/ws/meta', ['data' => $this->meta($this->members())])->assertOk();
        auth()->logout();
    }

    private function omar(): User
    {
        return User::where('member_id', 'u1')->firstOrFail();
    }

    private function asOmar(): static
    {
        $o = $this->omar();
        $o->forceFill(['password' => 'omar-password-123'])->save();

        return $this->actingAs($o->fresh());
    }

    private function doc(string $path): mixed
    {
        return json_decode(app(DocumentStore::class)->get($path)['data'], true);
    }

    // ---------- Team page → accounts (test 10) ----------

    public function test_saving_the_team_page_makes_manager_accounts_and_invites_them(): void
    {
        $users = User::where('role', 'manager')->orderBy('member_id')->get(['email', 'member_id', 'name', 'active', 'password']);
        $this->assertSame([['omar@example.test', 'u1', 'Omar'], ['sara@example.test', 'u2', 'Sara'], ['nofin@example.test', 'u3', 'Nofin']],
            $users->map(fn ($u) => [$u->email, $u->member_id, $u->name])->all());
        $this->assertTrue($users->every(fn ($u) => $u->active && $u->password === null));

        // Invites only to members with Finances access (Nofin cannot sign in, so no e-mail).
        Mail::assertSent(ManagerInvite::class, 2);
        Mail::assertSent(ManagerInvite::class, fn ($m) => $m->hasTo('omar@example.test') && str_contains($m->url, '/invite/') && str_contains($m->url, 'email=omar%40example.test'));
        Mail::assertNotSent(ManagerInvite::class, fn ($m) => $m->hasTo('nofin@example.test'));
        $this->assertSame([[1, 'u2', ''], [0, 'u1', 'fs1']], DB::table('manager_finance_access')->join('users', 'users.id', '=', 'user_id')
            ->orderBy('all_spaces', 'desc')->get()->map(fn ($r) => [(int) $r->all_spaces, $r->member_id, $r->space_id])->all());

        // Saving again does not invite again.
        $this->actingAs($this->owner)->putJson('/api/docs/ws/meta', ['data' => $this->meta($this->members())])->assertOk();
        Mail::assertSent(ManagerInvite::class, 2);
    }

    public function test_karims_own_email_on_the_team_page_never_becomes_a_manager(): void
    {
        $members = $this->members();
        $members[] = ['id' => 'u9', 'name' => 'Me', 'email' => 'KARIM@example.test', 'fin' => ['all' => true]];
        $members[] = ['id' => 'u8', 'name' => 'Bad', 'email' => 'not-an-email', 'fin' => ['all' => true]];
        $this->actingAs($this->owner)->putJson('/api/docs/ws/meta', ['data' => $this->meta($members)])->assertOk();
        $this->assertSame('owner', $this->owner->fresh()->role);
        $this->assertSame(3, User::where('role', 'manager')->count());
    }

    public function test_invite_link_sets_the_password_then_the_manager_signs_in(): void
    {
        $url = null;
        Mail::assertSent(ManagerInvite::class, function ($m) use (&$url) {
            return $m->hasTo('omar@example.test') && ($url = $m->url);
        });
        $path = parse_url($url, PHP_URL_PATH);
        $token = basename($path);
        $this->get($path.'?email=omar%40example.test')->assertOk()->assertSee('Set your password')->assertSee('omar@example.test');

        $this->post('/invite', ['token' => $token, 'email' => 'omar@example.test', 'password' => 'short', 'password_confirmation' => 'short'])
            ->assertSessionHasErrors('password');
        $this->post('/invite', ['token' => $token, 'email' => 'omar@example.test', 'password' => 'a-good-password-1', 'password_confirmation' => 'a-good-password-1'])
            ->assertRedirect('/login');
        $this->assertNotNull($this->omar()->password);

        // One use only.
        $this->post('/invite', ['token' => $token, 'email' => 'omar@example.test', 'password' => 'another-password-2', 'password_confirmation' => 'another-password-2'])
            ->assertSessionHasErrors('token');

        $this->post('/login', ['email' => 'omar@example.test', 'password' => 'a-good-password-1'])->assertRedirect('/');
        $this->assertAuthenticatedAs($this->omar());
        $page = $this->get('/')->assertOk()->getContent();
        $this->assertStringContainsString('<meta name="ws-user" content="{&quot;id&quot;:&quot;u1&quot;,&quot;mid&quot;:&quot;u1&quot;,&quot;name&quot;:&quot;Omar&quot;,&quot;role&quot;:&quot;manager&quot;}">', $page);
    }

    public function test_invite_link_does_not_work_for_another_account_or_after_7_days(): void
    {
        $token = Password::broker('invites')->createToken($this->omar());
        $this->post('/invite', ['token' => $token, 'email' => 'sara@example.test', 'password' => 'a-good-password-1', 'password_confirmation' => 'a-good-password-1'])
            ->assertSessionHasErrors('token');
        $this->travel(8)->days();
        $this->post('/invite', ['token' => $token, 'email' => 'omar@example.test', 'password' => 'a-good-password-1', 'password_confirmation' => 'a-good-password-1'])
            ->assertSessionHasErrors('token');
        $this->assertNull($this->omar()->password);
    }

    public function test_no_finances_access_means_no_sign_in(): void
    {
        $u = User::where('member_id', 'u3')->first();
        $u->forceFill(['password' => 'nofin-password-1'])->save();
        $this->post('/login', ['email' => 'nofin@example.test', 'password' => 'nofin-password-1'])->assertSessionHasErrors();
        $this->assertGuest();
    }

    // ---------- What a manager reads (tests 11, 13) ----------

    public function test_manager_reads_only_their_business(): void
    {
        $this->asOmar();
        $meta = $this->getJson('/api/docs/ws/meta')->assertOk()->json('data');
        $this->assertSame([
            'v' => 3,
            'cats' => [['id' => 'c1', 'name' => 'E-commerce']],
            'biz' => [['id' => 'b1', 'name' => 'Faizat', 'color' => 'violet', 'cat' => 'c1', 'fin' => 'fs1']],
            'projects' => [], 'trash' => [], 'team' => ['members' => []],
        ], $meta);

        $this->assertSame([
            'rate' => 10.5, 'years' => [2026], 'spaces' => [self::MAIN['spaces'][0]], 'debts' => [], 'cats' => [],
            // v128: the team members who share his businesses (Sara has all of them), built on each read
            'people' => [['id' => 'u1', 'name' => 'Omar', 'role' => 'manager', 'spaces' => ['fs1']], ['id' => 'u2', 'name' => 'Sara', 'role' => 'manager', 'spaces' => ['fs1']]],
        ], $this->getJson('/api/docs/wsg/main')->json('data'));
        $this->assertSame(['entries' => [self::Y2026['entries'][0]]], $this->getJson('/api/docs/wsg/y2026')->json('data'));

        foreach (['wst/main', 'wsl/main', 'wsp/pg1', 'wsg/other'] as $p) {
            $this->getJson('/api/docs/'.$p)->assertOk()->assertJsonPath('data', null);
        }
        $this->getJson('/api/docs?collection=wst')->assertExactJson(['docs' => []]);
        $this->getJson('/api/docs?collection=wsl')->assertExactJson(['docs' => []]);
        $list = $this->getJson('/api/docs?collection=wsg')->json('docs');
        $this->assertSame(['main', 'y2026'], array_column($list, 'id'));
        $this->assertSame(['e1'], array_column($list[1]['data']['entries'], 'id'));

        $poll = $this->postJson('/api/docs/poll', ['paths' => ['ws/meta' => 0, 'wsg/y2026' => 0, 'wsl/main' => 0, 'wst/main' => 0]])->json('changed');
        $byPath = array_column($poll, 'data', 'path');
        $this->assertSame(['e1'], array_column($byPath['wsg/y2026']['entries'], 'id'));
        $this->assertNull($byPath['wsl/main']);
        $this->assertNull($byPath['wst/main']);
        $this->assertSame([], $byPath['ws/meta']['projects']);
    }

    public function test_the_vault_and_secrets_never_reach_a_manager(): void
    {
        $this->asOmar();
        $bodies = '';
        foreach (['ws/meta', 'wsl/main', 'wst/main', 'wsg/main', 'wsg/y2026'] as $p) {
            $bodies .= $this->getJson('/api/docs/'.$p)->getContent();
        }
        foreach (['ws', 'wsl', 'wst', 'wsg'] as $c) {
            $bodies .= $this->getJson('/api/docs?collection='.$c)->getContent();
        }
        $bodies .= $this->postJson('/api/docs/poll', ['paths' => ['wsl/main' => 0, 'ws/meta' => 0, 'wsg/y2026' => 0]])->getContent();
        foreach (['VAULT-CIPHERTEXT', 'Secret project', 'Secret to-do', 'Snack', 'Groceries', 'Rent', 'Loan', 'sara@', 'AAAAAAAAAAAAAAAAAAAAAAAA', '"secret"'] as $s) {
            $this->assertStringNotContainsString($s, $bodies);
        }
    }

    public function test_all_businesses_still_means_no_personal_and_no_debt(): void
    {
        $sara = User::where('member_id', 'u2')->first();
        $this->actingAs($sara);
        $this->assertSame(['fs1', 'fs2'], array_column($this->getJson('/api/docs/wsg/main')->json('data.spaces'), 'id'));
        $this->assertSame([], $this->getJson('/api/docs/wsg/main')->json('data.debts'));
        $this->assertSame(['e1', 'e2'], array_column($this->getJson('/api/docs/wsg/y2026')->json('data.entries'), 'id'));
        $this->assertSame(['b1', 'b2'], array_column($this->getJson('/api/docs/ws/meta')->json('data.biz'), 'id'));
    }

    // ---------- What a manager writes (tests 12, 13, 14) ----------

    public function test_manager_adds_changes_and_deletes_entries_only_in_their_business(): void
    {
        $this->asOmar();
        $e1 = self::Y2026['entries'][0];
        $changed = ['a' => 1500] + $e1;
        $new = ['id' => 'e4', 'k' => 'out', 'a' => 80, 'c' => 'MAD', 'd' => '2026-12-05', 's' => 'fs1', 'l' => 'Ads', 't' => 4, 'by' => 'u2'];
        $forged = ['id' => 'e5', 'k' => 'in', 'a' => 999999, 's' => 'fs2', 'l' => 'Not mine'];
        $steal = ['id' => 'e2', 'k' => 'out', 'a' => 0, 's' => 'fs1', 'l' => 'Taken over'];   // e2 belongs to fs2
        $personal = ['id' => 'e6', 'k' => 'out', 'a' => 1, 's' => 'personal'];

        $res = $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [$changed, $new, $forged, $steal, $personal]]])->assertOk();
        $this->assertSame(['e1', 'e4'], array_column($res->json('data.entries'), 'id'), 'answer = merged doc, filtered');

        $stored = $this->doc('wsg/y2026')['entries'];
        $this->assertSame(['e1', 'e2', 'e3', 'e4'], array_column($stored, 'id'), 'same order as the app: changed in place, new last');
        $this->assertSame(self::Y2026['entries'][1], $stored[1], 'other business untouched');
        $this->assertSame(self::Y2026['entries'][2], $stored[2], 'Personal untouched');
        $this->assertSame(1500, $stored[0]['a']);
        $this->assertArrayNotHasKey('by', $stored[0], "changing Karim's entry adds no \"by\"");
        $this->assertSame('u1', $stored[3]['by'], 'a forged "by" is replaced');
        $this->assertSame(['merge'], DB::table('document_audit')->where('path', 'wsg/y2026')->orderByDesc('id')->limit(1)->pluck('action')->all());
        $this->assertSame($this->omar()->id, (int) DB::table('documents')->where('path', 'wsg/y2026')->value('updated_by'));

        // Delete e1; e4 sent back changed keeps its "by". The owner sees all of it.
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [['a' => 90] + $stored[3]]]])->assertOk();
        $this->actingAs($this->owner);
        $all = $this->getJson('/api/docs/wsg/y2026')->json('data.entries');
        $this->assertSame(['e2', 'e3', 'e4'], array_column($all, 'id'));
        $this->assertSame([90, 'u1'], [$all[2]['a'], $all[2]['by']]);
    }

    public function test_an_unchanged_save_writes_nothing_and_keeps_karims_entries_as_they_are(): void
    {
        $this->asOmar();
        $v = $this->getJson('/api/docs/wsg/y2026')->json('version');
        $res = $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => [self::Y2026['entries'][0] + ['by' => 'someone']]]])->assertOk();
        $this->assertSame($v, $res->json('version'));
        $this->assertArrayNotHasKey('by', $this->doc('wsg/y2026')['entries'][0]);
    }

    public function test_manager_changes_only_their_projects_in_finances_main(): void
    {
        $this->asOmar();
        $mine = self::MAIN['spaces'][0];
        $mine['name'] = 'Renamed';
        $mine['projects'][] = ['id' => 'fp2', 'name' => 'New line'];
        $theirs = self::MAIN['spaces'][1];
        $theirs['projects'] = [['id' => 'hack', 'name' => 'x']];
        $this->putJson('/api/docs/wsg/main', ['data' => [
            'rate' => 99, 'years' => [2026, 2027, 'x'], 'spaces' => [$mine, $theirs, ['id' => 'fs9', 'name' => 'New business']],
            'debts' => [], 'cats' => [],
        ]])->assertOk()->assertJsonPath('data.spaces.0.projects.1.id', 'fp2');

        $m = $this->doc('wsg/main');
        $this->assertSame(10.5, $m['rate']);
        $this->assertSame([2026, 2027], $m['years']);
        $this->assertSame('Faizat', $m['spaces'][0]['name']);
        $this->assertSame(['fp1', 'fp2'], array_column($m['spaces'][0]['projects'], 'id'));
        $this->assertSame([], $m['spaces'][1]['projects']);
        $this->assertCount(2, $m['spaces']);
        $this->assertSame(self::MAIN['debts'], $m['debts']);
        $this->assertSame(self::MAIN['cats'], $m['cats']);
    }

    public function test_a_new_year_is_added_to_finances_main(): void
    {
        $this->asOmar();
        $this->putJson('/api/docs/wsg/y2027', ['data' => ['entries' => [['id' => 'n1', 'k' => 'in', 'a' => 5, 's' => 'fs1', 'd' => '2027-01-02']]]])
            ->assertOk()->assertJsonPath('data.entries.0.by', 'u1');
        $this->assertSame([2026, 2027], $this->doc('wsg/main')['years']);
    }

    public function test_manager_cannot_write_anything_else(): void
    {
        $this->asOmar();
        $this->putJson('/api/docs/ws/meta', ['data' => ['v' => 3]])->assertStatus(403)->assertJson(['code' => 'forbidden']);
        $this->putJson('/api/docs/wsl/main', ['data' => ['ct' => 'x']])->assertStatus(403);
        $this->putJson('/api/docs/wst/main', ['data' => ['items' => []]])->assertStatus(403);
        $this->putJson('/api/docs/wsg/other', ['data' => ['entries' => []]])->assertStatus(403);
        $this->deleteJson('/api/docs/wsg/y2026')->assertStatus(403);
        $this->putJson('/api/docs/wsg/y2026', ['data' => [1, 2]])->assertStatus(400);
        $this->postJson('/api/assets', [])->assertStatus(403);
        $this->getJson('/api/assets')->assertStatus(403);
        $this->postJson('/api/team/sync')->assertStatus(403);
        $this->assertSame(self::VAULT, app(DocumentStore::class)->get('wsl/main')['data']);
        $this->assertSame(['t1'], array_column($this->doc('wst/main')['items'], 'id'));
    }

    public function test_manager_cannot_open_karims_files(): void
    {
        $this->actingAs($this->owner);
        $id = $this->post('/api/assets', ['file' => \Illuminate\Http\UploadedFile::fake()->createWithContent('a.png', 'PNGDATA'), 'type' => 'image/png'])->json('id');
        $this->get('/_blob/'.$id)->assertOk();
        $this->asOmar()->get('/_blob/'.$id)->assertNotFound();
    }

    // ---------- Karim changes access (test 15) ----------

    public function test_removing_the_business_hides_everything_at_the_next_request(): void
    {
        $this->asOmar()->getJson('/api/docs/wsg/y2026')->assertJsonCount(1, 'data.entries');

        $this->actingAs($this->owner)->putJson('/api/docs/ws/meta', ['data' => $this->meta($this->members(['all' => false, 'spaces' => []]))])->assertOk();
        $this->actingAs($this->omar()->fresh());
        $this->getJson('/api/docs/wsg/y2026')->assertJsonPath('data.entries', []);
        $this->getJson('/api/docs/ws/meta')->assertJsonPath('data.biz', []);
        $this->putJson('/api/docs/wsg/y2026', ['data' => ['entries' => []]])->assertStatus(403);
        $this->assertSame(3, count($this->doc('wsg/y2026')['entries']));

        // And with fin gone, Omar cannot sign in again.
        auth()->logout();
        $this->post('/login', ['email' => 'omar@example.test', 'password' => 'omar-password-123'])->assertSessionHasErrors();
    }

    public function test_removing_the_member_switches_the_account_off_and_signs_out(): void
    {
        $omar = $this->omar();
        $omar->forceFill(['password' => 'omar-password-123'])->save();
        $this->post('/login', ['email' => 'omar@example.test', 'password' => 'omar-password-123'])->assertRedirect('/');
        auth()->logout();
        DB::table('sessions')->insert(['id' => 'omar-session', 'user_id' => $omar->id, 'payload' => '', 'last_activity' => time()]);

        $this->actingAs($this->owner)->putJson('/api/docs/ws/meta', ['data' => $this->meta($this->members(withOmar: false))])->assertOk();
        $this->assertFalse($omar->fresh()->active);
        $this->assertSame(0, DB::table('sessions')->where('user_id', $omar->id)->count());

        $this->actingAs($omar->fresh());
        $this->getJson('/api/docs/wsg/y2026')->assertStatus(401);
        $this->assertGuest();
        $this->post('/login', ['email' => 'omar@example.test', 'password' => 'omar-password-123'])->assertSessionHasErrors();

        // Added back → the same account is on again (no second invite: it has a password).
        $this->actingAs($this->owner)->putJson('/api/docs/ws/meta', ['data' => $this->meta($this->members())])->assertOk();
        $this->assertTrue($omar->fresh()->active);
        $this->assertSame(1, User::where('member_id', 'u1')->count());
    }

    public function test_an_email_change_on_the_team_page_changes_the_login(): void
    {
        $members = $this->members();
        $members[0]['email'] = 'omar.new@example.test';
        $this->actingAs($this->owner)->putJson('/api/docs/ws/meta', ['data' => $this->meta($members)])->assertOk();
        $this->assertSame('omar.new@example.test', $this->omar()->email);
        $this->assertSame(3, User::where('role', 'manager')->count());
    }

    // ---------- Commands ----------

    public function test_team_sync_command_sends_invites_only_with_the_invite_flag(): void
    {
        Mail::fake();
        $this->artisan('workspace:team-sync')->expectsOutputToContain('No invite e-mails were sent.')->assertExitCode(0);
        Mail::assertNothingSent();
        $this->omar()->forceFill(['password' => 'omar-password-123'])->save();
        $this->artisan('workspace:team-sync', ['--invite' => true])->assertExitCode(0);
        Mail::assertSent(ManagerInvite::class, 1);                       // Sara: no password yet; Omar has one; Nofin no access
        Mail::assertSent(ManagerInvite::class, fn ($m) => $m->hasTo('sara@example.test'));
    }

    public function test_import_creates_the_accounts_but_invites_only_with_the_flag(): void
    {
        User::where('role', 'manager')->delete();
        DB::table('documents')->where('path', 'ws/meta')->delete();
        Mail::fake();
        $file = tempnam(sys_get_temp_dir(), 'bk');
        file_put_contents($file, json_encode(['app' => 'karim-workspace', 'v' => 3, 'meta' => $this->meta($this->members()), 'docs' => ['wsg/main' => self::MAIN]]));

        $this->artisan('workspace:import', ['file' => $file])->expectsOutputToContain('Team leaders')->assertExitCode(0);
        $this->assertSame(3, User::where('role', 'manager')->count());
        Mail::assertNothingSent();

        $this->artisan('workspace:import', ['file' => $file, '--invite' => true])->assertExitCode(0);
        Mail::assertSent(ManagerInvite::class, 2);
        unlink($file);
    }
}
