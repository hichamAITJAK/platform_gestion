<?php

namespace Tests\Feature;

use App\Mail\MorningReminders;
use App\Mail\WeeklyReviewNudge;
use App\Models\User;
use App\Services\DocumentStore;
use App\Services\Reminders;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

/** Step 6 — daily e-mails (docs/05, docs/09 test 20). "Today" is Thu 10 Dec 2026 in every test. */
class Step6EmailsTest extends TestCase
{
    use RefreshDatabase;

    private const TODAY = '2026-12-10';

    private User $owner;

    protected function setUp(): void
    {
        parent::setUp();
        $this->owner = User::factory()->create(['email' => 'karim@example.test']);
        config(['app.url' => 'https://ws.example.test']);
        $this->doc('ws/meta', ['v' => 3, 'biz' => [['id' => 'b1', 'name' => 'Faizat']]]);
    }

    private function doc(string $path, array $data): void
    {
        app(DocumentStore::class)->write($path, json_encode($data), 'put', $this->owner->id, null);
    }

    /** @return list<string> */
    private function lines(string $today = self::TODAY): array
    {
        return array_column(app(Reminders::class)->morning($today), 'text');
    }

    // ---------- acceptance test 20 ----------

    public function test_acceptance_20_renewal_pay_day_and_late_todo_are_in_the_morning_email(): void
    {
        Mail::fake();
        $this->doc('wsu/main', ['subs' => [['id' => 's1', 'name' => 'Shopify', 'price' => '390', 'cur' => 'MAD', 'per' => 'month', 'biz' => 'b1', 'next' => '2026-12-11', 'remind' => 3]]]);
        $this->doc('wsf/main', ['people' => [['id' => 'm1', 'name' => 'Mehdi Tazi', 'pay' => '3,000 DH', 'status' => 'active',
            'paySch' => ['ev' => 'month', 'from' => '2026-10-31'], 'paid' => ['2026-10-31' => true]]]]);
        $this->doc('wst/main', ['items' => [['id' => 't1', 'text' => 'Call the bank', 'due' => '2026-12-08'], ['id' => 't2', 'text' => 'Done one', 'due' => '2026-12-01', 'done' => true]]]);

        $this->artisan('workspace:morning', ['--date' => self::TODAY])->assertSuccessful();

        $expected = [
            'Pay Mehdi Tazi · every month · 3,000 DH · Mon 30 Nov — 10 days late',   // 31 Oct → 30 Nov (month capped)
            '1 late to-do: Call the bank',
            'Renew Shopify · 390 DH · every month · Faizat · Fri 11 Dec — 1 day left',
        ];
        Mail::assertSent(MorningReminders::class, function (MorningReminders $m) use ($expected) {
            $html = $m->render();

            return $m->hasTo('karim@example.test')
                && $m->envelope()->subject === 'Today in your workspace — 3 things'
                && array_column($m->items, 'text') === $expected
                && array_column($m->items, 'href') === ['#staff/m1', '#todos', '#subs']
                && str_contains($html, 'href="https://ws.example.test/#subs"')
                && str_contains($html, 'href="https://ws.example.test/#staff/m1"')
                && str_contains($html, 'Open your workspace')
                && str_contains($html, '#0A66E8');
        });
        $this->assertDatabaseHas('notification_log', ['user_id' => $this->owner->id, 'kind' => 'morning', 'for_date' => self::TODAY, 'item_count' => 3]);
    }

    public function test_the_morning_email_is_sent_only_once_a_day(): void
    {
        Mail::fake();
        $this->doc('wst/main', ['items' => [['id' => 't1', 'text' => 'Late', 'due' => '2026-12-01']]]);
        $this->artisan('workspace:morning', ['--date' => self::TODAY])->assertSuccessful();
        $this->artisan('workspace:morning', ['--date' => self::TODAY])->expectsOutput('Already sent today: nothing to do.')->assertSuccessful();
        Mail::assertSentCount(1);
        $this->artisan('workspace:morning', ['--date' => '2026-12-11'])->assertSuccessful();   // a new day, a new e-mail
        Mail::assertSentCount(2);
    }

    public function test_nothing_due_means_no_email(): void
    {
        Mail::fake();
        $this->artisan('workspace:morning', ['--date' => self::TODAY])->expectsOutput('Nothing due: no e-mail.')->assertSuccessful();
        Mail::assertNothingSent();
        $this->assertDatabaseCount('notification_log', 0);
    }

