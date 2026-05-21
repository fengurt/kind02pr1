import { Router } from 'express'
import { randomUUID } from 'node:crypto'
import type { AppDatabase } from '../db.js'

export function cboRouter(db: AppDatabase): Router {
  const router = Router()

  router.get('/generations', (req, res) => {
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20))
    const brandId = (req.query.brandId as string) || 'voyah'
    const rows = db
      .prepare(
        `SELECT id, brand_id, framework, target, word_count, status, model,
                length(output) AS output_chars, created_at, updated_at
         FROM cbo_generations
         WHERE brand_id = ?
         ORDER BY created_at DESC
         LIMIT ?`,
      )
      .all(brandId, limit)
    res.json({ items: rows })
  })

  router.get('/generations/:id', (req, res) => {
    const row = db.prepare('SELECT * FROM cbo_generations WHERE id = ?').get(req.params.id)
    if (!row) {
      res.status(404).json({ error: 'NOT_FOUND' })
      return
    }
    res.json(row)
  })

  router.post('/generations', (req, res) => {
    const body = req.body as Record<string, unknown>
    const id = (body.id as string) || randomUUID()
    const framework = body.framework as string
    if (!['A', 'B', 'C'].includes(framework)) {
      res.status(400).json({ error: 'INVALID_FRAMEWORK' })
      return
    }
    const required = ['target', 'context', 'insight', 'data'] as const
    for (const key of required) {
      if (typeof body[key] !== 'string' || !(body[key] as string).trim()) {
        res.status(400).json({ error: 'VALIDATION', field: key })
        return
      }
    }

    const wordCount = Number(body.wordCount ?? body.word_count ?? 800)
    const status = (body.status as string) || 'completed'
    const now = new Date().toISOString()
    const target = body.target as string
    const context = body.context as string
    const insight = body.insight as string
    const data = body.data as string

    db.prepare(
      `INSERT INTO cbo_generations (
        id, brand_id, framework, target, word_count, context, insight, data,
        output, model, status, error_message, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        output = excluded.output,
        model = excluded.model,
        status = excluded.status,
        error_message = excluded.error_message,
        updated_at = excluded.updated_at`,
    ).run(
      id,
      (body.brandId as string) || 'voyah',
      framework,
      target,
      wordCount,
      context,
      insight,
      data,
      (body.output as string) ?? null,
      (body.model as string) ?? null,
      status,
      (body.errorMessage as string) ?? null,
      (body.createdAt as string) ?? now,
      now,
    )

    const row = db.prepare('SELECT * FROM cbo_generations WHERE id = ?').get(id)
    res.status(201).json(row)
  })

  router.delete('/generations/:id', (req, res) => {
    const result = db.prepare('DELETE FROM cbo_generations WHERE id = ?').run(req.params.id) as {
      changes: number
    }
    if (!result.changes) {
      res.status(404).json({ error: 'NOT_FOUND' })
      return
    }
    res.status(204).end()
  })

  return router
}
