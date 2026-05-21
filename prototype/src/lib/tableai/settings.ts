export type TableAiSettings = {
  apiKey: string
}

const STORAGE_KEY = 'kind-prers-tableai-settings'
const LEGACY_STORAGE_KEY = 'kind-prers-n1n-settings'

export function loadTableAiSettings(): TableAiSettings {
  try {
    let raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      raw = localStorage.getItem(LEGACY_STORAGE_KEY)
      if (raw) {
        const legacy = JSON.parse(raw) as { apiKey?: string }
        const migrated = { apiKey: legacy.apiKey ?? '' }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated))
        localStorage.removeItem(LEGACY_STORAGE_KEY)
        return migrated
      }
    }
    if (!raw) return { apiKey: '' }
    const parsed = JSON.parse(raw) as Partial<TableAiSettings>
    return { apiKey: parsed.apiKey ?? '' }
  } catch {
    return { apiKey: '' }
  }
}

export function saveTableAiSettings(settings: TableAiSettings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ apiKey: settings.apiKey }))
}

export function resolveTableAiChatUrl(): string {
  return '/api/llm/chat/completions'
}