    public function test_dry_run_sends_nothing(): void
    {
        Mail::fake();
        $this->doc('wst/main', ['items' => [['id' => 't1', 'text' => 'Late', 'due' => '2026-12-01']]]);
        $this->artisan('workspace:morning', ['--date' => self::TODAY, '--dry-run' => true])->expectsOutput('  - 1 late to-do: Late')->assertSuccessful();
        Mail::assertNothingSent();
        $this->assertDatabaseCount('notification_log', 0);
    }

    public function test_a_failed_send_can_be_tried_again(): void
    {
        $this->doc('wst/main', ['items' => [['id' => 't1', 'text' => 'Late', 'due' => '2026-12-01']]]);
        config(['mail.default' => 'smtp', 'mail.mailers.smtp.host' => '127.0.0.1', 'mail.mailers.smtp.port' => 1, 'mail.mailers.smtp.timeout' => 2]);
        $this->artisan('workspace:morning', ['--date' => self::TODAY])->assertFailed();
        $this->assertDatabaseCount('notification_log', 0);   // not marked as sent
    }

    public function test_no_owner_means_no_email(): void
    {
        Mail::fake();
        $this->owner->update(['active' => false]);
        $this->doc('wst/main', ['items' => [['id' => 't1', 'text' => 'Late', 'due' => '2026-12-01']]]);
        $this->artisan('workspace:morning', ['--date' => self::TODAY])->assertFailed();
        Mail::assertNothingSent();
    }

    // ---------- each kind, same rules as the app ----------

    public function test_pay_days_follow_the_schedule_and_the_reminder_window(): void
    {
        $this->doc('wsf/main', ['people' => [
            ['id' => 'a', 'name' => 'Week', 'paySch' => ['ev' => 'week', 'from' => '2026-12-05'], 'paid' => ['2026-12-05' => true]],   // next 12 Dec: 2 days, window 2
            ['id' => 'b', 'name' => 'Ten', 'paySch' => ['ev' => '10', 'from' => '2026-12-14']],                                           // 4 days, window 3: no
            ['id' => 'c', 'name' => 'Custom', 'paySch' => ['ev' => 'n', 'n' => 30, 'from' => '2026-12-20']],                              // 10 days, window 10
            ['id' => 'd', 'name' => 'Gone', 'status' => 'left', 'paySch' => ['ev' => 'month', 'from' => '2026-12-01']],                   // left: no
            ['id' => 'e', 'name' => 'Month', 'pay' => '500', 'paySch' => ['ev' => 'month', 'from' => '2026-12-20']],                      // 10 days, window 10
            ['id' => 'f', 'name' => 'Fifteen', 'paySch' => ['ev' => '15', 'from' => '2026-12-16']],                                       // 6 days, window 5: no
            ['id' => 'g', 'name' => 'No schedule'],
        ]]);
        $this->assertSame([
            'Pay Week · every week · Sat 12 Dec — 2 days left',
            'Pay Custom · every 30 days · Sun 20 Dec — 10 days left',
            'Pay Month · every month · 500 · Sun 20 Dec — 10 days left',
        ], $this->lines());
        $this->assertSame('2027-02-28', Reminders::payNth((object) ['ev' => 'month', 'from' => '2027-01-31'], 1));
        $this->assertSame('2028-02-29', Reminders::payNth((object) ['ev' => 'month', 'from' => '2028-01-31'], 1));
    }

    public function test_subscriptions_use_their_own_reminder_days(): void
    {
        $this->doc('wsu/main', ['subs' => [
            ['id' => '1', 'name' => 'Default3', 'next' => '2026-12-13'],                                // 3 days, default 3
            ['id' => '2', 'name' => 'Default4', 'next' => '2026-12-14'],                                // no
            ['id' => '3', 'name' => 'Zero', 'next' => '2026-12-10', 'remind' => 0],                     // today
            ['id' => '4', 'name' => 'ZeroTomorrow', 'next' => '2026-12-11', 'remind' => 0],             // no
            ['id' => '5', 'name' => 'Week', 'next' => '2026-12-17', 'remind' => 7, 'price' => '20', 'cur' => 'USD', 'per' => 'year'],
            ['id' => '6', 'name' => 'Off', 'next' => '2026-12-10', 'on' => false],                      // no
            ['id' => '7', 'name' => 'Bad', 'next' => '2026-12-12', 'remind' => 'abc'],                  // NaN → 3
            ['id' => '8', 'name' => 'Late', 'next' => '2026-12-01', 'per' => 'days', 'n' => 45, 'price' => '99'],
            ['id' => '9', 'name' => 'Nodate'],
        ]]);
        $this->assertSame([
            'Renew Late · 99 DH · every 45 days · Tue 1 Dec — 9 days late',
            'Renew Zero · every month · Thu 10 Dec — Today',
            'Renew Bad · every month · Sat 12 Dec — 2 days left',
            'Renew Default3 · every month · Sun 13 Dec — 3 days left',
            'Renew Week · $20 · every year · Thu 17 Dec — 7 days left',
        ], $this->lines());
    }

