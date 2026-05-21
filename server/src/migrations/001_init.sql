-- KiND.PRers SQLite schema v1

CREATE TABLE IF NOT EXISTS schema_migrations (
  version INTEGER PRIMARY KEY,
  filename TEXT NOT NULL,
  applied_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS cbo_generations (
  id TEXT PRIMARY KEY,
  brand_id TEXT NOT NULL DEFAULT 'voyah',
  framework TEXT NOT NULL CHECK (framework IN ('A', 'B', 'C')),
  target TEXT NOT NULL,
  word_count INTEGER NOT NULL,
  context TEXT NOT NULL,
  insight TEXT NOT NULL,
  data TEXT NOT NULL,
  output TEXT,
  model TEXT,
  status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('pending', 'streaming', 'completed', 'failed', 'aborted')),
  error_message TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_cbo_generations_created ON cbo_generations (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_cbo_generations_brand ON cbo_generations (brand_id, created_at DESC);

CREATE TABLE IF NOT EXISTS app_kv (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS api_audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  route TEXT NOT NULL,
  method TEXT NOT NULL,
  status_code INTEGER,
  duration_ms INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_api_audit_created ON api_audit_log (created_at DESC);
