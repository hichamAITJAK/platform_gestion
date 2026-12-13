@extends('auth.layout')
@section('title', 'Sign in')

@section('content')
  <h1>Karim's Workspace</h1>
  <p class="sub">Sign in to continue.</p>

  @if (session('status'))
    <div class="okm" role="status">{{ session('status') }}</div>
  @endif

  @if ($errors->any())
    <div class="err" role="alert">
      @if ($errors->has('email') && str_contains($errors->first('email'), 'Too many'))
        {{ $errors->first('email') }}
      @else
        Wrong e-mail or password.
      @endif
    </div>
  @endif

  <form method="POST" action="{{ url('/login') }}">
    @csrf
    <label for="email">E-mail</label>
    <input id="email" type="email" name="email" value="{{ old('email') }}" autocomplete="username" required autofocus>

    <label for="password">Password</label>
    <input id="password" type="password" name="password" autocomplete="current-password" required>

    <label class="remember"><input type="checkbox" name="remember" value="1" {{ old('remember') ? 'checked' : '' }}> Remember me</label>

    <button type="submit">Sign in</button>
  </form>

  <div class="foot"><a class="link" href="{{ url('/forgot-password') }}">Forgot your password?</a><span></span></div>
@endsection
