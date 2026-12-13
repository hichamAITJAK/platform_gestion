# 07 — Moving the data from Claude to the server

## What Karim exports
In the workspace on Claude: sidebar → **Backup** → "Download backup". It's one JSON file:
```jsonc
{ "app": "karim-workspace", "v": 3, "at": "2026-12-07T10:00:00.000Z",
  "meta": { /* = document ws/meta */ },
  "docs": { "wst/main": {…}, "wsp/pg1": {…}, "wsg/y2026": {…}, "wsl/main": { /* encrypted blob */ }, … } }
```
`meta` is the `ws/meta` document; `docs` maps every other path → its JSON, exactly as in 02. The encrypted vault is included as-is and keeps working with the same master password.

## Import command
`php artisan workspace:import backup.json --owner=karim@…`
1. Validate `app == "karim-workspace"`, that `meta` exists, and every path against the regex.
2. In one transaction: upsert `meta` as `ws/meta` and each doc into `documents` (version 1, `updated_by` = owner).
3. Print counts per collection (to compare with Claude: businesses, projects, to-dos, staff, entries per year, library items).
4. Run the team sync (03) so managers get their invites — **only after Karim says so** (flag `--invite`).

Re-running the import replaces the docs (use it for a final sync on the switch-over day).

## ⚠ Uploaded files are NOT in the backup
Images, PDFs, voice notes, videos, staff photos, brand files, library files are stored as **assets** on Claude; documents only hold their id (`aid`). The Backup JSON has the ids, not the files.

Two ways to get them:
1. **"Export all files" button (recommended — to add in the app before moving).** It would download every asset as `{aid}.{ext}` in one zip plus `assets.json` (`[{aid,name,type,bytes}]`). Then `php artisan workspace:import-assets files.zip` stores each under the **same id**, so nothing in the documents has to change.
2. Without the button: open each item and download files one by one (not realistic for many files).

Items created as `src: "data:…"` (local mode) are inside the documents already — nothing to do.

## Switch-over day
1. Karim stops editing on Claude.
2. Download backup + files zip.
3. Import both on the server, check counts and a few pages (09).
4. Karim uses the server from now on. Keep the Claude artifact as a read-only copy for a few weeks.
