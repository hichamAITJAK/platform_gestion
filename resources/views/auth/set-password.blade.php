@extends('auth.layout')
@section('title', $title ?? 'Set your password')

@section('content')
  <h1>{{ $title ?? 'Set your password' }}</h1>
  <p class="sub">For Karim's Workspace. At least 12 characters.</p>

  @if ($errors->any())
    <div class="err" role="alert">{{ $errors->first() }}</div>
  @endif

  <form method="POST" action="{{ url($action ?? '/invite') }}">
    @csrf
    <input type="hidden" name="token" value="{{ $token }}">

    <label for="email">E-mail</label>
    <input id="email" type="email" name="email" value="{{ old('email', $email) }}" autocomplete="username" required readonly>

    <label for="password">New password</label>
    <input id="password" type="password" name="password" autocomplete="new-password" minlength="12" required autofocus>

    <label for="password_confirmation">Type it again</label>
    <input id="password_confirmation" type="password" name="password_confirmation" autocomplete="new-password" minlength="12" required>

    <button type="submit">{{ $button ?? 'Save my password' }}</button>
  </form>
@endsection
