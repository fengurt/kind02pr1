import { Router } from 'express'
import {
  getTableAiModels,
  shouldTryFallbackModel,
  TABLEAI_MODEL_DEFAULT,
  TABLEAI_MODEL_FALLBACK,
} from '../config/tableai.js'

function resolveLlmUpstream(): string | null {
  const base = (process.env.TABLEAI_BASE_URL ?? process.env.LLM_BASE_URL ?? '').trim()
  if (!base) return null
  return `${base.replace(/\/$/, '')}/chat/completions`
}

function buildUpstreamBody(
  clientBody: Record<string, unknown>,
  model: string,
): Record<string, unknown> {
  const { model: _ignored, ...rest } = clientBody
  return { ...rest, model }
}

async function callUpstream(
  upstream: string,
  auth: string,
  body: Record<string, unknown>,
): Promise<Response> {
  return fetch(upstream, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: auth,
    },
    body: JSON.stringify(body),
  })
}

export function llmProxyRouter(): Router {
  const router = Router()

  router.get('/models', (_req, res) => {
    const { primary, fallback } = getTableAiModels()
    res.json({ primary, fallback, clientSelectable: false })
  })

  router.post('/chat/completions', async (req, res) => {
    const serverKey = (
      process.env.TABLEAI_API_KEY ?? process.env.LLM_API_KEY ?? ''
    ).trim()
    const headerAuth = req.headers.authorization
    const auth = serverKey ? `Bearer ${serverKey}` : headerAuth

    if (!auth) {
      res.status(401).json({
        error: {
          message:
            'TableAI API key not configured on server. Contact your administrator or provide Authorization header.',
        },
      })
      return
    }

    const upstream = resolveLlmUpstream()
    if (!upstream) {
      res.status(503).json({
        error: { message: 'TableAI gateway not configured. Contact your administrator.' },
      })
      return
    }

    const clientBody = (req.body ?? {}) as Record<string, unknown>
    const { primary, fallback } = getTableAiModels()
    const wantsStream = Boolean(clientBody.stream)

    try {
      let upstreamResp = await callUpstream(
        upstream,
        auth,
        buildUpstreamBody(clientBody, primary),
      )

      if (
        !upstreamResp.ok &&
        shouldTryFallbackModel(upstreamResp.status) &&
        fallback &&
        fallback !== primary
      ) {
        upstreamResp = await callUpstream(
          upstream,
          auth,
          buildUpstreamBody(clientBody, fallback),
        )
      }

      res.status(upstreamResp.status)
      const ct = upstreamResp.headers.get('content-type')
      if (ct) res.setHeader('Content-Type', ct)

      if (!upstreamResp.body) {
        res.send(await upstreamResp.text())
        return
      }

      if (wantsStream) {
        res.setHeader('Cache-Control', 'no-cache')
        res.setHeader('Connection', 'keep-alive')
        const reader = upstreamResp.body.getReader()
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          res.write(value)
        }
        res.end()
        return
      }

      res.send(await upstreamResp.text())
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Upstream error'
      res.status(502).json({ error: { message } })
    }
  })

  return router
}
