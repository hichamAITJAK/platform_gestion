@extends('auth.layout')
@section('title', 'Forgot your password')

@section('content')
  <h1>Forgot your password?</h1>
  <p class="sub">Type your e-mail. We send you a link to choose a new password.</p>

  @if (session('status'))
    <div class="okm" role="status">{{ session('status') }}</div>
  @endif
  @if ($errors->any())
    <div class="err" role="alert">{{ $errors->first() }}</div>
  @endif

  <form method="POST" action="{{ url('/forgot-password') }}">
    @csrf
    <label for="email">E-mail</label>
    <input id="email" type="email" name="email" value="{{ old('email') }}" autocomplete="username" required autofocus>

    <button type="submit">Send me the link</button>
  </form>

  <div class="foot"><a class="link" href="{{ url('/login') }}">Back to sign in</a><span></span></div>
@endsection
