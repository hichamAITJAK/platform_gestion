# 04 — Security and roles

## Owner (Karim)
One account, role `owner`. Full read/write on every document and asset. 2FA (TOTP) recommended — this holds his finances and the encrypted logins vault.

## Managers (team leaders)
Created from `ws/meta.team.members` (e-mail = login). Their access is `members[].fin`:
- `{"all": true}` → every Finances business (not Personal, not Debt),
- `{"all": false, "spaces": ["fs1"], "view": ["fs2"]}` → `spaces` = businesses where they **can add entries**, `view` = businesses where they are a **partner: can only look** (either list may be missing),
- missing → no access (the account can sign in but sees nothing; better: block sign-in).

The readable set `A` = `spaces` ∪ `view` (for `all`: every `wsg/main.spaces[].id`). The writable set `W` = `spaces` only (for `all`: all). Recompute on each request (Karim can change it any time).
Put the partner-only ids in the page: `<meta name="ws-user" content='{"id":…,"mid":"<their ws/meta.team.members[].id>","name":"…","role":"manager","ro":["fs2"]}'>` — the app then hides "New entry", "Add income/charge" and the entry menus for those businesses. That is comfort only: **all write rules below use `W`, never `A`.**

### What a manager can read (filter on the server — never trust the browser)
| Path | Returned to a manager |
|---|---|
| `ws/meta` | `{"v":3,"cats":[cats used by these businesses],"biz":[{id,name,color,cat,fin} of workspace businesses whose fin ∈ A],"projects":[],"trash":[],"team":{"members":[]}}` |
| `wsg/main` | `{"rate","years","spaces":[spaces with id ∈ A],"debts":[],"cats":[]}` |
| `wsg/y{YYYY}` | `{"entries":[entries with s ∈ A]}` |
| anything else | `data: null` (and `403` on write) |

