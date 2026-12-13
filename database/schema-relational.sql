-- =====================================================================
-- Karim's Workspace — RELATIONAL database for a Laravel 11 + Inertia rebuild
-- MySQL 8 / MariaDB 10.6+, utf8mb4. Matches front-end v113 (8 Dec 2026).
-- Read docs/10-RELATIONAL-DATABASE.md first.
--
-- Conventions
--   * Workspace records use string ids VARCHAR(32): new rows get a ULID (Laravel HasUlids),
--     imported rows keep the app's own ids (10–12 chars, or "s_…" for sample data).
--   * users.id is a normal BIGINT auto-increment (Laravel default).
--   * position INT = manual order inside its list (smaller first).
--   * deleted_at = in the Trash (Laravel SoftDeletes). "Delete forever" = real delete.
--   * Dates the user types are DATE (no time zone). Money DECIMAL(14,2) in the currency typed.
--   * *_json columns hold editor content the front-end saves as one block (notes, diagrams,
--     sheets, tables). Keep them JSON: the editors read and write them whole.
--   * Files live in `assets`; any column/JSON key "asset_id" / "aid" points to assets.id.
-- =====================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ---------------------------------------------------------------------
-- 1. ACCOUNTS
-- ---------------------------------------------------------------------
CREATE TABLE users (
  id                BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name              VARCHAR(120) NOT NULL,
  email             VARCHAR(190) NOT NULL UNIQUE,
  password          VARCHAR(255) NULL,                      -- NULL until a manager accepts the invite
  role              ENUM('owner','manager') NOT NULL DEFAULT 'manager',
  title             VARCHAR(120) NULL,                      -- "Manager", "Team leader"…
  color             VARCHAR(20)  NULL,                      -- avatar tint (business color name)
  finance_all       TINYINT(1)   NOT NULL DEFAULT 0,        -- manager sees every finance business
  active            TINYINT(1)   NOT NULL DEFAULT 1,
  two_factor_secret TEXT NULL,
  two_factor_recovery_codes TEXT NULL,
  remember_token    VARCHAR(100) NULL,
  email_verified_at TIMESTAMP NULL,
  last_login_at     TIMESTAMP NULL,
  created_at        TIMESTAMP NULL,
  updated_at        TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE password_reset_tokens (
  email      VARCHAR(190) PRIMARY KEY,
  token      VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE sessions (
  id            VARCHAR(255) PRIMARY KEY,
  user_id       BIGINT UNSIGNED NULL,
  ip_address    VARCHAR(45) NULL,
  user_agent    TEXT NULL,
  payload       LONGTEXT NOT NULL,
  last_activity INT NOT NULL,
  INDEX (user_id), INDEX (last_activity)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Which finance businesses a manager may see and fill (when users.finance_all = 0)
CREATE TABLE finance_business_user (
  user_id             BIGINT UNSIGNED NOT NULL,
  finance_business_id VARCHAR(32) NOT NULL,
  PRIMARY KEY (user_id, finance_business_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (finance_business_id) REFERENCES finance_businesses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 2. FILES
-- ---------------------------------------------------------------------
CREATE TABLE assets (
  id            VARCHAR(64) PRIMARY KEY,                   -- keep the app's asset id on import
  disk          VARCHAR(20)  NOT NULL DEFAULT 'local',
  path          VARCHAR(255) NOT NULL,                     -- storage/app/assets/ab/<id>
  original_name VARCHAR(255) NULL,
  mime          VARCHAR(120) NOT NULL,
  size          BIGINT UNSIGNED NOT NULL,
  width         INT UNSIGNED NULL,
  height        INT UNSIGNED NULL,
  duration_s    DECIMAL(10,2) NULL,                        -- voice notes / videos
  sha256        CHAR(64) NULL,
  uploaded_by   BIGINT UNSIGNED NULL,
  created_at    TIMESTAMP NULL,
  deleted_at    TIMESTAMP NULL,
  FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 3. SETTINGS (single workspace)
-- ---------------------------------------------------------------------
CREATE TABLE settings (
  `key`      VARCHAR(80) PRIMARY KEY,                      -- 'usd_rate' (10), 'portal_base' (url) …
  value      JSON NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 4. CATEGORIES, BUSINESSES, PROJECTS, PAGES
-- ---------------------------------------------------------------------
CREATE TABLE categories (
  id         VARCHAR(32) PRIMARY KEY,
  name       VARCHAR(120) NOT NULL,
  icon       VARCHAR(30)  NOT NULL DEFAULT 'layers',       -- one of the 24 icons of the app (CATIC)
  position   INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE businesses (
  id            VARCHAR(32) PRIMARY KEY,
  category_id   VARCHAR(32) NULL,                          -- NULL = "Businesses" (no category)
  name          VARCHAR(160) NOT NULL,
  description   TEXT NULL,
  color         VARCHAR(20) NOT NULL DEFAULT 'violet',     -- violet teal rose blue orange green amber pink slate
  mode          ENUM('projects','spaces') NOT NULL DEFAULT 'projects', -- project dependent / not project dependent
  logo_asset_id VARCHAR(64) NULL,                          -- brand kit logo
  goal_metric   ENUM('profit','income') NULL,
  goal_amount   DECIMAL(14,2) NULL,
  goal_period   ENUM('month','year') NULL,
  is_sample     TINYINT(1) NOT NULL DEFAULT 0,
  position      INT NOT NULL DEFAULT 0,
  created_at    TIMESTAMP NULL,
  updated_at    TIMESTAMP NULL,
  deleted_at    TIMESTAMP NULL,
  restore_json  JSON NULL,                                 -- what to put back on restore (its projects, boards…)
  INDEX (category_id),
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  FOREIGN KEY (logo_asset_id) REFERENCES assets(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE projects (
  id          VARCHAR(32) PRIMARY KEY,
  business_id VARCHAR(32) NULL,                            -- NULL = Personal
  name        VARCHAR(160) NOT NULL,
  status      ENUM('active','paused','done') NOT NULL DEFAULT 'active',
  flags       JSON NULL,                                   -- ["URGENT", …]
  is_pinned   TINYINT(1) NOT NULL DEFAULT 0,
  archived_at TIMESTAMP NULL,
  position    INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMP NULL,
  updated_at  TIMESTAMP NULL,
  deleted_at  TIMESTAMP NULL,
  INDEX (business_id, status),
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- One table for: the pages of a project (8 kinds) AND the 5 spaces of a "not project dependent"
-- business (images, voice, videos, table, phases). Exactly one of project_id / business_id is set.
CREATE TABLE pages (
  id           VARCHAR(32) PRIMARY KEY,
  project_id   VARCHAR(32) NULL,
  business_id  VARCHAR(32) NULL,
  space        ENUM('images','voice','videos','table','phases') NULL, -- only for business spaces
  kind         ENUM('note','phases','table','diagram','images','videos','voice','sheet') NOT NULL,
  title        VARCHAR(160) NOT NULL,
  content_json JSON NULL,                                  -- note {blocks}, table/phases {tables}, diagram {nodes,edges,view,vlock},
                                                           -- sheet {items,bg,view,lock}, images/videos/voice {items:[{asset_id,…}],size}
  is_locked    TINYINT(1) NOT NULL DEFAULT 0,              -- sheet lock / board view lock (also inside content_json)
  position     INT NOT NULL DEFAULT 0,
  created_at   TIMESTAMP NULL,
  updated_at   TIMESTAMP NULL,
  deleted_at   TIMESTAMP NULL,
  INDEX (project_id, position),
  UNIQUE KEY uq_business_space (business_id, space),
  FOREIGN KEY (project_id)  REFERENCES projects(id)   ON DELETE CASCADE,
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE project_history (
  id         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  project_id VARCHAR(32) NOT NULL,
  page_id    VARCHAR(32) NULL,
  user_id    BIGINT UNSIGNED NULL,
  kind       VARCHAR(30) NOT NULL,                         -- created, page_added, renamed, status …
  text       VARCHAR(500) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX (project_id, created_at),
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Business tabs: Links (with types Karim makes himself) and Brand kit
CREATE TABLE link_types (
  id         VARCHAR(32) PRIMARY KEY,
  name       VARCHAR(80) NOT NULL,
  color      VARCHAR(20) NOT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE business_links (
  id           VARCHAR(32) PRIMARY KEY,
  business_id  VARCHAR(32) NOT NULL,
  link_type_id VARCHAR(32) NULL,
  url          VARCHAR(2048) NOT NULL,
  label        VARCHAR(160) NULL,
  position     INT NOT NULL DEFAULT 0,
  created_at   TIMESTAMP NULL,
  updated_at   TIMESTAMP NULL,
  FOREIGN KEY (business_id)  REFERENCES businesses(id) ON DELETE CASCADE,
  FOREIGN KEY (link_type_id) REFERENCES link_types(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE brand_kit_items (                             -- colors, fonts and files of a business
  id          VARCHAR(32) PRIMARY KEY,
  business_id VARCHAR(32) NOT NULL,
  type        ENUM('color','font','file') NOT NULL,
  name        VARCHAR(160) NULL,
  value       VARCHAR(255) NULL,                           -- '#0A66E8' for a color, family name for a font
  asset_id    VARCHAR(64) NULL,                            -- font file or brand file
  position    INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMP NULL,
  INDEX (business_id, type),
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE,
  FOREIGN KEY (asset_id) REFERENCES assets(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 5. TO-DOS AND CALENDAR
-- ---------------------------------------------------------------------
CREATE TABLE todos (
  id          VARCHAR(32) PRIMARY KEY,
  text        VARCHAR(1000) NOT NULL,
  business_id VARCHAR(32) NULL,                            -- business To-do list (no project)
  project_id  VARCHAR(32) NULL,                            -- project To-dos tab
  due_date    DATE NULL,
  priority    ENUM('high','normal','low') NOT NULL DEFAULT 'normal',
  repeat_rule ENUM('daily','weekly','monthly') NULL,
  note        TEXT NULL,
  done_at     TIMESTAMP NULL,                              -- NULL = open
  created_at  TIMESTAMP NULL,                              -- lists show newest first
  updated_at  TIMESTAMP NULL,
  deleted_at  TIMESTAMP NULL,
  INDEX (done_at, due_date), INDEX (business_id), INDEX (project_id),
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE SET NULL,
  FOREIGN KEY (project_id)  REFERENCES projects(id)   ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE events (
  id          VARCHAR(32) PRIMARY KEY,
  title       VARCHAR(200) NOT NULL,
  start_date  DATE NOT NULL,
  end_date    DATE NULL,
  start_time  TIME NULL,                                   -- NULL = all day
  end_time    TIME NULL,
  repeat_rule ENUM('daily','weekly','monthly','yearly') NULL,
  business_id VARCHAR(32) NULL,
  place       VARCHAR(500) NULL,                           -- place or meeting link
  note        TEXT NULL,
  created_at  TIMESTAMP NULL,
  updated_at  TIMESTAMP NULL,
  INDEX (start_date),
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 6. NOTEBOOK
-- ---------------------------------------------------------------------
CREATE TABLE notebooks (
  id         VARCHAR(32) PRIMARY KEY,
  name       VARCHAR(120) NOT NULL,
  position   INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE notebook_pages (
  id           VARCHAR(32) PRIMARY KEY,
  notebook_id  VARCHAR(32) NOT NULL,
  title        VARCHAR(200) NOT NULL,
  content_json JSON NULL,                                  -- Block note {blocks:[…]}
  is_pinned    TINYINT(1) NOT NULL DEFAULT 0,
  position     INT NOT NULL DEFAULT 0,
  created_at   TIMESTAMP NULL,
  updated_at   TIMESTAMP NULL,
  FOREIGN KEY (notebook_id) REFERENCES notebooks(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE quick_notes (
  id         VARCHAR(32) PRIMARY KEY,
  text       TEXT NOT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 7. VISION BOARDS
-- ---------------------------------------------------------------------
CREATE TABLE vision_boards (
  id           VARCHAR(32) PRIMARY KEY,
  business_id  VARCHAR(32) NULL,                           -- NULL = general board; set = business Vision board tab
  category_id  VARCHAR(32) NULL,                           -- general boards only ("Link to a category")
  title        VARCHAR(200) NOT NULL,
  stage        ENUM('dream','plan','doing','done') NOT NULL DEFAULT 'dream',
  due_date     DATE NULL,                                  -- target date
  content_json JSON NULL,                                  -- diagram {nodes,edges,view,viewSet}
  is_view_locked TINYINT(1) NOT NULL DEFAULT 0,            -- "lock the board"
  position     INT NOT NULL DEFAULT 0,
  created_at   TIMESTAMP NULL,
  updated_at   TIMESTAMP NULL,
  deleted_at   TIMESTAMP NULL,
  INDEX (business_id), INDEX (category_id),
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE vision_board_notes (                          -- the Notes box under a board
  id         VARCHAR(32) PRIMARY KEY,
  board_id   VARCHAR(32) NOT NULL,
  text       TEXT NULL,                                    -- or the list title when it has tick boxes
  tone       VARCHAR(20) NOT NULL DEFAULT 'yellow',        -- yellow pink green blue purple orange teal gray
  checklist  JSON NULL,                                    -- [{id,x,d}] tick boxes inside the note
  position   INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  FOREIGN KEY (board_id) REFERENCES vision_boards(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE vision_board_todos (                          -- To-dos box: GENERAL boards only
  id         VARCHAR(32) PRIMARY KEY,
  board_id   VARCHAR(32) NOT NULL,
  text       VARCHAR(1000) NOT NULL,
  due_date   DATE NULL,
  done_at    TIMESTAMP NULL,
  position   INT NOT NULL DEFAULT 0,                       -- new ones go first
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  FOREIGN KEY (board_id) REFERENCES vision_boards(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Colored pills with custom text (board notes, board to-dos, staff cards). Max 4 per item.
CREATE TABLE badges (
  id             BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  badgeable_type VARCHAR(40) NOT NULL,                     -- 'vision_board_note' | 'vision_board_todo' | 'staff'
  badgeable_id   VARCHAR(32) NOT NULL,
  text           VARCHAR(60) NOT NULL,
  color          VARCHAR(20) NOT NULL,                     -- business color names
  position       TINYINT UNSIGNED NOT NULL DEFAULT 0,
  INDEX (badgeable_type, badgeable_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 8. DRAWING (Tools → Drawing)
-- ---------------------------------------------------------------------
CREATE TABLE drawing_sheets (
  id           VARCHAR(32) PRIMARY KEY,
  title        VARCHAR(200) NOT NULL,
  content_json JSON NULL,                                  -- sketch {items,bg,view,viewSet}
  is_locked    TINYINT(1) NOT NULL DEFAULT 0,              -- "lock the sheet": nothing can change, view fixed
  position     INT NOT NULL DEFAULT 0,
  created_at   TIMESTAMP NULL,
  updated_at   TIMESTAMP NULL,
  deleted_at   TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 9. LIBRARY AND BLUEPRINTS
-- ---------------------------------------------------------------------
CREATE TABLE library_items (
  id           VARCHAR(32) PRIMARY KEY,
  kind         ENUM('sop','checklist','guide','prompt','template','code','link','file',
                    'video','insp','tool','learning','canvas','table') NOT NULL,
  title        VARCHAR(200) NOT NULL,
  description  VARCHAR(500) NULL,
  business_id  VARCHAR(32) NULL,                           -- NULL = all businesses
  is_favourite TINYINT(1) NOT NULL DEFAULT 0,
  text         MEDIUMTEXT NULL,                            -- prompt, template, code, inspiration "why", video notes
  fields_json  JSON NULL,                                  -- kind-specific small fields, see docs/10
  content_json JSON NULL,                                  -- sop {steps}, guide {blocks}, table {head,rows}
  -- columns used for reminders and lists (copied from fields_json for fast queries)
  tool_renews_on DATE NULL,                                -- kind=tool
  learning_status ENUM('to','doing','done') NULL,          -- kind=learning
  created_at   TIMESTAMP NULL,
  updated_at   TIMESTAMP NULL,
  deleted_at   TIMESTAMP NULL,
  INDEX (kind), INDEX (tool_renews_on),
  FULLTEXT KEY ft_library (title, description, text),
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE library_item_tags (
  library_item_id VARCHAR(32) NOT NULL,
  tag             VARCHAR(60) NOT NULL,
  PRIMARY KEY (library_item_id, tag),
  FOREIGN KEY (library_item_id) REFERENCES library_items(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE library_item_links (                          -- kind=link (several links)
  id              VARCHAR(32) PRIMARY KEY,
  library_item_id VARCHAR(32) NOT NULL,
  name            VARCHAR(160) NULL,
  url             VARCHAR(2048) NOT NULL,
  position        INT NOT NULL DEFAULT 0,
  FOREIGN KEY (library_item_id) REFERENCES library_items(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE library_item_files (                          -- kind=file / insp (several files), video file
  id              VARCHAR(32) PRIMARY KEY,
  library_item_id VARCHAR(32) NOT NULL,
  asset_id        VARCHAR(64) NOT NULL,
  role            ENUM('file','video') NOT NULL DEFAULT 'file',
  position        INT NOT NULL DEFAULT 0,
  FOREIGN KEY (library_item_id) REFERENCES library_items(id) ON DELETE CASCADE,
  FOREIGN KEY (asset_id) REFERENCES assets(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE blueprints (
  id         VARCHAR(32) PRIMARY KEY,
  name       VARCHAR(200) NOT NULL,
  intro      TEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  deleted_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE blueprint_rows (                              -- sections and items, in order
  id              VARCHAR(32) PRIMARY KEY,
  blueprint_id    VARCHAR(32) NOT NULL,
  type            ENUM('section','item') NOT NULL,
  text            VARCHAR(200) NULL,                       -- section title
  library_item_id VARCHAR(32) NULL,                        -- item
  position        INT NOT NULL DEFAULT 0,
  FOREIGN KEY (blueprint_id) REFERENCES blueprints(id) ON DELETE CASCADE,
  FOREIGN KEY (library_item_id) REFERENCES library_items(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 10. STAFF
-- ---------------------------------------------------------------------
CREATE TABLE staff (
  id             VARCHAR(32) PRIMARY KEY,
  name           VARCHAR(160) NOT NULL,
  job            VARCHAR(120) NULL,
  status         ENUM('active','test','paused','left') NOT NULL DEFAULT 'active',
  contract       ENUM('full','part','free','intern') NULL,
  phone          VARCHAR(40) NULL,
  email          VARCHAR(190) NULL,
  city           VARCHAR(120) NULL,
  pay_text       VARCHAR(120) NULL,                        -- free text "3,000 DH"
  start_date     DATE NULL,
  test_end_date  DATE NULL,
  left_on        DATE NULL,
  notes          TEXT NULL,
  photo_asset_id VARCHAR(64) NULL,
  pay_every      ENUM('month','15','10','week','n') NULL,  -- NULL = no pay reminder
  pay_every_days SMALLINT UNSIGNED NULL,                   -- when pay_every = 'n'
  pay_from       DATE NULL,                                -- first pay day
  created_at     TIMESTAMP NULL,
  updated_at     TIMESTAMP NULL,
  deleted_at     TIMESTAMP NULL,
  FOREIGN KEY (photo_asset_id) REFERENCES assets(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE business_staff (
  business_id VARCHAR(32) NOT NULL,
  staff_id    VARCHAR(32) NOT NULL,
  PRIMARY KEY (business_id, staff_id),
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE,
  FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE staff_documents (
  id         VARCHAR(32) PRIMARY KEY,
  staff_id   VARCHAR(32) NOT NULL,
  asset_id   VARCHAR(64) NOT NULL,
  created_at TIMESTAMP NULL,
  FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE,
  FOREIGN KEY (asset_id) REFERENCES assets(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE staff_payments (                              -- "I paid" on a pay day
  staff_id VARCHAR(32) NOT NULL,
  pay_date DATE NOT NULL,                                  -- the scheduled pay day
  paid_at  TIMESTAMP NOT NULL,
  PRIMARY KEY (staff_id, pay_date),
  FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 11. LOGINS VAULT (encrypted in the browser — the server only stores the blob)
-- ---------------------------------------------------------------------
CREATE TABLE login_vaults (
  id         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id    BIGINT UNSIGNED NOT NULL UNIQUE,              -- the owner
  version    SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  salt       VARCHAR(64) NOT NULL,                         -- base64
  iterations INT UNSIGNED NOT NULL DEFAULT 310000,         -- PBKDF2-SHA256
  iv         VARCHAR(32) NOT NULL,                         -- base64, new on every save
  ciphertext LONGTEXT NOT NULL,                            -- AES-GCM-256 of {items:[…]}
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 12. SUBSCRIPTIONS
-- ---------------------------------------------------------------------
CREATE TABLE subscriptions (
  id           VARCHAR(32) PRIMARY KEY,
  name         VARCHAR(160) NOT NULL,
  price        DECIMAL(12,2) NOT NULL DEFAULT 0,
  currency     ENUM('MAD','USD') NOT NULL DEFAULT 'MAD',
  period       ENUM('month','year','week','days') NOT NULL DEFAULT 'month',
  period_days  SMALLINT UNSIGNED NULL,                     -- when period = 'days'
  next_date    DATE NOT NULL,                              -- next renewal
  renew_day    TINYINT UNSIGNED NULL,                      -- day of month kept for monthly
  remind_days  TINYINT UNSIGNED NOT NULL DEFAULT 3,
  business_id  VARCHAR(32) NULL,
  url          VARCHAR(2048) NULL,
  note         TEXT NULL,
  is_active    TINYINT(1) NOT NULL DEFAULT 1,              -- Pause / Resume
  created_at   TIMESTAMP NULL,
  updated_at   TIMESTAMP NULL,
  deleted_at   TIMESTAMP NULL,
  INDEX (is_active, next_date),
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE subscription_renewals (                       -- each "Renewed" click
  subscription_id VARCHAR(32) NOT NULL,
  renewal_date    DATE NOT NULL,
  marked_at       TIMESTAMP NOT NULL,
  PRIMARY KEY (subscription_id, renewal_date),
  FOREIGN KEY (subscription_id) REFERENCES subscriptions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 13. FINANCES
-- ---------------------------------------------------------------------
-- One finance business per workspace business (kept in sync). business_id NULL = "solo":
-- its workspace business was deleted/disconnected; it keeps its entries.
CREATE TABLE finance_businesses (
  id          VARCHAR(32) PRIMARY KEY,
  business_id VARCHAR(32) NULL UNIQUE,
  name        VARCHAR(160) NOT NULL,                       -- follows the workspace business name
  color       VARCHAR(20) NOT NULL DEFAULT 'violet',
  created_at  TIMESTAMP NULL,
  updated_at  TIMESTAMP NULL,
  FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE finance_projects (
  id                  VARCHAR(32) PRIMARY KEY,
  finance_business_id VARCHAR(32) NOT NULL,
  name                VARCHAR(160) NOT NULL,
  created_at          TIMESTAMP NULL,
  updated_at          TIMESTAMP NULL,
  FOREIGN KEY (finance_business_id) REFERENCES finance_businesses(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE finance_entries (
  id                  VARCHAR(32) PRIMARY KEY,
  type                ENUM('in','out') NOT NULL,           -- income / charge
  amount              DECIMAL(14,2) NOT NULL,              -- as typed
  currency            ENUM('MAD','USD') NOT NULL DEFAULT 'MAD',
  rate                DECIMAL(10,4) NULL,                  -- USD→DH rate saved with the entry
  amount_mad          DECIMAL(14,2) NOT NULL,              -- = amount, or amount × rate (stored for sums)
  entry_date          DATE NOT NULL,
  is_personal         TINYINT(1) NOT NULL DEFAULT 0,       -- Personal expenses (charges only)
  finance_business_id VARCHAR(32) NULL,                    -- NULL only when is_personal = 1
  finance_project_id  VARCHAR(32) NULL,                    -- NULL = the whole business
  label               VARCHAR(255) NOT NULL,
  note                TEXT NULL,
  created_by          BIGINT UNSIGNED NULL,                -- Karim or the manager who entered it
  created_at          TIMESTAMP NULL,
  updated_at          TIMESTAMP NULL,
  INDEX (entry_date), INDEX (finance_business_id, entry_date), INDEX (is_personal, entry_date),
  FOREIGN KEY (finance_business_id) REFERENCES finance_businesses(id) ON DELETE CASCADE,
  FOREIGN KEY (finance_project_id)  REFERENCES finance_projects(id)   ON DELETE SET NULL,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE debts (
  id                  VARCHAR(32) PRIMARY KEY,
  label               VARCHAR(200) NOT NULL,               -- who / what
  amount              DECIMAL(14,2) NOT NULL,
  currency            ENUM('MAD','USD') NOT NULL DEFAULT 'MAD',
  rate                DECIMAL(10,4) NULL,
  borrowed_on         DATE NOT NULL,
  finance_business_id VARCHAR(32) NULL,                    -- "Used to finance"
  note                TEXT NULL,
  created_at          TIMESTAMP NULL,
  updated_at          TIMESTAMP NULL,
  FOREIGN KEY (finance_business_id) REFERENCES finance_businesses(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE debt_payments (
  id         VARCHAR(32) PRIMARY KEY,
  debt_id    VARCHAR(32) NOT NULL,
  amount     DECIMAL(14,2) NOT NULL,                       -- in the debt's currency
  paid_on    DATE NOT NULL,
  created_at TIMESTAMP NULL,
  FOREIGN KEY (debt_id) REFERENCES debts(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 14. WEEKLY REVIEW, PINS, PORTALS
-- ---------------------------------------------------------------------
CREATE TABLE weekly_reviews (
  week_start DATE PRIMARY KEY,                             -- Monday
  went_well  TEXT NULL,
  to_fix     TEXT NULL,
  next_week  TEXT NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE pins (                                        -- "Pinned" in the sidebar, max 12
  id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  target_type ENUM('business','category','project','board','library_item','blueprint') NOT NULL,
  target_id   VARCHAR(32) NOT NULL,
  position    INT NOT NULL DEFAULT 0,
  UNIQUE KEY (target_type, target_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE portals (                                     -- public read-only links /portal/{token}
  id          VARCHAR(32) PRIMARY KEY,
  token       CHAR(24) NOT NULL UNIQUE,                    -- random; "Make a new link" replaces it
  target_type ENUM('project','board','library_item','blueprint','sheet') NOT NULL,
  target_id   VARCHAR(32) NOT NULL,
  is_on       TINYINT(1) NOT NULL DEFAULT 1,
  created_at  TIMESTAMP NULL,
  updated_at  TIMESTAMP NULL,
  UNIQUE KEY (target_type, target_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 15. SYSTEM
-- ---------------------------------------------------------------------
CREATE TABLE activity_log (                                -- who changed what (managers' finance entries above all)
  id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     BIGINT UNSIGNED NULL,
  action      VARCHAR(30) NOT NULL,                        -- created / updated / deleted / restored
  target_type VARCHAR(40) NOT NULL,
  target_id   VARCHAR(32) NOT NULL,
  before_json JSON NULL,
  after_json  JSON NULL,
  ip_address  VARCHAR(45) NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX (target_type, target_id), INDEX (created_at),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE notification_log (                            -- e-mails sent (no double reminders)
  id        BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id   BIGINT UNSIGNED NOT NULL,
  kind      VARCHAR(40) NOT NULL,                          -- morning, weekly_review …
  for_date  DATE NOT NULL,
  items     SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  sent_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY (user_id, kind, for_date),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Laravel defaults used by queues / cache (php artisan make:queue-table, cache:table)
CREATE TABLE jobs (
  id           BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  queue        VARCHAR(255) NOT NULL,
  payload      LONGTEXT NOT NULL,
  attempts     TINYINT UNSIGNED NOT NULL,
  reserved_at  INT UNSIGNED NULL,
  available_at INT UNSIGNED NOT NULL,
  created_at   INT UNSIGNED NOT NULL,
  INDEX (queue)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE failed_jobs (
  id         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  uuid       VARCHAR(255) NOT NULL UNIQUE,
  connection TEXT NOT NULL,
  queue      TEXT NOT NULL,
  payload    LONGTEXT NOT NULL,
  exception  LONGTEXT NOT NULL,
  failed_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE cache (
  `key`      VARCHAR(255) PRIMARY KEY,
  value      MEDIUMTEXT NOT NULL,
  expiration INT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE cache_locks (
  `key`      VARCHAR(255) PRIMARY KEY,
  owner      VARCHAR(255) NOT NULL,
  expiration INT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- Starting settings
INSERT INTO settings (`key`, value) VALUES ('usd_rate', '10'), ('portal_base', '"https://portal.devlops.ma"');
