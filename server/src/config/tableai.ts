/** Model routing — managed by backend / ops (not exposed in UI). */
export const TABLEAI_MODEL_DEFAULT =
  process.env.TABLEAI_MODEL_DEFAULT?.trim() || 'claude-opus-4.6'

export const TABLEAI_MODEL_FALLBACK =
  process.env.TABLEAI_MODEL_FALLBACK?.trim() || 'chatgpt-5.5'

export function getTableAiModels(): { primary: string; fallback: string } {
  return {
    primary: TABLEAI_MODEL_DEFAULT,
    fallback: TABLEAI_MODEL_FALLBACK,
  }
}

export function shouldTryFallbackModel(status: number): boolean {
  return status === 429 || status === 502 || status === 503 || status >= 500
}
