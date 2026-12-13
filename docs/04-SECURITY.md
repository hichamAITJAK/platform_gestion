# 04 — Security and roles

## Owner (Karim)
One account, role `owner`. Full read/write on every document and asset. 2FA (TOTP) recommended — this holds his finances and the encrypted logins vault.

## Managers (team leaders)
Created from `ws/meta.team.members` (e-mail = login). Their access is `members[].fin`:
- `{"all": true}` → every Finances business (not Personal, not Debt),
- `{"all": false, "spaces": ["fs1","fs2"]}` → only those Finances businesses,
- missing → no access (the account can sign in but sees nothing; better: block sign-in).

The allowed set `A` = those Finances business ids (for `all`: every `wsg/main.spaces[].id`). Recompute on each request (Karim can change it any time).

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
| `wsg/y{YYYY}` | new doc = server's entries with `s ∉ A` + the manager's entries with `s ∈ A` (add, change, delete only inside A). Stamp `by: <userId>` on entries they add or change. If the year doc is new, also add the year to `wsg/main.years`. |
| `wsg/main` | only `spaces[i].projects` of spaces in A can change; everything else is kept from the server. |
| everything else | `403 forbidden` |
Return the merged doc (filtered) in the PUT response; the shim pushes it back to the page.

The front-end already hides everything else for a manager (only Finances, no Personal/Debt/Compare, no New business/category, no settings, entry window without "Personal expenses") — see 08. That is comfort, not security: the server rules above are the security.

## Portals (public read-only links)
`ws/meta.portals[]`: `{token, kind, ref, on}`. A visitor of `/portal/{token}` may read:

| kind | `ws/meta` returned | Other documents |
|---|---|---|
| `project` | `{portals:[this one], projects:[the project if not archived], biz:[its business], cats:[], …}` | `wsp/{pageId}` for each page of that project |
| `board` (general boards only, `!board.biz`) | `{portals:[this one], …empty}` | `wsv/main` = `{boards:[that board]}`, `wsv/{ref}` |
| `lib` | `{portals:[this one], …}` | `wsy/main` = `{items:[that item], bps:[]}`, `wsy/{ref}` |
| `bp` (blueprint) | `{portals:[this one], …}` | `wsy/main` = `{items:[items in the blueprint], bps:[that blueprint]}`, `wsy/{itemId}` for each |
| `sheet` (Drawing sheet) | `{portals:[this one], …}` | `wsd/main` = `{sheets:[that sheet]}`, `wsd/{ref}` |

If the token doesn't exist → `ws/meta` with `portals: []` (the page shows "This link does not work"). If `on:false` → return the portal with `on:false` and nothing else (page shows "This portal is off"). Tokens are 24 random chars; "Make a new link" in the app replaces the token, so the old one dies at once.

Files in a portal: allow `GET /_blob/{id}` to a portal visitor only for asset ids that appear in the documents that portal returns (scan them for `"aid"`, `"pa"` and `"parts"` values; cache the set per portal for 5 minutes).

`X-Robots-Tag: noindex, nofollow` on portal pages and their API.

## Logins vault (`wsl/main`)
Encrypted in the browser (AES-GCM-256, key from the master password with PBKDF2-SHA256, 310,000 rounds). The server only stores the blob `{v,salt,iter,iv,ct,created,updated}`. Never log it, never read it, never send it to managers or portals. A forgotten master password cannot be recovered — by design.

## General
- HTTPS only, HSTS, `SameSite=Lax` session cookies, `Secure`, `HttpOnly`.
- CSP for `/`: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; frame-ancestors 'none'` (the app is inline JS/CSS).
- Validate document paths with the regex; never build file paths from user input.
- Back up daily (06).
