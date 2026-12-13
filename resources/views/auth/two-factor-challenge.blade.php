@extends('auth.layout')
@section('title', 'Two-step sign-in')

@section('content')
  <h1>Two-step sign-in</h1>
  <p class="sub" id="hint-code">Open your authenticator app and type the 6-digit code for Karim's Workspace.</p>
  <p class="sub" id="hint-rec" hidden>Type one of your backup codes. Each code works only once.</p>

  @if ($errors->any())
    <div class="err" role="alert">
      @if (str_contains($errors->first(), 'Too many'))
        {{ $errors->first() }}
      @else
        That code is not right. Try again.
      @endif
    </div>
  @endif

  <form method="POST" action="{{ url('/two-factor-challenge') }}">
    @csrf
    <div id="f-code">
      <label for="code">6-digit code</label>
      <input id="code" class="code" type="text" name="code" inputmode="numeric" pattern="[0-9 ]*" maxlength="7" autocomplete="one-time-code" autofocus>
    </div>
    <div id="f-rec" hidden>
      <label for="recovery_code">Backup code</label>
      <input id="recovery_code" type="text" name="recovery_code" autocomplete="off" spellcheck="false">
    </div>
    <button type="submit">Continue</button>
  </form>

  <div class="foot">
    <button type="button" class="link" id="toggle">Use a backup code</button>
    <a class="link" href="{{ url('/login') }}">Back to sign in</a>
  </div>

  <script>
    (function () {
      var rec = false, t = document.getElementById('toggle');
      t.onclick = function () {
        rec = !rec;
        document.getElementById('f-code').hidden = rec; document.getElementById('f-rec').hidden = !rec;
        document.getElementById('hint-code').hidden = rec; document.getElementById('hint-rec').hidden = !rec;
        document.getElementById(rec ? 'code' : 'recovery_code').value = '';
        document.getElementById(rec ? 'recovery_code' : 'code').focus();
        t.textContent = rec ? 'Use the 6-digit code' : 'Use a backup code';
      };
    })();
  </script>
@endsection
