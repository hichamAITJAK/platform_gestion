# 03 — API

All `/api/*` routes: JSON, session cookie (`web` guard), CSRF header `X-CSRF-TOKEN` from `<meta name="csrf-token">`. Errors: HTTP status + `{"code": "...", "message": "..."}`. `401` sends the browser to `/login` (the shim does it). `reference-server/mock_server.py` implements all of this except auth.

## Pages (Blade)
| Route | Who | Returns |
|---|---|---|
| `GET /` | signed in | `frontend/index.html` with, inside `<head>` and before the app script: `<meta name="csrf-token" content="…">`, `<meta name="ws-user" content='{"id":1,"name":"Karim","role":"owner"}'>` (HTML-escaped JSON), `<script src="/claude-shim.js"></script>` |
| `GET /login`, `POST /login`, `POST /logout` (+ `GET /logout` → logout and redirect) | anyone | sign-in page (e-mail + password, "remember me"), Laravel Breeze/Fortify is fine. Style: white card, blue button `#0A66E8`, font Plus Jakarta Sans |
| `GET /portal/{token}` | anyone | same `index.html` + shim, **no** `ws-user` meta, `X-Robots-Tag: noindex` |
| `GET /_blob/{id}` | owner, manager (only assets referenced by their finance docs — in practice none), or portal visitor (see 04) | the file, `Content-Type` as stored, `Cache-Control: private, max-age=31536000, immutable`, supports `Range` (videos, voice notes) |

## Documents
| Method | Route | Body / query | Response |
|---|---|---|---|
| GET | `/api/docs/{path}` | — | `{"path","data": <json or null>,"version": int}` (missing doc → `data:null, version:0`) |
| PUT | `/api/docs/{path}` | `{"data": <json>}` | `{"path","data","version"}` — `data` is what is stored now (for managers: the merged result, filtered) |
| DELETE | `/api/docs/{path}` | — | `{"path","version"}` (store `data = null`, keep the row so pollers see the change) |
| GET | `/api/docs?collection=wsp` | — | `{"docs":[{"id","data"}]}` (non-null docs of that collection; used by the Backup page) |
| POST | `/api/docs/poll` | `{"paths":{"wst/main": 12, "ws/meta": 40}}` | `{"changed":[{"path","data","version"}]}` — only the paths whose version differs |

`{path}` = `collection/id`, regex `^ws[a-z]?\/[A-Za-z0-9_-]{1,64}$` (Laravel: `->where('path', 'ws[a-z]?/[A-Za-z0-9_-]{1,64}')`). Reject anything else with `400 bad_path`. Max body 8 MB (`413 too_large`).

Every PUT/DELETE: increment `version` (a global counter or per-row, both fine for the shim), set `updated_by`, write one `doc_audit` row (path, user, version, size, time; keep the previous JSON for 30 days so a bad write can be recovered).

## Files
| Method | Route | Body | Response |
|---|---|---|---|
| POST | `/api/assets` | multipart: `file`, optional `type` | `201 {"id": "<32 random url-safe chars>"}` |
| GET | `/api/assets` | — | `{"assets":[{"id","bytes","type","created"}],"usage":{"bytes","maxBytes"}}` |
| DELETE | `/api/assets/{id}` | — | `204` |

Limits: 20 MB per file (the app checks it too), allow images, PDF, video (mp4, webm, mov), audio (webm, m4a, mp3, wav), office documents, text. Store on disk (`storage/app/assets/{aa}/{id}`), never in the public folder. `maxBytes`: Karim's quota (suggest 20 GB). Error code `store_unavailable` if the disk is full (the app retries once on that code).

## Me and team
| Method | Route | Response |
|---|---|---|
| GET | `/api/me` | `{"id","name","role"}` |
| POST | `/api/team/sync` (owner) | Reads `ws/meta.team.members` and creates/updates/disables manager accounts by e-mail; sends a "set your password" e-mail to new ones. Call it after each `PUT ws/meta` (server side, no front-end change needed). |

## Portals (no login)
| Method | Route | Response |
|---|---|---|
| GET | `/api/portal/{token}/docs/{path}` | Same shape as `/api/docs/{path}`, but only the documents that portal may show, filtered (04). Anything else → `data:null`. |
| POST | `/api/portal/{token}/docs/poll` | `{"changed":[]}` or the same filtered docs if they changed |
| any write | — | `403 read_only` (the shim never sends one) |

Rate limit portal routes (60 req/min per IP) and `/login` (5/min).
