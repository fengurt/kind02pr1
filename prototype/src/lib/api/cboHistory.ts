import type { CboFormInput } from '../../content/brands/voyah/cbo-prompts'

export async function persistCboGeneration(
  input: CboFormInput,
  output: string,
  model?: string,
): Promise<void> {
  try {
    await fetch('/api/voyah/cbo/generations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        brandId: 'voyah',
        framework: input.framework,
        target: input.target,
        wordCount: input.wordCount,
        context: input.context,
        insight: input.insight,
        data: input.data,
        output,
        model: model ?? null,
        status: 'completed',
      }),
    })
  } catch {
    /* API optional in static-only dev */
  }
}
