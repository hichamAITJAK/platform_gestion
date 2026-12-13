# 10 — Relational database (Laravel + Inertia rebuild)

Use this doc if you rebuild the screens in **Laravel + Inertia (React or Vue)**. The schema is `database/schema-relational.sql`: 51 tables (44 app tables + Laravel's own), MySQL 8 / MariaDB 10.6+. It has been loaded and tested on MariaDB.

**The other route.** If you keep `frontend/index.html` as it is (docs 01–09), use `database/schema.sql` instead: one `documents` table with JSON, served by the document API.

Rules for both routes:
- The app (v113) is the reference for every screen and rule.
- Don't change the look or the colors (B1 blue `#0A66E8`).

## Conventions
- **Ids:** workspace rows use `VARCHAR(32)` string ids. New rows get a ULID (`HasUlids`); imported rows keep the app's ids, so links between records survive the import. `users.id` is a normal BIGINT.
- **Order:** `position` is the manual order inside a list. To-dos are the exception: they show newest first, by `created_at`.
- **Trash:** `deleted_at` (SoftDeletes) on todos, library_items, blueprints, vision_boards, staff, subscriptions, businesses, projects, pages and drawing_sheets. The Trash page is a union of those. "Delete forever" is `forceDelete()`.
- **Dates:** dates the user picks are `DATE`. Time zone `Africa/Casablanca`.
- **Money:** amounts are stored as typed (`amount`, `currency`, `rate`). `finance_entries.amount_mad` stores the DH value, so sums are plain SQL.
- **Editor content stays JSON** (`content_json`): notes `{blocks}`, diagrams `{nodes,edges,view}`, drawing sheets `{items,bg,view}`, tables `{head,rows}` / `{tables}`, SOP `{steps}`. The editors load and save these whole. Don't split them into rows.
- **Files:** every file is a row in `assets`. Columns named `*_asset_id`, and `asset_id` / `aid` keys inside JSON, point to it.

## Map of the tables

```mermaid
erDiagram
  categories ||--o{ businesses : groups
  businesses ||--o{ projects : has
  businesses ||--o{ pages : "5 spaces (not project dependent)"
  projects ||--o{ pages : "8 page kinds"
  projects ||--o{ project_history : logs
  businesses ||--o{ business_links : links
  link_types ||--o{ business_links : types
  businesses ||--o{ brand_kit_items : "brand kit"
  businesses ||--o{ todos : "To-do list"
  projects ||--o{ todos : "To-dos tab"
  businesses ||--o{ events : ""
  businesses ||--o{ vision_boards : "business boards"
  categories ||--o{ vision_boards : "general boards linked"
  vision_boards ||--o{ vision_board_notes : notes
  vision_boards ||--o{ vision_board_todos : "to-dos (general only)"
  notebooks ||--o{ notebook_pages : pages
  library_items ||--o{ library_item_links : links
  library_items ||--o{ library_item_files : files
  library_items ||--o{ library_item_tags : tags
  blueprints ||--o{ blueprint_rows : rows
  library_items ||--o{ blueprint_rows : "used in"
  staff }o--o{ businesses : business_staff
  staff ||--o{ staff_documents : docs
  staff ||--o{ staff_payments : "I paid"
  subscriptions ||--o{ subscription_renewals : renewed
  businesses ||--|| finance_businesses : "kept in sync"
  finance_businesses ||--o{ finance_projects : has
  finance_businesses ||--o{ finance_entries : entries
  finance_businesses ||--o{ debts : "financed by"
  debts ||--o{ debt_payments : "paid back"
  users }o--o{ finance_businesses : "finance_business_user (managers)"
  users ||--o| login_vaults : "encrypted vault"
```

## Tables by space

| Space in the app | Tables |
|---|---|
| Sign-in, Team | `users` (role owner/manager, `finance_all`), `finance_business_user`, `sessions`, `password_reset_tokens` |
| Sidebar categories / Businesses / Personal | `categories`, `businesses` (`mode` = project dependent or not, `goal_*`, `category_id` NULL = "Businesses"), `projects` (`business_id` NULL = Personal) |
| Project pages + business spaces | `pages` (`project_id` **or** `business_id` + `space`), `project_history` |
| Business tabs Links, Brand kit | `link_types`, `business_links`, `brand_kit_items`, `businesses.logo_asset_id` |
| To-dos | `todos` (general, business To-do list = `business_id` without project, project To-dos = `project_id`) |
| Calendar | `events` |
| Notebook | `notebooks`, `notebook_pages`, `quick_notes` |
| Vision board | `vision_boards` (`business_id` NULL = general), `vision_board_notes`, `vision_board_todos` (general boards only), `badges` |
| Drawing | `drawing_sheets` (`is_locked` = lock the sheet) |
| Library | `library_items` (14 kinds), `library_item_tags`, `library_item_links`, `library_item_files`, `blueprints`, `blueprint_rows` |
| Staff | `staff` (pay schedule columns), `business_staff`, `staff_documents`, `staff_payments`, `badges` |
| Logins | `login_vaults`: one encrypted blob, never decrypted on the server |
| Subscriptions | `subscriptions`, `subscription_renewals` |
| Finances | `finance_businesses`, `finance_projects`, `finance_entries` (`is_personal` = Personal expenses), `debts`, `debt_payments`, `settings.usd_rate` |
| Weekly review | `weekly_reviews` (one row per Monday) |
| Pins, Portals | `pins`, `portals` (project, board, library_item, blueprint, sheet) |
| System | `assets`, `settings`, `activity_log`, `notification_log`, `jobs`, `failed_jobs`, `cache` |

## Rules the database must support
1. **One business list with Finances.**
   - Creating a business also creates its `finance_businesses` row; renaming or recoloring it follows.
   - Deleting a business sets `finance_businesses.business_id` to NULL. That business is now "solo": it keeps its entries.
   - Finance categories are the sidebar `categories`, reached through `businesses.category_id`.
2. **Managers.**
   - A manager only reads and writes `finance_entries` / `finance_projects` of their finance businesses: all of them when `finance_all = 1`, otherwise the ones in `finance_business_user`.
   - A manager never sees Personal (`is_personal = 1`), Debt, Compare, or anything else.
   - Enforce this with a Policy plus a global scope, never in the UI only. Set `created_by` on every entry.
3. **Portals.**
   - `GET /portal/{token}` needs no login. It loads `portals` by token and refuses when `is_on = 0` or the target is missing or in the Trash.
   - It shows only the target, read-only. Its files are served only if they belong to that target.
4. **Business trash.** Deleting a business moves its projects to Personal, clears `business_id` on its to-dos and removes its boards. Save what was changed in `businesses.restore_json`, so Restore can put it all back.
5. **Reminders** (daily e-mail, Home alerts) are queries on:
   - staff pay days (`pay_every`, `pay_every_days`, `pay_from`, minus `staff_payments`)
   - `subscriptions.next_date` within `remind_days`
   - `library_items.tool_renews_on` within 7 days
   - `vision_boards.due_date` within 3 days, not done
   - staff test end within 7 days
   - late to-dos

   See doc 05 for the exact rules.
6. **Undo/redo** stays in the browser (page state). The server needs nothing for it.

## Example queries
```sql
-- Profit per month for all businesses (Home / Finances)
SELECT DATE_FORMAT(entry_date,'%Y-%m') AS month,
       SUM(IF(type='in', amount_mad, 0))            AS income,
       SUM(IF(type='out', amount_mad, 0))           AS charges,
       SUM(IF(type='in', amount_mad, -amount_mad))  AS profit
FROM finance_entries WHERE is_personal = 0 AND entry_date BETWEEN ? AND ?
GROUP BY month;

-- Debt left to pay (in DH)
SELECT SUM(d.amount * IF(d.currency='USD', COALESCE(d.rate, ?), 1))
     - COALESCE(SUM(p.paid * IF(d.currency='USD', COALESCE(d.rate, ?), 1)), 0)
FROM debts d LEFT JOIN (SELECT debt_id, SUM(amount) paid FROM debt_payments GROUP BY debt_id) p ON p.debt_id = d.id;
```

## Moving Karim's data into these tables
Karim's Backup file is JSON documents (doc 02). Map them like this in `php artisan workspace:import backup.json`:

| From (Backup) | To |
|---|---|
| `meta.cats[]` | `categories` |
| `meta.biz[]` | `businesses` (`mode:"spaces"` → `'spaces'`; `goal` → `goal_*`) |
| `meta.biz[].sp{}` + `wsp/{id}` | `pages` with `business_id` + `space` |
| `meta.projects[]` and their `pages[]` + `wsp/{pageId}` | `projects`, `pages` (`content_json` = the doc) |
| `meta.team.members[]` | `users` role manager (+ `fin` → `finance_all` / `finance_business_user`) |
| `meta.portals[]` | `portals` (kind `lib` → `library_item`, `bp` → `blueprint`) |
| `meta.pins[]`, `meta.ltypes[]` | `pins`, `link_types` |
| `wsb/{bizId}` | `business_links`, `brand_kit_items`, `businesses.logo_asset_id` |
| `wsh/{projectId}` | `project_history` |
| `wst/main.items[]` | `todos` (`done` + `doneAt` → `done_at`) |
| `wsc/main.events[]` | `events` |
| `wsn/main` + `wsn/{id}` | `notebooks`, `notebook_pages`, `quick_notes` |
| `wsv/main.boards[]` + `wsv/{id}` | `vision_boards` (`nodes/edges/view` → `content_json`), `vision_board_notes`, `vision_board_todos`, `badges` |
| `wsd/main` + `wsd/{id}` | `drawing_sheets` (`lock` → `is_locked`) |
| `wsy/main.items[]` + `wsy/{id}` | `library_items` (+ links, files, tags), `blueprints` + `blueprint_rows` from `bps[]` |
| `wsf/main.people[]` | `staff`, `business_staff`, `staff_documents`, `staff_payments` (from `paid{}`), `badges` (from `tags`) |
| `wsl/main` | `login_vaults` (copy salt, iter, iv, ct as they are) |
| `wsu/main.subs[]` | `subscriptions` (+ `paid{}` → `subscription_renewals`) |
| `wsg/main` | `finance_businesses` (`spaces[]`, solo → `business_id` NULL), `finance_projects`, `debts` + `debt_payments`, `settings.usd_rate` |
| `wsg/y{YYYY}.entries[]` | `finance_entries` (`s:"personal"` → `is_personal=1`; compute `amount_mad`) |
| `wsw/main.weeks{}` | `weekly_reviews` |
| `wsx/main.items[]` | Restore each item with `deleted_at` = its `at` |
| `wsi`, `wsk`, `wsr`, `wsm`, `wsa` | Removed spaces: skip them (keep the Backup file) |

Sample rows (`"sample": true`, ids `s_…`) can be skipped or imported with `businesses.is_sample = 1`. Ask Karim.

Uploaded files are not in the Backup file (doc 07): import them into `assets` with the same ids.
