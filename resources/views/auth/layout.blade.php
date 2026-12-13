<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>@yield('title') · Karim's Workspace</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400..800&display=swap" rel="stylesheet">
<style>
  :root{--bg:#F7F8FA;--card:#FFFFFF;--text:#16161A;--muted:#5F5F6B;--border:#EDEFF2;--line:#E5E7EB;
        --accent:#0A66E8;--accent-hover:#0957C8;--accent-t:#EEF4FE;--accent-fg:#0A4FB8;--ring:rgba(10,102,232,.18);
        --ok:#15803D;--ok-t:#E3F5EA;--danger:#C2302A;--danger-t:#FDECEB;--r:10px;--r-xl:18px}
  *{box-sizing:border-box}
  html,body{margin:0;min-height:100%}
  body{background:var(--bg);color:var(--text);font-family:"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
       font-size:14px;display:flex;align-items:center;justify-content:center;padding:24px;min-height:100vh}
  .card{width:100%;max-width:@yield('width', '380px');background:var(--card);border:1px solid var(--border);border-radius:var(--r-xl);
        box-shadow:0 1px 2px rgba(16,24,40,.04),0 12px 32px rgba(16,24,40,.06);padding:32px 28px}
  h1{font-size:22px;font-weight:700;margin:0 0 4px;letter-spacing:-.01em}
  h2{font-size:15px;font-weight:700;margin:22px 0 6px}
  p{line-height:1.5;margin:0 0 12px}
  p.sub{color:var(--muted);margin:0 0 24px}
  label{display:block;font-size:13px;font-weight:600;margin:0 0 6px}
  input[type=email],input[type=password],input[type=text]{width:100%;height:42px;padding:0 12px;border:1px solid var(--line);border-radius:var(--r);
        font:inherit;font-size:15px;color:var(--text);background:#fff;margin:0 0 16px;outline:none}
  input:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--ring)}
  input.code{font-size:22px;letter-spacing:.3em;text-align:center}
  .remember{display:flex;align-items:center;gap:8px;font-weight:500;margin:0 0 20px;cursor:pointer}
  .remember input{width:16px;height:16px;accent-color:var(--accent);margin:0}
  button,.btn{display:inline-flex;align-items:center;justify-content:center;width:100%;height:42px;border:0;border-radius:var(--r);background:var(--accent);color:#fff;font:inherit;
         font-size:15px;font-weight:600;cursor:pointer;transition:background .12s;text-decoration:none}
  button:hover,.btn:hover{background:var(--accent-hover)}
  button:focus-visible,.btn:focus-visible{outline:none;box-shadow:0 0 0 3px var(--ring)}
  button.ghost,.btn.ghost{background:#fff;color:var(--text);border:1px solid var(--line)}
  button.ghost:hover,.btn.ghost:hover{background:#F2F4F7}
  button.danger{background:#fff;color:var(--danger);border:1px solid var(--line)}
  button.danger:hover{background:var(--danger-t)}
  .row{display:flex;gap:10px;margin-top:10px}
  .err{background:var(--danger-t);color:var(--danger);border-radius:var(--r);padding:10px 12px;margin:0 0 16px;font-weight:500}
  .okm{background:var(--ok-t);color:var(--ok);border-radius:var(--r);padding:10px 12px;margin:0 0 16px;font-weight:500}
  .pill{display:inline-block;border-radius:999px;padding:3px 10px;font-size:12.5px;font-weight:600;background:#F2F4F7;color:var(--muted)}
  .pill.on{background:var(--ok-t);color:var(--ok)}
  .qr{display:flex;justify-content:center;padding:14px;border:1px solid var(--border);border-radius:var(--r);margin:0 0 12px;background:#fff}
  .qr svg{width:192px;height:192px}
  .key{font-family:ui-monospace,Consolas,monospace;font-size:14px;background:var(--accent-t);color:var(--accent-fg);border-radius:var(--r);padding:10px 12px;margin:0 0 16px;word-break:break-all;text-align:center;letter-spacing:.05em}
  .codes{display:grid;grid-template-columns:1fr 1fr;gap:6px;font-family:ui-monospace,Consolas,monospace;font-size:14px;background:#F7F8FA;border:1px solid var(--border);border-radius:var(--r);padding:12px;margin:0 0 12px}
  .muted{color:var(--muted)}
  a.link,button.link{color:var(--accent-fg);font-weight:600;text-decoration:none;background:none;border:0;padding:0;width:auto;height:auto;font-size:13.5px;cursor:pointer}
  a.link:hover,button.link:hover{text-decoration:underline;background:none}
  .foot{display:flex;justify-content:space-between;margin-top:22px;padding-top:16px;border-top:1px solid var(--border)}
</style>
</head>
<body>
  <main class="card">
    @yield('content')
  </main>
</body>
</html>