### What a manager can write (merge on the server)
| Path | Rule |
|---|---|
| `wsg/y{YYYY}` | new doc = server's entries with `s ∉ W` + the manager's entries with `s ∈ W` (add, change, delete only inside W — a partner-only business can never be changed). Stamp `by: <their ws/meta.team.members[].id>` on entries they ADD (not on edits: `by` = who added it, it never changes; Karim's own entries have no `by`). If the year doc is new, also add the year to `wsg/main.years`. |
| `wsg/main` | only `spaces[i].projects` of spaces in W can change; everything else is kept from the server. |
| everything else | `403 forbidden` |
Return the merged doc (filtered) in the PUT response; the shim pushes it back to the page.

The front-end already hides everything else for a manager (only Finances, no Personal/Debt/Compare, no New business/category, no settings, entry window without "Personal expenses") — see 08. That is comfort, not security: the server rules above are the security.

## Several people writing the same Finances year (merge, not overwrite)
Karim and his managers can add entries to the same `wsg/y{YYYY}` document at the same time. The app always sends the whole document, so a plain save would erase an entry someone else added a few seconds earlier (before the page's next 4-second poll). So for **`wsg/y{YYYY}`** the server does a **3-way merge by entry id**, for the owner and for managers:
- The shim sends `base` = the version the page last had. Keep every version's content for 30 days (`document_versions`), so the server can load that base.
- If `base` = the current version: store as sent (managers: still filtered to their businesses).
- Otherwise:
  - start from the **current** server entries
  - entries the writer **added or changed** compared with `base` replace or join them
  - entries that were in `base` and are **missing** from what was sent are deleted
  - for a manager, only entries of their own businesses are touched
  - entries others added since `base` are kept
- Return the merged document. The shim gives it back to the page.

`merge_entries()` in `reference-server/mock_server.py` is the reference: copy its behaviour exactly. Every other document is written by Karim alone: last save wins (as on Claude).

## Team users: Manager and Partner (v128, changed 14 Dec 2026)
- `ws/meta.team.members[].role` = `"manager"` | `"partner"` (old data without a role: partner if `fin` has only `view`). Saved in `users.role`.
- A = the member's Finances businesses (`fin.all` = all, managers only; otherwise `fin.spaces` ∪ old `fin.view`). Read and write use A.
- **Manager:** adds, changes and deletes any entry in A. A new entry is `for` Karim (`"owner"`) or a partner of that business (anything else → `"owner"`; on an edit an invalid `for` goes back to the old value). `by` = who added it, set by the server.
- **Partner: only looks.** He reads the entries of his businesses; nothing he sends is saved (wsg/main and wsg/y{YYYY} stay as they are).
- **Karim** can also add an entry `for` a partner (no `by`: added by Karim). The row shows "<partner> · added by <who>".
- A team user's `wsg/main` gets `people: [{id,name,role,spaces}]` (team members with a business in A, only those businesses), built on each read, never stored.
- `<meta name="ws-user">` for a team user: `{"id","mid","name","role"}` (no `ro`), plus `"per":true` for a manager who was given Personal expenses.
- **Personal expenses (14 Dec 2026):** Karim can share them with a **manager** (tick "Personal expenses" in the user window → `fin.personal: true`). Then `"personal"` is in A: the manager sees, adds, changes and deletes the entries with `s:"personal"` (always `for:"owner"`). Stored as a `manager_finance_access` row with `space_id = "personal"`. Never for a partner. Debt is never shared.

## Portals (public read-only links)
`ws/meta.portals[]`: `{token, kind, ref, on}`. A visitor of `/portal/{token}` may read:

| kind | `ws/meta` returned | Other documents |
|---|---|---|
| `project` | `{portals:[this one], projects:[the project if not archived], biz:[its business], cats:[], …}` | `wsp/{pageId}` for each page of that project |
| `board` (general boards only, `!board.biz`) | `{portals:[this one], …empty}` | `wsv/main` = `{boards:[that board]}`, `wsv/{ref}`, plus `wsv/{ref}-{sheetId}` for every `sheets[].id` (non-empty) of that board |
| `lib` | `{portals:[this one], …}` | `wsy/main` = `{items:[that item], bps:[]}`, `wsy/{ref}` |
| `bp` (blueprint) | `{portals:[this one], …}` | `wsy/main` = `{items:[items in the blueprint], bps:[that blueprint]}`, `wsy/{itemId}` for each |
| `sheet` (Drawing sheet) | `{portals:[this one], …}` | `wsd/main` = `{sheets:[that sheet]}`, `wsd/{ref}` |
| `note` (Notebook page) | `{portals:[this one], …}` | `wsn/main` = `{books:[{id,name,pages:[that page]}], quick:[]}`, `wsn/{ref}` |

If the token doesn't exist → `ws/meta` with `portals: []` (the page shows "This link does not work"). If `on:false` → return the portal with `on:false` and nothing else (page shows "This portal is off"). Portal links use the server's own address (the app takes `location.origin` when it runs on the server). Tokens are 24 random chars; "Make a new link" in the app replaces the token, so the old one dies at once.

Files in a portal: allow `GET /_blob/{id}` to a portal visitor only for asset ids that appear in the documents that portal returns (scan them for `"aid"`, `"pa"` and `"parts"` values; cache the set per portal for 5 minutes).

`X-Robots-Tag: noindex, nofollow` on portal pages and their API.

**Editable note portal (14 Dec 2026).** A `note` portal with `edit: true` (exactly `true`) and `on: true` lets the visitor save that one note: `PUT /api/portal/{token}/docs/wsn/{ref}` with `{"data":{"blocks":[…]}}` (2 MB max, 60 saves a minute per address, its own limit). Every other portal and path → `403 read_only`. The visitor has no account: the save is "as a guest" (`document_audit.user_id` empty, the previous note kept 30 days). The server rebuilds the note (`app/Services/GuestNote.php`): unchanged blocks stay as they were; in a changed or new block only text, html, done, fold, ind, align, tone, divider line and table cells are taken, each checked; html keeps only `<b> <i> <u> <s> <br>` and `<span style>` with colours, font and size (no script can be saved). Pictures, Inbox marks and other keys keep Karim's values; a new picture is dropped. The other keys of the note document stay Karim's.

## Logins vault (`wsl/main`)
Encrypted in the browser (AES-GCM-256, key from the master password with PBKDF2-SHA256, 310,000 rounds). The server only stores the blob `{v,salt,iter,iv,ct,created,updated}`. Never log it, never read it, never send it to managers or portals. A forgotten master password cannot be recovered — by design.

## General
- HTTPS only, HSTS, `SameSite=Lax` session cookies, `Secure`, `HttpOnly`.
- CSP for `/`: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; frame-ancestors 'none'` (the app is inline JS/CSS).
- Validate document paths with the regex; never build file paths from user input.
- Back up daily (06).