    public function test_tool_renewals_within_7_days(): void
    {
        $this->doc('wsy/main', ['items' => [
            ['id' => 'k', 'kind' => 'tool', 'title' => 'Klaviyo', 'price' => '200', 'renew' => '2026-12-17'],
            ['id' => 'c', 'kind' => 'tool', 'title' => 'Canva', 'price' => '12', 'cur' => 'EUR', 'per' => 'year', 'renew' => '2026-12-18'],   // 8 days: no
            ['id' => 'f', 'kind' => 'tool', 'title' => 'Figma', 'price' => '15', 'cur' => 'USD', 'per' => 'once', 'renew' => '2026-12-09'],
            ['id' => 'x', 'kind' => 'file', 'title' => 'Not a tool', 'renew' => '2026-12-10'],
        ]]);
        $this->assertSame(['Figma renews · $15 one time · Wed 9 Dec — 1 day late', 'Klaviyo renews · 200 DH a month · Thu 17 Dec — 7 days left'], $this->lines());
        $this->assertSame(['#library/f', '#library/k'], array_column(app(Reminders::class)->morning(self::TODAY), 'href'));
    }

    public function test_vision_board_dates(): void
    {
        $this->doc('wsv/main', ['boards' => [
            ['id' => 'v1', 'title' => 'Open a Dubai store', 'due' => '2026-12-09'],
            ['id' => 'v2', 'title' => 'In 3 days', 'due' => '2026-12-13', 'biz' => 'b1'],
            ['id' => 'v3', 'title' => 'In 4 days', 'due' => '2026-12-14'],
            ['id' => 'v4', 'title' => 'Done', 'due' => '2026-12-10', 'stage' => 'done'],
            ['id' => 'v5', 'title' => 'Deleted business', 'due' => '2026-12-10', 'biz' => 'gone'],
        ]]);
        $items = app(Reminders::class)->morning(self::TODAY);
        $this->assertSame(['Target date: Open a Dubai store · Wed 9 Dec — 1 day late', 'Target date: In 3 days · Sun 13 Dec — 3 days left'], array_column($items, 'text'));
        $this->assertSame(['#vision/v1', '#b/b1/vision/v2'], array_column($items, 'href'));
    }

    public function test_staff_test_periods(): void
    {
        $this->doc('wsf/main', ['people' => [
            ['id' => 's1', 'name' => 'Sara', 'status' => 'test', 'testEnd' => '2026-12-15'],
            ['id' => 's2', 'name' => 'Amine', 'status' => 'test', 'testEnd' => '2026-12-11'],
            ['id' => 's3', 'name' => 'Yasmine', 'status' => 'test', 'testEnd' => '2026-12-09'],
            ['id' => 's4', 'name' => 'Far', 'status' => 'test', 'testEnd' => '2026-12-18'],
            ['id' => 's5', 'name' => 'Hired', 'status' => 'active', 'testEnd' => '2026-12-11'],
        ]]);
        $this->assertSame(['Decide for Yasmine (test ended yesterday)', 'Decide for Amine (test ends tomorrow)', 'Decide for Sara (test ends in 5 days)'], $this->lines());
    }

    public function test_late_todos_make_one_line(): void
    {
        $this->doc('wst/main', ['items' => [
            ['id' => '1', 'text' => 'c', 'due' => '2026-12-05'],
            ['id' => '2', 'text' => 'a', 'due' => '2026-12-01'],
            ['id' => '3', 'text' => 'b', 'due' => '2026-12-03'],
            ['id' => '4', 'text' => 'd', 'due' => '2026-12-09'],
            ['id' => '5', 'text' => 'e', 'due' => '2026-12-08'],
            ['id' => '6', 'text' => 'today', 'due' => '2026-12-10'],
            ['id' => '7', 'text' => 'done', 'due' => '2026-12-01', 'done' => true],
            ['id' => '8', 'text' => 'no date'],
        ]]);
        $items = app(Reminders::class)->morning(self::TODAY);
        $this->assertSame([['kind' => 'todos', 'n' => -9, 'href' => '#todos', 'text' => '5 late to-dos: a, b, c and 2 more']], $items);
    }

