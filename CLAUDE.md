# CLAUDE.md — Karim's Workspace backend (Way 1: keep the app, build the API)

You are building the **Laravel backend** for Karim's Workspace so it runs on his own o2switch hosting. Read this file first, then `README.md`, then the docs in order. Karim speaks simple English; explain what you did in short, plain sentences.

## The decision (do not change it)
- **Way 1 is chosen.** The front-end is finished: `frontend/index.html` (v113). It is served **as it is** by Laravel. **No Inertia, no React/Vue, no rewrite.**
- The app talks only to `window.claude.use("db" | "assets" | "downloads")`. `frontend/claude-shim.js` turns that into HTTP calls to your API. Your job = make those calls work, securely.
- Database = `database/schema.sql` (documents table with JSON). **Ignore** `database/schema-relational.sql` and `docs/10-RELATIONAL-DATABASE.md` — they are for Way 2, not used now.

## Hard rules
1. **Never edit `frontend/index.html`** except for a real bug, and then only a small change marked with a `/* SERVER */` comment, and tell Karim. Never change its look, texts or **colors** (B1 blue `#0A66E8`).
2. **The app is the reference.** If a doc and the app disagree, the app wins; ask Karim.
3. **`reference-server/mock_server.py` is the executable spec.** Every endpoint must return the same shape and the same filtering as the mock for the same data. Compare them (see "How to check" below).
4. **Security is on the server, never only in the UI.** Managers and portal visitors get only what `docs/04-SECURITY.md` allows. Never trust the browser.
5. **Logins vault `wsl/main`** is encrypted in the browser. Store it as it is. Never decrypt, log, or send it to managers or portals.
6. **Live server:** before any step that touches the o2switch server (upload, database, cron, DNS, SSL, e-mail), explain the step in plain words and **wait for Karim's OK**. Never ask for, type, or store his passwords; he types them himself. Secrets live only in `.env` on the server, never in git.
7. **No extra features.** Build what the docs say. If something seems missing, ask Karim instead of inventing it.
8. Work in **small steps**. After each step: run the tests, show Karim what works, then go to the next.

## Stack
Laravel 11, PHP 8.2+, MySQL 8 / MariaDB (o2switch), session auth (Laravel Breeze **Blade** stack or Fortify — no SPA kit), database sessions, database queue, scheduler via cron. No Node needed on the server.

## Suggested structure
```
routes/web.php            GET / , /login, /logout, /portal/{token}, /_blob/{id}
routes/api.php            (or web.php group 'api' with session + CSRF) /api/docs…, /api/assets…, /api/me, /api/portal/{token}/…
app/Http/Controllers/AppShellController.php     serves index.html with the injected <meta> tags + shim
app/Http/Controllers/DocumentController.php     show, update, destroy, index(collection), poll
app/Http/Controllers/AssetController.php        store, index, destroy, blob (Range support)
app/Http/Controllers/PortalController.php       page, show, poll (read-only, filtered)
app/Services/ManagerFilter.php                  read filter + write merge for managers (docs/04)
app/Services/PortalFilter.php                   what each portal kind may read (project, board, lib, bp, sheet)
app/Services/TeamSync.php                       ws/meta.team.members  →  manager users + invites
app/Services/Reminders.php                      same rules as the app (docs/05)
app/Console/Commands/WorkspaceImport.php        php artisan workspace:import backup.json
app/Console/Commands/WorkspaceImportAssets.php  php artisan workspace:import-assets files.zip
app/Models/Document.php, Asset.php, DocumentAudit.php, NotificationLog.php
app/Mail/MorningReminders.php, WeeklyReviewNudge.php
app/Http/Middleware/OwnerOnly.php
resources/frontend/index.html   (copy of frontend/index.html)
public/claude-shim.js           (copy of frontend/claude-shim.js)
database/migrations/            exactly the tables of database/schema.sql
tests/Feature/                  one test file per step below
```

## Order of work (one step at a time; each ends with its checks passing)

