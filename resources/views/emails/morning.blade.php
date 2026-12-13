<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px;background:#F7F8FA;font-family:'Plus Jakarta Sans',system-ui,-apple-system,'Segoe UI',sans-serif;color:#16161A">
  <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #EDEFF2;border-radius:18px;padding:28px">
    <h1 style="font-size:20px;margin:0 0 16px">Today in your workspace</h1>
    <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:0 0 24px">
      @foreach ($items as $it)
        <tr>
          <td style="padding:10px 0;border-top:1px solid #EDEFF2;font-size:14.5px;line-height:1.45">
            <a href="{{ $base.$it['href'] }}" style="color:{{ $it['n'] < 0 ? '#C2302A' : '#16161A' }};text-decoration:none">{{ $it['text'] }}</a>
          </td>
        </tr>
      @endforeach
    </table>
    <a href="{{ $base }}" style="display:inline-block;background:#0A66E8;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:15px;padding:12px 22px;border-radius:10px">Open your workspace</a>
  </div>
</body>
</html>