    public function test_late_items_come_first(): void
    {
        $this->doc('wst/main', ['items' => [['id' => '1', 'text' => 'x', 'due' => '2026-12-09']]]);
        $this->doc('wsu/main', ['subs' => [['id' => 's', 'name' => 'S', 'next' => '2026-12-12'], ['id' => 't', 'name' => 'T', 'next' => '2026-12-05']]]);
        $this->assertSame([-5, -1, 2], array_column(app(Reminders::class)->morning(self::TODAY), 'n'));
    }

    // ---------- weekly review nudge ----------

    public function test_weekly_nudge_when_this_week_has_no_notes(): void
    {
        Mail::fake();
        $this->doc('wsw/main', ['weeks' => ['2026-11-30' => ['good' => 'last week']]]);
        $this->artisan('workspace:weekly', ['--date' => '2026-12-13'])->assertSuccessful();   // Sunday → Monday 7 Dec
        Mail::assertSent(WeeklyReviewNudge::class, fn ($m) => $m->hasTo('karim@example.test')
            && $m->envelope()->subject === 'Your weekly review is waiting'
            && str_contains($m->render(), 'href="https://ws.example.test/#review"'));
        $this->artisan('workspace:weekly', ['--date' => '2026-12-13'])->assertSuccessful();
        Mail::assertSentCount(1);   // once
    }

    public function test_no_weekly_nudge_when_notes_are_written(): void
    {
        Mail::fake();
        $this->doc('wsw/main', ['weeks' => ['2026-12-07' => ['at' => 1765000000000, 'fix' => 'Sleep earlier']]]);
        $this->artisan('workspace:weekly', ['--date' => '2026-12-13'])->assertSuccessful();
        Mail::assertNothingSent();
        $this->doc('wsw/main', ['weeks' => ['2026-12-07' => ['at' => 1765000000000, 'good' => '  ']]]);   // only spaces: still empty
        $this->assertSame('2026-12-07', app(Reminders::class)->reviewMissing('2026-12-13'));
    }

    // ---------- housekeeping and the schedule ----------

    public function test_housekeeping_deletes_old_versions_and_old_links(): void
    {
        DB::table('document_audit')->delete();
        DB::table('document_audit')->insert([
            ['path' => 'ws/meta', 'version' => 1, 'action' => 'put', 'created_at' => now()->subDays(31)],
            ['path' => 'ws/meta', 'version' => 2, 'action' => 'put', 'created_at' => now()->subDays(29)],
        ]);
        DB::table('password_reset_tokens')->insert([
            ['email' => 'old@example.test', 'token' => 'x', 'created_at' => now()->subDays(8)],
            ['email' => 'invite@example.test', 'token' => 'y', 'created_at' => now()->subDays(2)],   // an invite still waiting
        ]);
        $this->artisan('workspace:housekeeping')->assertSuccessful();
        $this->assertSame([2], DB::table('document_audit')->pluck('version')->all());
        $this->assertSame(['invite@example.test'], DB::table('password_reset_tokens')->pluck('email')->all());
        $this->assertDatabaseHas('documents', ['path' => 'ws/meta']);   // documents are never touched
    }

    public function test_the_schedule_runs_at_karims_times(): void
    {
        $events = collect(app(Schedule::class)->events())->mapWithKeys(fn ($e) => [trim(strstr($e->command, 'workspace:')) => [$e->expression, $e->timezone]]);
        $this->assertSame([
            'workspace:morning' => ['0 8 * * *', 'Africa/Casablanca'],
            'workspace:weekly' => ['0 18 * * 0', 'Africa/Casablanca'],
            'workspace:housekeeping' => ['0 3 * * *', 'Africa/Casablanca'],
        ], $events->all());
    }

    public function test_today_is_the_local_date_in_casablanca(): void
    {
        $this->travelTo(new \DateTimeImmutable('2026-12-10 23:30:00', new \DateTimeZone('UTC')));   // 00:30 on the 11th in Casablanca (UTC+1)
        $this->assertSame('2026-12-11', Reminders::today());
    }
}
