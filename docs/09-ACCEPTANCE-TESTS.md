# 09 — Acceptance tests

Karim signs off when all of these pass on the o2switch server.

## Owner
1. Sign in → Home shows the same money, alerts and to-dos as on Claude.
2. Counts match the import report: businesses, projects, to-dos, staff, subscriptions, library items, vision boards, Finances entries per year.
3. Add a to-do → it appears **on top**; reload → still there; open on phone → there within ~5 s.
4. Undo / redo the last 3 edits.
5. Upload an image to a project images page, record a voice note, attach a PDF to a library File item → reload → all open. Video plays and seeks.
6. Finances: add an income in USD → DH total uses the rate; Compare page works; Personal expenses and Debt still there.
7. Logins: unlock with the master password → entries show. Lock. Server DB holds only the encrypted blob.
8. Backup page → download works; Trash → restore an item.
8b. Drawing (Tools): new sheet, draw, rename, reload → still there; copy to a project.
9. Sign out → `/login`; `/api/docs/ws/meta` without session → 401.

## Manager (team leader with access to 1 business)
10. Invite e-mail arrives → set password → sign in.
11. Only Finances, only that business; no Personal, Debt, Compare, no other business in any list.
12. Add, edit, delete an entry → Karim sees it (with "by" the manager).
13. Try via the browser console: `PUT /api/docs/ws/meta`, `GET /api/docs/wst/main`, `GET /api/docs/wsl/main` → 403 / `data:null`.
14. Write an entry for another business id by hand → server ignores it.
15. Karim removes the access → next request the manager sees nothing.

## Portals
16. Make a portal for a project → open the link in a private window: no login, only that project, files show.
17. Same for a general vision board, a library item, a blueprint, a Drawing sheet and a Notebook page (note). On a vision board portal the visitor can zoom (+ / − / fit, Ctrl + scroll, pinch) and drag to move around; nothing is saved. The link shown in the Portal window starts with your own domain.
18. Turn the portal off → "This portal is off". New link → old link stops working.
19. Guess another token / another `wsg` path through `/api/portal/...` → nothing returned.

## Jobs
20. Set a subscription renewal for tomorrow (remind 3) → next 08:00 e-mail lists it; same for a pay day and a late to-do.
21. Nightly backup file exists; restore it on a test DB.

## Reference
Every API answer must match `reference-server/mock_server.py` for the same data (shape and filtering).
