# Karim's Workspace — backend handoff

Karim's Workspace is Karim's head office: his businesses, projects, to-dos, calendar, notebook, vision boards, drawing sheets, library, staff, logins vault, finances, subscriptions and weekly review. It was designed and built as one HTML file that runs on Claude's artifact platform. **The front-end is finished.** Your job is the server, so it runs on Karim's own hosting (o2switch), with real sign-in, his team leaders, the public portal links and the reminders.

**Front-end version: v113 (8 December 2026) — final.** Tested end to end on `reference-server/mock_server.py` (owner, uploads, live updates between tabs, manager view, every portal kind including Drawing sheets).

> **Decision (10 Dec 2026): Way 1 — keep `frontend/index.html` as it is and build the document API in Laravel. No Inertia.** Start with `CLAUDE.md` (rules + step-by-step plan). `database/schema-relational.sql` and `docs/10` are for a possible later rebuild only.

## What is in this folder

| Path | What it is |
|---|---|
| `CLAUDE.md` | Instructions for the AI coding assistant (or the developer): rules, structure, the 7 steps and how to check each one. Read first. |
| `frontend/index.html` | The finished app (about 6,800 lines, vanilla JS + CSS, no build step). Do not rewrite it. |
| `frontend/claude-shim.js` | Makes the app talk to **your** API instead of Claude's platform. Load it before the app's script. |
| `reference-server/mock_server.py` | A tiny in-memory server that implements the whole API contract. Run it and the real app works. Use it as the executable spec. |
| `database/schema.sql` | MySQL schema if you **keep** `frontend/index.html` (document API, docs 01–09). |
| `database/schema-relational.sql` | MySQL schema if you **rebuild the screens with Laravel + Inertia** (51 tables, see docs/10). |
| `docs/01-ARCHITECTURE.md` | How it fits together and why. |
| `docs/02-DATA-MODEL.md` | Every document the app stores and its JSON shape. |
| `docs/03-API.md` | Every endpoint, request and response. |
| `docs/04-SECURITY.md` | Owner, managers, portals, the logins vault, files. |
| `docs/05-JOBS-AND-EMAILS.md` | Daily reminders and e-mails (same rules as the app). |
| `docs/06-DEPLOY-O2SWITCH.md` | Hosting on o2switch with cPanel. |
| `docs/07-MOVING-THE-DATA.md` | Moving Karim's data from Claude to the server. |
| `docs/08-FRONTEND-NOTES.md` | What is already in the front-end for the server version, and the few things left. |
| `docs/09-ACCEPTANCE-TESTS.md` | The checklist to call it done. |
| `docs/10-RELATIONAL-DATABASE.md` | The relational database for an Inertia rebuild: tables, rules, queries, and how to import Karim's Backup into it. |

## The short version

1. The app stores everything as **JSON documents** addressed by a path like `ws/meta`, `wst/main`, `wsp/<pageId>`, `wsg/y2026`. It reads them, subscribes to changes, and writes whole documents back.
2. `claude-shim.js` turns that into plain HTTP: `GET/PUT/DELETE /api/docs/{path}`, `POST /api/docs/poll` for live updates, `POST /api/assets` for uploads, files served at `/_blob/{id}`.
3. You build that API in **Laravel 11** on PHP 8.2+ and MySQL 8, with sessions, two roles (owner and manager) and public portals.
4. Managers (team leaders) only ever see **Finances**, only for the businesses Karim gives them. The server filters what they read and merges what they write. The front-end already has the manager screen.
5. A daily job sends Karim his reminders by e-mail.

## Try it now (2 minutes)

```bash
cd reference-server
python3 mock_server.py                    # open http://localhost:8765/  → you are Karim
python3 mock_server.py --manager <id>     # you are a manager who sees only that Finances business
python3 mock_server.py --data backup.json # start from a Backup file downloaded in the workspace
```
Then open a portal link the app gives you, like `http://localhost:8765/portal/<token>`, in a private window: that is what a client sees.

## Order of work

1. API for documents + sign-in (owner only). The whole app works for Karim at this point.
2. Files (`/api/assets`, `/_blob/{id}`).
3. Import Karim's data (docs/07).
4. Managers (Finances only) + the Team page users become real accounts.
5. Public portals.
6. Daily reminders by e-mail.
7. Backups, rate limits, the acceptance checklist.

## Who to ask

Karim decides what the product does. Everything the app does today is the reference: if this folder and the app disagree, the app wins, then ask Karim.
