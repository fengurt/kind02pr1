/** Must match server `KIND_PRERS_SERVICE_ID` — used to detect proxy/port misconfiguration. */
export const KIND_PRERS_SERVICE_ID = 'kind-prers'

export type KindPrersHealth = {
  ok: boolean
  service: string
  serviceId?: string
  schemaVersion?: number
  database?: string
  tableaiConfigured?: boolean
  tableaiModels?: { primary: string; fallback: string }
}

export class ApiReachabilityError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ApiReachabilityError'
  }
}

export async function fetchKindPrersHealth(apiBase = ''): Promise<KindPrersHealth> {
  const res = await fetch(`${apiBase}/api/health`, {
    headers: { Accept: 'application/json' },
  })
  const text = await res.text()
  if (!res.ok) {
    const wrongService =
      res.status === 404 ||
      res.status === 400 ||
      text.includes('Bad Request') ||
      text.includes('File not found') ||
      text.includes('SimpleHTTP') ||
      text.includes('<html')
    throw new ApiReachabilityError(
      wrongService
        ? `HTTP ${res.status} — /api 未指向 KiND API（该端口可能是其他程序，如 python -m http.server）。请运行 ./scripts/check-stack.sh，或改 .env 中 API_PORT 后重启 dev-all`
        : `HTTP ${res.status}: ${text.slice(0, 200)}`,
    )
  }
  try {
    return JSON.parse(text) as KindPrersHealth
  } catch {
    throw new ApiReachabilityError(
      '/api/health 返回非 JSON，代理目标不是 KiND API 服务。请运行 ./scripts/check-stack.sh 自查。',
    )
  }
}

export async function assertKindPrersApi(apiBase = ''): Promise<KindPrersHealth> {
  const health = await fetchKindPrersHealth(apiBase)
  const id = health.serviceId ?? health.service
  if (!health.ok || id !== KIND_PRERS_SERVICE_ID) {
    throw new ApiReachabilityError(
      `API 身份不匹配（期望 ${KIND_PRERS_SERVICE_ID}，实际 ${id ?? 'unknown'}）。请检查 VITE_API_PROXY / API_PORT。`,
    )
  }
  return health
}
