import { DatabaseSync } from 'node:sqlite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export type AppDatabase = DatabaseSync

export function resolveDbPath(): string {
  return process.env.DATABASE_PATH ?? path.join(process.cwd(), 'data', 'kind-prers.sqlite')
}

export function openDatabase(dbPath: string): AppDatabase {
  const dir = path.dirname(dbPath)
  fs.mkdirSync(dir, { recursive: true })
  const db = new DatabaseSync(dbPath)
  db.exec('PRAGMA journal_mode = WAL')
  db.exec('PRAGMA foreign_keys = ON')
  db.exec('PRAGMA busy_timeout = 5000')
  return db
}

export function runMigrations(db: AppDatabase): void {
  const migrationsDir = path.join(__dirname, 'migrations')
  if (!fs.existsSync(migrationsDir)) {
    throw new Error(`Migrations directory not found: ${migrationsDir}`)
  }

  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort()

  let applied = new Set<number>()
  try {
    applied = new Set(
      db
        .prepare('SELECT version FROM schema_migrations ORDER BY version')
        .all()
        .map((r) => (r as { version: number }).version),
    )
  } catch {
    applied = new Set()
  }

  for (const file of files) {
    const version = Number.parseInt(file.split('_')[0] ?? '', 10)
    if (Number.isNaN(version) || applied.has(version)) continue

    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8')
    db.exec(sql)
    db.prepare('INSERT INTO schema_migrations (version, filename) VALUES (?, ?)').run(
      version,
      file,
    )
    applied.add(version)
  }
}

export type CboGenerationRow = {
  id: string
  brand_id: string
  framework: string
  target: string
  word_count: number
  context: string
  insight: string
  data: string
  output: string | null
  model: string | null
  status: string
  error_message: string | null
  created_at: string
  updated_at: string
}
