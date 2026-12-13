-- Karim's Workspace — MySQL 8 / MariaDB 10.6+ schema (utf8mb4)
-- Laravel migrations should create exactly this. See docs/02, 03, 04.

CREATE TABLE users (
  id            BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(120)  NOT NULL,
  email         VARCHAR(190)  NOT NULL UNIQUE,
  password      VARCHAR(255)  NULL,                 -- NULL until the invite is accepted
  role          ENUM('owner','manager','partner') NOT NULL DEFAULT 'manager',   -- team users: Manager or Partner (v128)
  member_id     VARCHAR(64)   NULL UNIQUE,          -- ws/meta.team.members[].id (managers)
  active        TINYINT(1)    NOT NULL DEFAULT 1,
  two_factor_secret TEXT      NULL,
  two_factor_recovery_codes TEXT NULL,              -- two-step sign-in (added 10 Dec 2026)
  two_factor_confirmed_at TIMESTAMP NULL,           -- two-step sign-in (added 10 Dec 2026)
  remember_token VARCHAR(100) NULL,
  last_login_at TIMESTAMP     NULL,
  created_at    TIMESTAMP     NULL,
  updated_at    TIMESTAMP     NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE sessions (                             -- Laravel database session driver
  id            VARCHAR(255) PRIMARY KEY,
  user_id       BIGINT UNSIGNED NULL,
  ip_address    VARCHAR(45)  NULL,
  user_agent    TEXT         NULL,
  payload       LONGTEXT     NOT NULL,
  last_activity INT          NOT NULL,
  INDEX (user_id), INDEX (last_activity)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE password_reset_tokens (
  email      VARCHAR(190) PRIMARY KEY,
  token      VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- One row per app document (ws/meta, wst/main, wsp/{id}, wsg/y2026 …)
CREATE TABLE documents (
  path        VARCHAR(80)  PRIMARY KEY,               -- 'collection/id', regex ^ws[a-z]?/[A-Za-z0-9_-]{1,64}$
  collection  VARCHAR(8)   NOT NULL,                  -- 'ws', 'wsp', 'wsg' …
  data        LONGTEXT     NULL,                      -- JSON text; NULL = deleted (kept so pollers see it)
  version     BIGINT UNSIGNED NOT NULL DEFAULT 1,
  bytes       INT UNSIGNED NOT NULL DEFAULT 0,
  updated_by  BIGINT UNSIGNED NULL,
  created_at  TIMESTAMP    NULL,
  updated_at  TIMESTAMP    NULL,
  INDEX (collection),
  FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;
-- LONGTEXT (not JSON type) keeps the exact text and works on MariaDB too.

-- Every write, with the previous JSON (kept 30 days) to recover a bad save
CREATE TABLE document_audit (
  id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  path        VARCHAR(80)  NOT NULL,
  version     BIGINT UNSIGNED NOT NULL,
  action      ENUM('put','delete','import','merge') NOT NULL,
  user_id     BIGINT UNSIGNED NULL,
  bytes       INT UNSIGNED NOT NULL DEFAULT 0,
  previous    LONGTEXT     NULL,
  ip_address  VARCHAR(45)  NULL,
  created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX (path, created_at), INDEX (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

-- Content of every saved version of a Finances year doc (wsg/y{YYYY}), 30 days: the "base" of the 3-way merge (docs/04)
CREATE TABLE document_versions (
  path       VARCHAR(80)  NOT NULL,
  version    BIGINT UNSIGNED NOT NULL,
  data       LONGTEXT     NULL,
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (path, version),
  INDEX (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

-- Uploaded files (images, PDFs, voice notes, videos). File on disk: storage/app/assets/{aa}/{id}
CREATE TABLE assets (
  id          VARCHAR(64)  COLLATE utf8mb4_bin PRIMARY KEY,  -- same id the documents use as "aid" (case-sensitive)
  mime        VARCHAR(120) NOT NULL,
  bytes       BIGINT UNSIGNED NOT NULL,
  name        VARCHAR(255) NULL,
  sha256      CHAR(64)     NULL,
  uploaded_by BIGINT UNSIGNED NULL,
  created_at  TIMESTAMP    NULL,
  deleted_at  TIMESTAMP    NULL,                      -- soft delete, purge after 30 days
  FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Cache of portals (source of truth = ws/meta.portals; rebuild on each PUT ws/meta)
CREATE TABLE portals (
  token       CHAR(24)     COLLATE utf8mb4_bin PRIMARY KEY,   -- case-sensitive
  portal_id   VARCHAR(64)  NOT NULL,
  kind        ENUM('project','board','lib','bp','sheet','note') NOT NULL,
  ref         VARCHAR(64)  NOT NULL,
  on_flag     TINYINT(1)   NOT NULL DEFAULT 1,
  asset_ids   LONGTEXT     NULL,                      -- JSON array of aids the portal may serve (cache)
  updated_at  TIMESTAMP    NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Cache of manager access (source of truth = ws/meta.team.members[].fin; rebuild on each PUT ws/meta)
CREATE TABLE manager_finance_access (
  user_id     BIGINT UNSIGNED NOT NULL,
  all_spaces  TINYINT(1)   NOT NULL DEFAULT 0,
  space_id    VARCHAR(64)  NOT NULL DEFAULT '',       -- wsg/main.spaces[].id ('' when all_spaces=1)
  can_edit    TINYINT(1)   NOT NULL DEFAULT 1,       -- not used since v128 (always 1): the role decides what a team user may change
  PRIMARY KEY (user_id, space_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- What was e-mailed (avoid sending the same reminder twice a day)
CREATE TABLE notification_log (
  id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     BIGINT UNSIGNED NOT NULL,
  kind        VARCHAR(40)  NOT NULL,                  -- 'morning','weekly', …
  for_date    DATE         NOT NULL,
  item_count  INT UNSIGNED NOT NULL DEFAULT 0,
  sent_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY (user_id, kind, for_date),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- OPTIONAL: flat copy of Finances for reports/SQL. Rebuilt nightly from wsg/* — never written by the app.
CREATE TABLE finance_entries (
  id          VARCHAR(64)  PRIMARY KEY,
  year        SMALLINT     NOT NULL,
  kind        ENUM('in','out') NOT NULL,
  amount      DECIMAL(14,2) NOT NULL,
  currency    CHAR(3)      NOT NULL DEFAULT 'MAD',
  rate        DECIMAL(10,4) NULL,
  amount_dh   DECIMAL(14,2) NOT NULL,
  entry_date  DATE         NOT NULL,
  space_id    VARCHAR(64)  NOT NULL,                  -- or 'personal'
  project_id  VARCHAR(64)  NULL,
  label       VARCHAR(255) NULL,
  added_by    VARCHAR(64)  NULL,
  INDEX (space_id, entry_date), INDEX (entry_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
