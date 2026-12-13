# 06 — Deploy on o2switch

o2switch = shared cPanel hosting (unlimited plan). It runs PHP + MySQL/MariaDB, cron, SSH and Let's Encrypt SSL. No Node/Python servers needed — that's why the backend is Laravel.

> **Rule from Karim:** nobody gives Claude his o2switch passwords. The developer works with his own access (or Karim opens cPanel himself). Every step that touches the live server is explained first and done only with Karim's OK.

## 1. Domain
- Suggest a sub-domain, e.g. `ws.devlops.ma` (cPanel → Domains → Create). Document root: `/home/USER/ws/public` (Laravel's `public/` only — never the project root).
- Portals can stay on the same domain (`/portal/{token}`). If Karim wants `portal.devlops.ma`, point it at the same `public/`; `ws/meta.portalBase` already holds the base URL the app prints.
- cPanel → SSL/TLS Status → run AutoSSL. Force HTTPS in `.htaccess` / Laravel.

## 2. PHP and database
- cPanel → MultiPHP Manager: **PHP 8.2+** for the sub-domain. Extensions: pdo_mysql, mbstring, openssl, fileinfo, gd or imagick (not required), zip.
- `upload_max_filesize = 25M`, `post_max_size = 30M`, `memory_limit = 256M` (MultiPHP INI Editor).
- cPanel → MySQL Databases: create DB + user, all privileges. Run `database/schema.sql` (or Laravel migrations matching it). Charset `utf8mb4`.

## 3. Code
- Via SSH (cPanel → Terminal or SSH keys): `git clone` the Laravel repo into `/home/USER/ws`, `composer install --no-dev -o`, copy `.env`, `php artisan key:generate`, `php artisan migrate --force`, `php artisan storage:link` is **not** needed (files are served by a controller, not the public disk).
- Run `php artisan workspace:frontend`. It splits `frontend/index.html` (the one-file app, master copy) into `resources/frontend/index.html` (the page), `public/app/app.css` and `public/app/app.js`, and copies `claude-shim.js` to `public/`. Run it again after every new version of `frontend/index.html`.
- `.env`: `APP_ENV=production`, `APP_DEBUG=false`, `APP_TIMEZONE=Africa/Casablanca`, `SESSION_SECURE_COOKIE=true`, mail via o2switch SMTP (an address like `workspace@devlops.ma`, created in cPanel → Email Accounts).

## 4. Cron
cPanel → Cron Jobs, every minute:
```
* * * * * cd /home/USER/ws && /usr/local/bin/php artisan schedule:run >> /dev/null 2>&1
```
The scheduler runs: morning reminders 08:00, weekly nudge Sun 18:00, housekeeping + backup 03:00 (05).

## 5. Backups
- Nightly: `mysqldump` of the DB + tar of `storage/app/assets` → `storage/backups/` (keep 14 days), and a copy off the server (o2switch JetBackup already keeps daily copies — check it is on; optional extra copy to Google Drive/S3).
- Keep the app's own "Backup" page (JSON download) as Karim's manual backup.

## 6. Go-live checklist
- [ ] HTTPS works, HTTP redirects.
- [ ] `/login` works, wrong password 5× → blocked for a minute.
- [ ] Owner sees all data after import (07); counts match Claude.
- [ ] Upload an image, voice note, PDF; reload; open on phone.
- [ ] A manager account sees only its businesses in Finances (09).
- [ ] A portal link opens without login and shows only that item; turning it off works.
- [ ] Cron ran (check `storage/logs`), test e-mail received.
- [ ] `APP_DEBUG=false`, `.env` not reachable from the web.
