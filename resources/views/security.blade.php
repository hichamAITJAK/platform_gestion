@extends('auth.layout')
@section('title', 'Sign-in security')
@section('width', '440px')

@php
  /** @var \App\Models\User $user */
  $on = $user->two_factor_secret && $user->two_factor_confirmed_at;
  $pending = $user->two_factor_secret && ! $user->two_factor_confirmed_at;
  $status = session('status');
  $showCodes = $on && (in_array($status, ['two-factor-authentication-confirmed', 'recovery-codes-generated'], true) || request()->boolean('codes'));
@endphp

@section('content')
  <h1>Two-step sign-in</h1>
  <p class="sub">
    @if ($on)
      <span class="pill on">On</span>&nbsp; Signing in asks for your password and a 6-digit code from your phone.
    @else
      <span class="pill">Off</span>&nbsp; Signing in asks only for your password.
    @endif
  </p>

  @if ($status === 'two-factor-authentication-confirmed')
    <div class="okm" role="status">Two-step sign-in is on.</div>
  @elseif ($status === 'two-factor-authentication-disabled')
    <div class="okm" role="status">Two-step sign-in is off.</div>
  @elseif ($status === 'recovery-codes-generated')
    <div class="okm" role="status">New backup codes made. The old ones no longer work.</div>
  @endif

  @if (! $user->two_factor_secret)
    {{-- OFF --}}
    <p>You will need an authenticator app on your phone, for example Google Authenticator, Microsoft Authenticator or 2FAS.</p>
    <form method="POST" action="{{ url('/user/two-factor-authentication') }}">
      @csrf
      <button type="submit">Turn on two-step sign-in</button>
    </form>

  @elseif ($pending)
    {{-- SET UP: scan, then type the first code --}}
    <h2>1. Scan this with your authenticator app</h2>
    <div class="qr">{!! $user->twoFactorQrCodeSvg() !!}</div>
    <p class="muted">Can't scan? Type this key in the app instead:</p>
    <div class="key">{{ trim(chunk_split(decrypt($user->two_factor_secret), 4, ' ')) }}</div>

    <h2>2. Type the 6-digit code the app shows</h2>
    @if ($errors->confirmTwoFactorAuthentication->any())
      <div class="err" role="alert">That code is not right. Check the time on your phone and try the newest code.</div>
    @endif
    <form method="POST" action="{{ url('/user/confirmed-two-factor-authentication') }}">
      @csrf
      <input class="code" type="text" name="code" inputmode="numeric" pattern="[0-9 ]*" maxlength="7" autocomplete="one-time-code" required autofocus aria-label="6-digit code">
      <button type="submit">Turn on</button>
    </form>
    <form method="POST" action="{{ url('/user/two-factor-authentication') }}" class="row">
      @csrf @method('DELETE')
      <button type="submit" class="ghost">Cancel</button>
    </form>

  @else
    {{-- ON --}}
    @if ($showCodes)
      <h2>Your backup codes</h2>
      <p>If you lose your phone, each of these codes lets you sign in once. Keep them somewhere safe (printed, or in your password manager).</p>
      <div class="codes">
        @foreach ($user->recoveryCodes() as $c)<span>{{ $c }}</span>@endforeach
      </div>
    @else
      <p><a class="link" href="{{ url('/security?codes=1') }}">Show my backup codes</a></p>
    @endif

    <form method="POST" action="{{ url('/user/two-factor-recovery-codes') }}" class="row">
      @csrf
      <button type="submit" class="ghost">Make new backup codes</button>
    </form>
    <form method="POST" action="{{ url('/user/two-factor-authentication') }}" class="row"
          onsubmit="return confirm('Turn off two-step sign-in? Signing in will ask only for your password.')">
      @csrf @method('DELETE')
      <button type="submit" class="danger">Turn off two-step sign-in</button>
    </form>
  @endif

  <div class="foot">
    <a class="link" href="{{ url('/') }}">Back to the workspace</a>
    <a class="link" href="{{ url('/logout') }}">Sign out</a>
  </div>
@endsection
