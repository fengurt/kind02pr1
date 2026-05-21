#!/usr/bin/env node
/**
 * TableAI / n1n upstream smoke test (ops).
 * Usage:
 *   export TABLEAI_API_KEY=sk-...   # never commit
 *   node scripts/test-tableai-api.mjs
 * Or: TABLEAI_API_KEY=sk-... node scripts/test-tableai-api.mjs
 */
import { readFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')

function loadDotEnv() {
  const envPath = resolve(root, '.env')
  if (!existsSync(envPath)) return
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const t = line.trim()
    if (!t || t.startsWith('#')) continue
    const i = t.indexOf('=')
    if (i < 0) continue
    const k = t.slice(0, i).trim()
    const v = t.slice(i + 1).trim()
    if (!process.env[k]) process.env[k] = v
  }
}

loadDotEnv()

const key = process.env.TABLEAI_API_KEY?.trim()
const base = (process.env.TABLEAI_BASE_URL || 'https://api.n1n.ai/v1').replace(/\/$/, '')
const primary = process.env.TABLEAI_MODEL_DEFAULT || 'claude-opus-4-6'
const fallback = process.env.TABLEAI_MODEL_FALLBACK || 'gpt-5-chat-latest'

if (!key) {
  console.error('Set TABLEAI_API_KEY in environment or .env (do not commit).')
  process.exit(1)
}

const mask = (s) => (s.length < 8 ? '***' : `${s.slice(0, 4)}…${s.slice(-4)}`)

async function chat(model) {
  const res = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model,
      max_tokens: 24,
      messages: [{ role: 'user', content: 'Reply with exactly: OK' }],
    }),
  })
  const text = await res.text()
  let json
  try {
    json = JSON.parse(text)
  } catch {
    return { model, ok: false, status: res.status, error: text.slice(0, 200) }
  }
  const content = json.choices?.[0]?.message?.content
  return {
    model,
    ok: res.ok && Boolean(content),
    status: res.status,
    content: content?.slice(0, 80),
    error: json.error?.message,
  }
}

console.log('TableAI smoke test')
console.log('  base:', base)
console.log('  key:', mask(key))
console.log('  primary:', primary)
console.log('  fallback:', fallback)
console.log('')

const modelsRes = await fetch(`${base}/models`, {
  headers: { Authorization: `Bearer ${key}` },
})
console.log('GET /models:', modelsRes.status, modelsRes.ok ? 'OK' : 'FAIL')

for (const model of [primary, fallback]) {
  const r = await chat(model)
  console.log(`POST /chat/completions [${model}]:`, r.ok ? 'OK' : 'FAIL', r.status)
  if (r.content) console.log('  content:', r.content)
  if (r.error) console.log('  error:', r.error)
}

const proxyPort = process.env.TEST_PROXY_PORT
if (proxyPort) {
  console.log('\nProxy test :' + proxyPort)
  const res = await fetch(`http://127.0.0.1:${proxyPort}/api/llm/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      max_tokens: 20,
      messages: [{ role: 'user', content: 'Say OK' }],
    }),
  })
  const j = await res.json()
  console.log('  status:', res.status, 'model:', j.model, 'content:', j.choices?.[0]?.message?.content)
}

console.log('\nDone.')
