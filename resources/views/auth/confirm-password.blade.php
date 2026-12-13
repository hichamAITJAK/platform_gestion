@extends('auth.layout')
@section('title', 'Confirm your password')

@section('content')
  <h1>Confirm your password</h1>
  <p class="sub">For your safety, type your password again before changing your sign-in settings.</p>

  @if ($errors->any())
    <div class="err" role="alert">That password is not right.</div>
  @endif

  <form method="POST" action="{{ url('/user/confirm-password') }}">
    @csrf
    <label for="password">Password</label>
    <input id="password" type="password" name="password" autocomplete="current-password" required autofocus>
    <button type="submit">Continue</button>
  </form>

  <div class="foot">
    <a class="link" href="{{ url('/') }}">Back to the workspace</a>
  </div>
@endsection
