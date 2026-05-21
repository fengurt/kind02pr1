import cors from 'cors'
import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { openDatabase, resolveDbPath, runMigrations } from './db.js'
import { cboRouter } from './routes/cbo.js'
import { getTableAiModels } from './config/tableai.js'
import {
  KIND_PRERS_API_SCHEMA_VERSION,
  KIND_PRERS_SERVICE_ID,
} from './constants.js'
import { llmProxyRouter } from './routes/llm-proxy.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
/** Default 8787 for local dev — macOS often has R/other apps on 8080 */
const PORT = Number(process.env.PORT) || 8787
const STATIC_DIR = process.env.STATIC_DIR ?? path.join(process.cwd(), 'public')

const dbPath = resolveDbPath()
const db = openDatabase(dbPath)
runMigrations(db)

const app = express()
app.use(cors())
app.use(express.json({ limit: '2mb' }))

app.use('/api', (_req, res, next) => {
  res.setHeader('X-Kind-Prers-Service', KIND_PRERS_SERVICE_ID)
  next()
})

app.use((req, res, next) => {
  const start = Date.now()
  res.on('finish', () => {
    if (!req.path.startsWith('/api')) return
    try {
      db.prepare(
        'INSERT INTO api_audit_log (route, method, status_code, duration_ms) VALUES (?, ?, ?, ?)',
      ).run(req.path, req.method, res.statusCode, Date.now() - start)
    } catch {
      /* ignore audit failures */
    }
  })
  next()
})

app.get('/api/health', (_req, res) => {
  const stats = fs.existsSync(dbPath) ? fs.statSync(dbPath) : null
  res.json({
    ok: true,
    service: KIND_PRERS_SERVICE_ID,
    serviceId: KIND_PRERS_SERVICE_ID,
    schemaVersion: KIND_PRERS_API_SCHEMA_VERSION,
    database: dbPath,
    databaseBytes: stats?.size ?? 0,
    tableaiConfigured: Boolean(
      (process.env.TABLEAI_API_KEY ?? process.env.LLM_API_KEY)?.trim(),
    ),
    tableaiModels: getTableAiModels(),
    platform: process.platform,
    arch: process.arch,
    node: process.version,
  })
})

app.use('/api/voyah/cbo', cboRouter(db))
app.use('/api/llm', llmProxyRouter())

if (fs.existsSync(STATIC_DIR)) {
  app.use(express.static(STATIC_DIR, { index: 'index.html', maxAge: '1h' }))
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      next()
      return
    }
    res.sendFile(path.join(STATIC_DIR, 'index.html'))
  })
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`KiND.PRers server listening on :${PORT}`)
  console.log(`  SQLite: ${dbPath}`)
  console.log(`  Static: ${fs.existsSync(STATIC_DIR) ? STATIC_DIR : '(none)'}`)
})
