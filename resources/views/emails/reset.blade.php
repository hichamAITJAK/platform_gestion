<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px;background:#F7F8FA;font-family:'Plus Jakarta Sans',system-ui,-apple-system,'Segoe UI',sans-serif;color:#16161A">
  <div style="max-width:480px;margin:0 auto;background:#FFFFFF;border:1px solid #EDEFF2;border-radius:18px;padding:32px 28px">
    <h1 style="font-size:20px;margin:0 0 12px">Hello {{ $name }},</h1>
    <p style="font-size:15px;line-height:1.5;margin:0 0 20px">Someone asked to change the password of your <strong>Karim's Workspace</strong> account.</p>
    <p style="margin:0 0 24px"><a href="{{ $url }}" style="display:inline-block;background:#0A66E8;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:15px;padding:12px 22px;border-radius:10px">Choose a new password</a></p>
    <p style="font-size:13px;line-height:1.5;color:#5F5F6B;margin:0">This link works for 60 minutes. If it was not you, do nothing: your password stays the same.</p>
  </div>
</body>
</html>
