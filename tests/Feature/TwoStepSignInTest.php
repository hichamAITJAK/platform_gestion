<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Fortify\RecoveryCode;
use PragmaRX\Google2FA\Google2FA;
use Tests\TestCase;

/** Two-step sign-in for the owner (Karim, 10 Dec 2026; docs/04 "2FA recommended"). */
class TwoStepSignInTest extends TestCase
{
    use RefreshDatabase;

    private const PW = 'a-long-test-password';

    private function owner(): User
    {
        return User::factory()->create(['name' => 'Karim', 'email' => 'owner@example.test', 'password' => self::PW]);
    }

    /** An owner with two-step sign-in already on (no code used, so tests can use a fresh one). */
    private function ownerWith2fa(): array
    {
        $secret = (new Google2FA)->generateSecretKey();
        $codes = collect(range(1, 8))->map(fn () => RecoveryCode::generate())->all();
        $user = $this->owner();
        $user->forceFill([
            'two_factor_secret' => encrypt($secret),
            'two_factor_recovery_codes' => encrypt(json_encode($codes)),
            'two_factor_confirmed_at' => now(),
        ])->save();

        return [$user, $secret, $codes];
    }

    private function confirmed(): array
    {
        return ['auth.password_confirmed_at' => time()];
    }

    public function test_security_page_asks_for_the_password_first(): void
    {
        $this->actingAs($this->owner())->get('/security')->assertRedirect('/user/confirm-password');
        $this->get('/user/confirm-password')->assertOk()->assertSee('Confirm your password');
        $this->withSession($this->confirmed())->get('/security')->assertOk()
            ->assertSee('Turn on two-step sign-in')->assertSee('#0A66E8', false);
    }

    public function test_guest_cannot_open_security(): void
    {
        $this->get('/security')->assertRedirect('/login');
    }

    public function test_turning_it_on_needs_a_good_first_code(): void
    {
        $user = $this->owner();
        $this->actingAs($user)->withSession($this->confirmed());

        $this->post('/user/two-factor-authentication')->assertRedirect();
        $user->refresh();
        $this->assertNotNull($user->two_factor_secret);
        $this->assertNull($user->two_factor_confirmed_at, 'not on until a first code is typed');
        $this->assertSame(32, strlen(decrypt($user->two_factor_secret)), '160-bit key');

        $page = $this->get('/security')->assertOk();
        $page->assertSee('<svg', false)->assertSee('Type the 6-digit code');

        $this->from('/security')->post('/user/confirmed-two-factor-authentication', ['code' => '000000'])
            ->assertRedirect('/security')->assertSessionHasErrorsIn('confirmTwoFactorAuthentication', 'code');
        $this->assertNull($user->fresh()->two_factor_confirmed_at);

        $code = (new Google2FA)->getCurrentOtp(decrypt($user->two_factor_secret));
        $this->from('/security')->post('/user/confirmed-two-factor-authentication', ['code' => $code])->assertRedirect('/security');
        $user->refresh();
        $this->assertNotNull($user->two_factor_confirmed_at);
        $this->assertCount(8, $user->recoveryCodes());

        $this->withSession(['status' => 'two-factor-authentication-confirmed'])->get('/security')
            ->assertSee('Your backup codes')->assertSee($user->recoveryCodes()[0]);
    }

    public function test_sign_in_asks_for_the_code_when_it_is_on(): void
    {
        [$user, $secret] = $this->ownerWith2fa();

        $this->post('/login', ['email' => 'owner@example.test', 'password' => self::PW])->assertRedirect('/two-factor-challenge');
        $this->assertGuest();
        $this->getJson('/api/docs/ws/meta')->assertStatus(401);           // password alone opens nothing
        $this->get('/two-factor-challenge')->assertOk()->assertSee('6-digit code');

        $this->post('/two-factor-challenge', ['code' => '123456'])->assertSessionHasErrors('code');
        $this->assertGuest();
        $this->assertNull($user->fresh()->last_login_at);

        $this->post('/two-factor-challenge', ['code' => (new Google2FA)->getCurrentOtp($secret)])->assertRedirect('/');
        $this->assertAuthenticatedAs($user);
        $this->assertNotNull($user->fresh()->last_login_at);
        $this->getJson('/api/docs/ws/meta')->assertOk();
    }

    public function test_a_backup_code_works_once(): void
    {
        [$user, , $codes] = $this->ownerWith2fa();

        $this->post('/login', ['email' => 'owner@example.test', 'password' => self::PW]);
        $this->post('/two-factor-challenge', ['recovery_code' => $codes[3]])->assertRedirect('/');
        $this->assertAuthenticatedAs($user);
        $this->assertNotContains($codes[3], $user->fresh()->recoveryCodes());

        $this->get('/logout');
        $this->post('/login', ['email' => 'owner@example.test', 'password' => self::PW]);
        $this->post('/two-factor-challenge', ['recovery_code' => $codes[3]])->assertSessionHasErrors('recovery_code');
        $this->assertGuest();
    }

    public function test_too_many_wrong_codes_are_blocked_with_a_message(): void
    {
        $this->ownerWith2fa();
        $this->post('/login', ['email' => 'owner@example.test', 'password' => self::PW]);
        for ($i = 0; $i < 5; $i++) {
            $this->post('/two-factor-challenge', ['code' => '000000']);
        }
        $this->post('/two-factor-challenge', ['code' => '000000'])->assertRedirect('/two-factor-challenge')
            ->assertSessionHasErrors(['code' => 'Too many tries. Wait a minute, then try again.']);
        $this->assertGuest();
    }

    public function test_unfinished_setup_does_not_lock_you_out(): void
    {
        $user = $this->owner();
        $user->forceFill(['two_factor_secret' => encrypt((new Google2FA)->generateSecretKey())])->save();   // scanned, never confirmed
        $this->post('/login', ['email' => 'owner@example.test', 'password' => self::PW])->assertRedirect('/');
        $this->assertAuthenticatedAs($user);
    }

    public function test_turning_it_off(): void
    {
        [$user] = $this->ownerWith2fa();
        $this->actingAs($user)->withSession($this->confirmed())->delete('/user/two-factor-authentication')->assertRedirect();
        $user->refresh();
        $this->assertNull($user->two_factor_secret);
        $this->assertNull($user->two_factor_confirmed_at);

        $this->get('/logout');
        $this->post('/login', ['email' => 'owner@example.test', 'password' => self::PW])->assertRedirect('/');
    }

    public function test_turning_it_off_needs_the_password_again(): void
    {
        [$user] = $this->ownerWith2fa();
        $this->actingAs($user)->delete('/user/two-factor-authentication')->assertRedirect('/user/confirm-password');
        $this->assertNotNull($user->fresh()->two_factor_secret);
    }

    public function test_secrets_are_encrypted_and_never_in_json(): void
    {
        [$user, $secret] = $this->ownerWith2fa();
        $this->assertStringNotContainsString($secret, (string) $user->getRawOriginal('two_factor_secret'));
        $this->assertArrayNotHasKey('two_factor_secret', $user->toArray());
        $this->assertArrayNotHasKey('two_factor_recovery_codes', $user->toArray());
        $this->actingAs($user)->getJson('/api/me')->assertExactJson(['id' => $user->id, 'name' => 'Karim', 'role' => 'owner']);
    }
}
