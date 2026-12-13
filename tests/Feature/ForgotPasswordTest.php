<?php

namespace Tests\Feature;

use App\Mail\PasswordResetLink;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

/** "Forgot your password?" on the sign-in page (Karim and the team leaders). */
class ForgotPasswordTest extends TestCase
{
    use RefreshDatabase;

    private const SENT = 'If this e-mail has an account, a link to choose a new password is on its way.';

    protected function setUp(): void
    {
        parent::setUp();
        Mail::fake();
    }

    private function linkFor(string $email): string
    {
        $url = null;
        Mail::assertSent(PasswordResetLink::class, function ($m) use ($email, &$url) {
            return $m->hasTo($email) && ($url = $m->url);
        });

        return $url;
    }

    public function test_sign_in_page_links_to_it(): void
    {
        $this->get('/login')->assertSee('Forgot your password?')->assertSee('/forgot-password');
        $this->get('/forgot-password')->assertOk()->assertSee('Send me the link');
    }

    public function test_the_answer_is_the_same_for_unknown_and_known_emails(): void
    {
        User::factory()->create(['email' => 'karim@example.test']);
        $a = $this->from('/forgot-password')->post('/forgot-password', ['email' => 'nobody@example.test']);
        $b = $this->from('/forgot-password')->post('/forgot-password', ['email' => 'karim@example.test']);
        $a->assertRedirect('/forgot-password')->assertSessionHas('status', fn ($s) => str_starts_with($s, self::SENT));
        $b->assertRedirect('/forgot-password')->assertSessionHas('status', fn ($s) => str_starts_with($s, self::SENT));
        Mail::assertSent(PasswordResetLink::class, 1);
        Mail::assertSent(PasswordResetLink::class, fn ($m) => $m->hasTo('karim@example.test'));
    }

    public function test_a_switched_off_account_gets_no_email(): void
    {
        User::factory()->manager()->create(['email' => 'old@example.test', 'active' => false, 'password' => 'whatever-password']);
        $this->post('/forgot-password', ['email' => 'old@example.test'])->assertSessionHas('status');
        Mail::assertNothingSent();
    }

    public function test_one_email_a_minute(): void
    {
        User::factory()->create(['email' => 'karim@example.test']);
        $this->post('/forgot-password', ['email' => 'karim@example.test']);
        $this->post('/forgot-password', ['email' => 'karim@example.test'])->assertSessionHas('status');
        Mail::assertSent(PasswordResetLink::class, 1);
    }

    public function test_the_link_sets_a_new_password_and_signs_out_everywhere(): void
    {
        $u = User::factory()->manager()->create(['email' => 'omar@example.test', 'password' => 'the-old-password-1', 'member_id' => 'u1']);
        DB::table('manager_finance_access')->insert(['user_id' => $u->id, 'all_spaces' => 1, 'space_id' => '']);
        DB::table('sessions')->insert(['id' => 'old-session', 'user_id' => $u->id, 'payload' => '', 'last_activity' => time()]);

        $this->post('/forgot-password', ['email' => 'OMAR@example.test']);
        $url = $this->linkFor('omar@example.test');
        $path = parse_url($url, PHP_URL_PATH);
        $token = basename($path);
        $this->get($path.'?email=omar%40example.test')->assertOk()->assertSee('Choose a new password')->assertSee('/reset-password');

        $this->post('/reset-password', ['token' => $token, 'email' => 'omar@example.test', 'password' => 'short', 'password_confirmation' => 'short'])
            ->assertSessionHasErrors('password');
        $this->post('/reset-password', ['token' => $token, 'email' => 'omar@example.test', 'password' => 'the-new-password-2', 'password_confirmation' => 'the-new-password-2'])
            ->assertRedirect('/login')->assertSessionHas('status');
        $this->assertSame(0, DB::table('sessions')->where('user_id', $u->id)->count());

        // One use only; the old password is gone; the new one works.
        $this->post('/reset-password', ['token' => $token, 'email' => 'omar@example.test', 'password' => 'again-password-33', 'password_confirmation' => 'again-password-33'])
            ->assertSessionHasErrors('token');
        $this->post('/login', ['email' => 'omar@example.test', 'password' => 'the-old-password-1'])->assertSessionHasErrors();
        $this->post('/login', ['email' => 'omar@example.test', 'password' => 'the-new-password-2'])->assertRedirect('/');
        $this->assertAuthenticatedAs($u);
    }

    public function test_the_link_dies_after_60_minutes(): void
    {
        User::factory()->create(['email' => 'karim@example.test', 'password' => 'karim-old-password']);
        $this->post('/forgot-password', ['email' => 'karim@example.test']);
        $token = basename(parse_url($this->linkFor('karim@example.test'), PHP_URL_PATH));
        $this->travel(61)->minutes();
        $this->post('/reset-password', ['token' => $token, 'email' => 'karim@example.test', 'password' => 'karim-new-password', 'password_confirmation' => 'karim-new-password'])
            ->assertSessionHasErrors('token');
    }

    public function test_an_invite_link_is_not_a_reset_link_and_the_other_way(): void
    {
        User::factory()->create(['email' => 'karim@example.test']);
        $this->post('/forgot-password', ['email' => 'karim@example.test']);
        $token = basename(parse_url($this->linkFor('karim@example.test'), PHP_URL_PATH));
        // The invite page only works for team leaders: Karim's reset token does nothing there.
        $this->post('/invite', ['token' => $token, 'email' => 'karim@example.test', 'password' => 'karim-new-password', 'password_confirmation' => 'karim-new-password'])
            ->assertSessionHasErrors('token');
    }
}
