# 05 — Daily jobs and e-mails

On Claude the reminders only show inside the app (Home "Alerts" and the bell). On the server, also send them by e-mail. Use the **same rules as the app**, so what Karim reads in the e-mail matches what he sees on Home. Time zone: `Africa/Casablanca`. "Today" = local date.

## 1. Morning reminders — every day at 08:00, to Karim
Build one list, sorted by days left (late first), and send one e-mail only if it is not empty.

| Kind | Source | Shows when | Line |
|---|---|---|---|
| Pay a person | `wsf/main.people[]` with `paySch` and `status != "left"` | from `payLead` days before the next unpaid pay day until it is marked paid | "Pay Mehdi Tazi · every month · 3,000 DH · Wed 31 Dec — 3 days left / Today / 2 days late" |
| Subscription | `wsu/main.subs[]` with `on !== false` | `next − today ≤ remind` (default 3) | "Renew Shopify · 390 DH · every month · Tue 9 Dec" |
| Tool renewal | `wsy/main.items[]` with `kind:"tool"` and `renew` | `renew − today ≤ 7` | "Klaviyo renews · 200 DH a month · Wed 9 Dec" |
| Vision board date | `wsv/main.boards[]` with `due`, `stage != "done"` (business boards only if the business still exists) | `due − today ≤ 3` | "Target date: Open a Dubai store · 1 day late" |
| Staff test period | `wsf/main.people[]` with `status:"test"` and `testEnd` | `testEnd − today ≤ 7` | "Decide for Sara (test ends in 5 days)" |
| Late to-dos | `wst/main.items[]` not done, `due < today` | always | "3 late to-dos: …" |

**Pay schedule rules** (same as the app's `payDue`/`payLead`): pay days start at `paySch.from` and repeat — `month`: same day of each month (capped to the month's last day), `15`/`10`/`week`: every 15/10/7 days, `n`: every `paySch.n` days. The due one is the earliest pay day ≤ … that has no `paid[date]`. Reminder window (`payLead`): month 10 days, 15 days → 5, 10 days → 3, week → 2, custom → about a third of the period (1–10).

E-mail: subject "Today in your workspace — 4 things", plain list with a button "Open your workspace". Each line links to the right page (`/#subs`, `/#staff/{id}`, `/#library/{id}`, `/#vision/{id}` or `/#b/{biz}/vision/{id}`, `/#todos`). French or English: English (the interface is English only).

## 2. Weekly review nudge — Sunday 18:00, to Karim
If `wsw/main.weeks[<this Monday>]` has no notes: "Your weekly review is waiting" + link `/#review`.

## 3. Managers
No reminders for managers at launch. (Later, if Karim asks: a weekly "enter your figures" e-mail.)

## 4. Housekeeping — every night 03:00
- Database dump + `storage/app/assets` → backup (06).
- Delete `doc_audit` rows older than 30 days.
- Optional: fill the `finance_*` reporting tables from `wsg/*` (schema.sql).

## Notes
- Read the documents from the `documents` table (JSON). Don't change them from jobs — the app is the only writer, except manager merges.
- Mark nothing as paid/renewed from the server; Karim does it in the app.
