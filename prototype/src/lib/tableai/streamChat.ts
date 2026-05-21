import { resolveTableAiChatUrl, type TableAiSettings } from './settings'

export type StreamChatOptions = {
  settings: TableAiSettings
  system: string
  user: string
  maxTokens?: number
  onToken: (chunk: string) => void
  signal?: AbortSignal
}

async function readApiError(resp: Response): Promise<string> {
  const status = resp.status
  const text = await resp.text()
  try {
    const json = JSON.parse(text) as { error?: { message?: string }; message?: string }
    const msg = json.error?.message ?? json.message
    if (msg) return msg
  } catch {
    /* not JSON */
  }
  if (status === 400 && (text.includes('Bad Request') || text.includes('<html'))) {
    return (
      'HTTP 400 — /api 未连到 KiND API 服务。请先运行: cd server && PORT=8787 npm run dev ' +
      '(本机 8080 常被其他程序占用，开发默认用 8787)'
    )
  }
  if (status === 404) {
    return 'HTTP 404 — API 未启动或代理地址错误，请确认 server 在 :8787 运行'
  }
  return text.slice(0, 300) || `HTTP ${status}`
}

export async function streamTableAiChat({
  settings,
  system,
  user,
  maxTokens = 2500,
  onToken,
  signal,
}: StreamChatOptions): Promise<void> {
  if (!settings.apiKey.trim()) {
    throw new Error('MISSING_API_KEY')
  }

  const resp = await fetch(resolveTableAiChatUrl(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${settings.apiKey.trim()}`,
    },
    body: JSON.stringify({
      max_tokens: maxTokens,
      stream: true,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
    signal,
  })

  if (!resp.ok) {
    throw new Error(await readApiError(resp))
  }

  if (!resp.body) {
    throw new Error('NO_RESPONSE_BODY')
  }

  const reader = resp.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed.startsWith('data:')) continue
      const payload = trimmed.slice(5).trim()
      if (payload === '[DONE]') continue
      try {
        const json = JSON.parse(payload) as {
          choices?: { delta?: { content?: string } }[]
        }
        const text = json.choices?.[0]?.delta?.content
        if (text) onToken(text)
      } catch {
        /* skip malformed SSE chunk */
      }
    }
  }
}
