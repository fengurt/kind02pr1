import { resolveTableAiChatUrl, type TableAiSettings } from './settings'

export type StreamChatOptions = {
  settings: TableAiSettings
  system: string
  user: string
  maxTokens?: number
  onToken: (chunk: string) => void
  signal?: AbortSignal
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
    let message = `HTTP ${resp.status}`
    try {
      const err = (await resp.json()) as { error?: { message?: string } }
      message = err.error?.message ?? message
    } catch {
      /* ignore */
    }
    throw new Error(message)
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