**Step 1 — Documents API + owner sign-in.** (After this, the whole app works for Karim.)
- Migrations from `database/schema.sql`. Seeder/command to create the owner account (Karim types his own password in the terminal).
- `GET /` → `index.html` with, in `<head>` before the app script: `<meta name="csrf-token">`, `<meta name="ws-user" content='{"id":1,"name":"Karim","role":"owner"}'>` (HTML-escaped JSON), `<script src="/claude-shim.js"></script>`.
- `/api/docs/{path}` GET/PUT/DELETE, `GET /api/docs?collection=`, `POST /api/docs/poll` — exactly as `docs/03-API.md`. Path regex `^ws[a-z]?/[A-Za-z0-9_-]{1,64}$`, 8 MB max, version counter, `document_audit` row on every write (keep previous JSON 30 days).
- 401 for API calls without a session (the shim sends the browser to `/login`). Login page: white card, blue `#0A66E8` button, Plus Jakarta Sans. Throttle login 5/min.
- Check: acceptance tests 1–4 and 6–9 of `docs/09-ACCEPTANCE-TESTS.md` (5 = files, next step).

**Step 2 — Files.** `POST/GET/DELETE /api/assets`, `GET /_blob/{id}` (private storage, correct Content-Type, `Range` for video/voice, long cache). 20 MB per file, allowed types in doc 03. Check: acceptance test 5.

**Step 3 — Import Karim's data.** `workspace:import backup.json` (format in `docs/07`: `meta` = ws/meta, `docs` = every other path) and `workspace:import-assets` (same asset ids). Print counts per collection. Re-runnable. Check: counts match what Karim sees on Claude. *(Karim must first export his files — see "Open point" below.)*

**Step 4 — Managers.** `TeamSync` from `ws/meta.team.members` (e-mail = login, invite e-mail to set a password, disable removed ones). `ManagerFilter` read rules + write merge exactly as `docs/04`. Inject `role:"manager"` in `ws-user` (the app then shows Finances only). Check: acceptance tests 10–15, and compare with `python3 mock_server.py --manager <ids>`.

**Step 5 — Portals.** `GET /portal/{token}` (same index.html + shim, **no** ws-user meta, `X-Robots-Tag: noindex`), `/api/portal/{token}/docs/{path}` + poll, read-only, filtered per kind (project, board, lib, bp, **sheet**) as `docs/04` and `portal_view()` in the mock. Files only if referenced by that portal's documents. Rate limit 60/min/IP. Check: acceptance tests 16–19.

**Step 6 — Daily e-mails.** Scheduler: 08:00 morning reminders, Sunday 18:00 weekly review nudge, 03:00 housekeeping — rules in `docs/05` (same as the app's Home alerts). `notification_log` prevents doubles. Check: acceptance tests 20–21.

**Step 7 — Hardening and deploy.** HTTPS/HSTS, secure cookies, CSP from `docs/04`, nightly DB + files backup, then deploy on o2switch following `docs/06` — **every live step explained and approved by Karim first**. Final check: the whole of `docs/09`.

## How to check your work against the spec
```bash
# reference (the spec):
cd reference-server && python3 mock_server.py --port 8765 --data ../backup.json
# yours:
php artisan serve --port 8000
```
For each endpoint, call both with the same data and compare the JSON (shape, filtering, status codes). Write Feature tests (PHPUnit/Pest) for: path validation, versions/poll, manager read filter, manager write merge (cannot touch other businesses, Personal, Debt, or any non-`wsg/` doc), portal filters for each kind, vault never returned to managers/portals, 401/403/413 errors.

Then open the real app in a browser on your server and click through Karim's spaces: Home, Finances, To-dos, Vision board, Drawing (including lock + portal), Library, Staff, Subscriptions, Logins (unlock with master password).

## Open point to tell Karim about
Uploaded files (images, PDFs, voice notes, videos) are **not** inside the Backup JSON. Before Step 3, Karim needs an "Export all files" button in the app (Claude can add it in the app on Claude), or the files cannot be moved. Remind him when you reach Step 3.

## Where things are explained
`README.md` (overview) · `docs/01` architecture · `docs/02` every document and its JSON · `docs/03` every endpoint · `docs/04` security, managers, portals, vault · `docs/05` reminders/e-mails · `docs/06` o2switch deploy · `docs/07` moving the data · `docs/08` front-end notes · `docs/09` acceptance tests.
