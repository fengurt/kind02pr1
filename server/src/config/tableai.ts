/**
 * TableAI API routing (UI brand) → n1n OpenAI-compatible upstream (ops).
 * @see https://api.n1n.ai/v1 — verify model IDs in Model Plaza when upgrading.
 */

/** Default upstream when TABLEAI_BASE_URL is unset (n1n global gateway). */
export const TABLEAI_UPSTREAM_DEFAULT = 'https://api.n1n.ai/v1'

export const TABLEAI_MODEL_DEFAULT =
  process.env.TABLEAI_MODEL_DEFAULT?.trim() || 'claude-opus-4-6'

/** gpt-5.5-* may be responses-only on n1n; gpt-5-chat-latest verified on /chat/completions */
export const TABLEAI_MODEL_FALLBACK =
  process.env.TABLEAI_MODEL_FALLBACK?.trim() || 'gpt-5-chat-latest'

export function getTableAiModels(): { primary: string; fallback: string } {
  return {
    primary: TABLEAI_MODEL_DEFAULT,
    fallback: TABLEAI_MODEL_FALLBACK,
  }
}

export function resolveTableAiBaseUrl(): string {
  return (
    process.env.TABLEAI_BASE_URL?.trim() ||
    process.env.LLM_BASE_URL?.trim() ||
    TABLEAI_UPSTREAM_DEFAULT
  )
}

export function shouldTryFallbackModel(status: number): boolean {
  return status === 429 || status === 502 || status === 503 || status >= 500
}
