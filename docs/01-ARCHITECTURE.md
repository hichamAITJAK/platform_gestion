# 01 — Architecture

## Decision: keep the front-end, build a document API

The app was built against a document store: it loads JSON documents by path, keeps a live subscription on each, and saves a whole document after each change (debounced, 150–800 ms). All storage goes through three platform objects:

| Platform object | Used for |
|---|---|
| `claude.use("db")` | `doc(path).onSnapshot(cb, err)`, `doc(path).set(obj)`, `doc(path).delete()`, `collection(c).get()` |
| `claude.use("assets")` | `upload(blob, {type}) → {id}`, `list() → {assets, usage}`, `delete(id)`; files are read back with a plain `GET /_blob/{id}` |
| `claude.use("downloads")` | `save({filename, data})` |

`frontend/claude-shim.js` implements those three objects over HTTP. So the server only needs a **document API + file API + auth**. Rewriting the UI in React would take months and lose details Karim approved one by one. Don't.

```
Browser ── index.html + claude-shim.js
   │  GET/PUT/DELETE /api/docs/{path}     (JSON documents)
   │  POST /api/docs/poll                 (live updates, every 4 s)
   │  POST/GET/DELETE /api/assets, GET /_blob/{id}   (files)
   ▼
Laravel 11 (PHP 8.2+) ── MySQL 8 (documents, users, assets, portals, audit)
   │                    └─ storage/app/assets (files on disk)
   └─ scheduler: daily reminders e-mail, nightly backup
```

## Documents

- A document = `{path, data (JSON), version (int)}`. Paths are `collection/id`: `ws/meta`, `wst/main`, `wsp/<pageId>`, `wsg/y2026`… The full list is in 02-DATA-MODEL.md.
- One MySQL table `documents` with a JSON column. Each PUT replaces the whole document and increments `version`. The app has no partial updates.
- Live updates: the shim sends `{paths: {path: version}}` every 4 s (15 s when the tab is hidden); the server answers only the documents whose version changed. Cheap: one indexed query.
- Conflicts: last write wins, like on Claude today (Karim is mostly alone; managers only touch Finances and are merged, see 04). Keep `updated_by` and an audit row per write so nothing is lost silently.
- Size: the biggest documents are a year of finance entries (`wsg/y<year>`) and long notes. Allow up to 8 MB per document (MySQL `max_allowed_packet` ≥ 16M).

## Why not split finance into SQL tables now?

You can later. For launch, the manager rules (04-SECURITY.md) are applied on the JSON: the server filters entries by business on read, and merges on write. `schema.sql` includes optional normalized finance tables (`finance_*`) and a nightly job can fill them for reporting, but the app reads the documents.

## Roles

| Role | Who | Sees |
|---|---|---|
| owner | Karim (one account) | everything |
| manager | team leaders Karim adds on the Team page | Finances only, only the businesses Karim gives them (`team.members[].fin` in `ws/meta`), never Personal, Debt or other businesses |
| portal visitor | anyone with a private link | one project / vision board / library item / blueprint, read-only, no account |

The server tells the page who is signed in with `<meta name="ws-user" content='{"id":…,"name":…,"role":"owner"|"manager"}'>`. The front-end already switches to the manager screen when the role is `manager` (see 08).

## Undo

Undo/redo is entirely in the browser (it keeps the previous JSON of each document and writes it back). Nothing to do on the server.
