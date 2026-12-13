# 08 — Front-end notes

`frontend/index.html` is the finished app (v126). **Don't rewrite it.** It talks only to `window.claude.use("db" | "assets" | "downloads")`, which `claude-shim.js` provides on the server. Small changes only, and keep them in one place (search `/* SERVER */` if you add any).

## Already built in for the server (since v109)
- **Who is signed in:** reads `<meta name="ws-user" content='{"id":…,"name":"…","role":"owner|manager"}'>`. No meta = owner (that's how it runs on Claude).
- **Manager mode** (`role:"manager"`):
  - Only Finances is reachable; any other address goes to `#finances/businesses`.
  - Sidebar shows the user's name, Finances and "Sign out" (`/logout`).
  - Hidden: undo/redo, bell, New, add business/category, Personal expenses, Debt, Compare, settings.
  - The page never saves `ws/meta` or other docs; it only saves `wsg/*` (the server merges, 04).
- **Portal mode:** `claude-shim.js` sets `<html data-portal="1">` when the path is `/portal/{token}`; the app shows only that portal, read-only, no preview bar, page title = item name.
- **Load race fixed:** a document is never shown as empty while the server answer is still coming.

## Behaviour the backend must respect
- **Undo/redo** is in the page (memory only). Nothing to build.
- **Polling:** the shim polls every 4 s (15 s when the tab is hidden). If Karim has two tabs/devices open, changes show in the other within seconds. Last write wins per document — fine for one owner.
- **Saves** are debounced (~400 ms) per document; one action can PUT several docs.
- **Files:** `assets.store(file)` → POST `/api/assets`; images show from `/_blob/{id}`.
- **Downloads** (backup, PDFs, CSV): the shim uses a normal browser download — no server part.
- **Logins vault**: encryption is in the page (Web Crypto). Needs HTTPS (it does not work on plain http, except localhost).
- **Team page**: the "password" boxes there are only names/e-mails now. On the server, managers set their own password from the invite e-mail; the Team page needs no change (sync reads `team.members`).

## Fonts and look
Plus Jakarta Sans (Google Fonts). The original B1 blue look: accent blue `#0A66E8` (hover `#0957C8`, dark blue text on light tints `#0A4FB8`), light blue tints `#EEF4FE` / `#E5EFFD`, background `#F7F8FA`, white cards, border `#EDEFF2`. The login page should use the same. **Do not change the app's colors** — Karim chose to keep this look.

## Local run (no PHP needed)
```
cd reference-server
python3 mock_server.py --port 8080 --data ../backup.json --store store.json
# open http://localhost:8080/          (owner)
python3 mock_server.py --port 8081 --store store.json --manager fs1,fs2   # manager view
# portal: http://localhost:8080/portal/<token from ws/meta.portals>
```
Use the mock as the **reference** for what each endpoint returns.


## Favicon (v126)
`index.html` carries its own favicon (inline SVG). For the Blade pages (login, set / reset password) and browsers that ask for `/favicon.ico`, copy `frontend/favicon/*` into `public/`: `favicon.svg`, `favicon.ico` (16/32/48), `apple-touch-icon.png` (180), `favicon-32.png`, and add to the Blade layout `<head>`:
```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```
