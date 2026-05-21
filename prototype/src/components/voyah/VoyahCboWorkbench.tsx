import { useCallback, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LuxuryButton } from '../LuxuryButton'
import { Overline } from '../Overline'
import { PortraitImage } from '../PortraitImage'
import {
  buildCboSystemPrompt,
  buildCboUserPrompt,
  cboFrameworkMeta,
  type CboFormInput,
} from '../../content/brands/voyah/cbo-prompts'
import type { VoyahFrameworkId } from '../../content/brands/voyah/skill.types'
import { loadTableAiSettings, type TableAiSettings } from '../../lib/tableai/settings'
import { persistCboGeneration } from '../../lib/api/cboHistory'
import { streamTableAiChat } from '../../lib/tableai/streamChat'
import { TableAiApiSettings } from './TableAiApiSettings'

const defaultForm: Omit<CboFormInput, 'framework'> = {
  target: '',
  wordCount: 800,
  context: '',
  insight: '',
  data: '',
}

export function VoyahCboWorkbench() {
  const { t } = useTranslation()
  const [framework, setFramework] = useState<VoyahFrameworkId>('A')
  const [form, setForm] = useState(defaultForm)
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [tableAi, setTableAi] = useState<TableAiSettings>(() => loadTableAiSettings())
  const [copied, setCopied] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  const wordCount = useMemo(() => output.replace(/\s/g, '').length, [output])

  const setField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
  }

  const validate = (): string | null => {
    if (!form.target.trim()) return t('voyahCbo.errors.target')
    if (!form.context.trim()) return t('voyahCbo.errors.context')
    if (!form.insight.trim()) return t('voyahCbo.errors.insight')
    if (!form.data.trim()) return t('voyahCbo.errors.data')
    if (!tableAi.apiKey.trim()) return t('voyahCbo.errors.apiKey')
    return null
  }

  const handleGenerate = useCallback(async () => {
    const err = validate()
    if (err) {
      setError(err)
      return
    }
    setError(null)
    setOutput('')
    setLoading(true)
    abortRef.current?.abort()
    abortRef.current = new AbortController()

    const input: CboFormInput = { framework, ...form }
    const system = buildCboSystemPrompt(framework)
    const user = buildCboUserPrompt(input)

    let fullText = ''
    try {
      await streamTableAiChat({
        settings: tableAi,
        system,
        user,
        maxTokens: Math.min(4096, Math.ceil(form.wordCount * 2.5)),
        signal: abortRef.current.signal,
        onToken: (chunk) => {
          fullText += chunk
          setOutput((prev) => prev + chunk)
        },
      })
      if (fullText.trim()) {
        void persistCboGeneration(input, fullText)
      }
    } catch (e) {
      if ((e as Error).name === 'AbortError') return
      const msg = e instanceof Error ? e.message : String(e)
      setError(msg === 'MISSING_API_KEY' ? t('voyahCbo.errors.apiKey') : msg)
    } finally {
      setLoading(false)
    }
  }, [framework, form, tableAi, t])

  const handleStop = () => {
    abortRef.current?.abort()
    setLoading(false)
  }

  const handleCopy = async () => {
    if (!output) return
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const hasKey = Boolean(tableAi.apiKey.trim())

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-6 mb-12 border-b border-border pb-8">
        <div className="flex items-center gap-6">
          <PortraitImage id="voyahCbo" alt="VOYAH CBO" variant="avatar" />
          <div>
            <p className="text-overline text-accent">{t('voyahCbo.status')}</p>
            <p className="font-serif text-xl mt-1">{t('voyahCbo.role')}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span
            className={`text-micro font-medium ${hasKey ? 'text-accent' : 'text-foreground'}`}
            title={hasKey ? t('voyahCbo.keyConfigured') : t('voyahCbo.keyMissing')}
          >
            {hasKey ? '● ' + t('voyahCbo.keyConfigured') : '○ ' + t('voyahCbo.keyMissing')}
          </span>
          <LuxuryButton variant="secondary" onClick={() => setSettingsOpen(true)}>
            {t('voyahCbo.openSettings')}
          </LuxuryButton>
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(320px,380px)_1fr] gap-0 border border-border min-h-[calc(100vh-280px)]">
        <aside className="border-b lg:border-b-0 lg:border-r border-border p-8 lg:p-10 space-y-10 overflow-y-auto max-h-[70vh] lg:max-h-none">
          <div>
            <Overline>{t('voyahCbo.frameworkSection')}</Overline>
            <div className="mt-6 space-y-3">
              {cboFrameworkMeta.map((fw) => (
                <button
                  key={fw.id}
                  type="button"
                  onClick={() => setFramework(fw.id)}
                  className={`w-full text-left border p-4 transition-colors duration-500 ${
                    framework === fw.id
                      ? 'border-accent bg-surface'
                      : 'border-border hover:border-accent/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 flex items-center justify-center bg-accent text-background text-micro font-sans">
                      {fw.id}
                    </span>
                    <span className="text-sm font-medium">{t(fw.titleKey)}</span>
                  </div>
                  <p className="mt-3 text-sm text-foreground pl-10 leading-relaxed">{t(fw.descKey)}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <Overline>{t('voyahCbo.inputsSection')}</Overline>

            <label className="block">
              <span className="text-sm">
                {t('voyahCbo.fields.target')}
                <span className="text-micro text-accent ml-2">{t('voyahCbo.required')}</span>
              </span>
              <input
                type="text"
                value={form.target}
                onChange={(e) => setField('target', e.target.value)}
                placeholder={t('voyahCbo.placeholders.target')}
                className="mt-2 w-full border border-border-strong bg-surface px-3 py-3 text-sm text-foreground outline-none focus:border-accent"
              />
            </label>

            <label className="block">
              <span className="text-sm">{t('voyahCbo.fields.wordCount')}</span>
              <select
                value={form.wordCount}
                onChange={(e) => setField('wordCount', Number(e.target.value))}
                className="mt-2 w-full border border-border-strong bg-surface px-3 py-3 text-sm text-foreground outline-none focus:border-accent"
              >
                {[400, 600, 800, 1000, 1200, 1500, 2000].map((n) => (
                  <option key={n} value={n}>
                    {n} {t('voyahCbo.wordsUnit')}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm">
                {t('voyahCbo.fields.context')}
                <span className="text-micro text-accent ml-2">{t('voyahCbo.required')}</span>
              </span>
              <p className="text-sm text-foreground/90 mt-1 leading-relaxed">{t('voyahCbo.hints.context')}</p>
              <textarea
                rows={3}
                value={form.context}
                onChange={(e) => setField('context', e.target.value)}
                placeholder={t('voyahCbo.placeholders.context')}
                className="mt-2 w-full border border-border-strong bg-surface p-4 text-sm text-foreground outline-none focus:border-accent resize-y min-h-[80px]"
              />
            </label>

            <label className="block">
              <span className="text-sm">
                {t('voyahCbo.fields.insight')}
                <span className="text-micro text-accent ml-2">{t('voyahCbo.required')}</span>
              </span>
              <p className="text-sm text-foreground/90 mt-1 leading-relaxed">{t('voyahCbo.hints.insight')}</p>
              <textarea
                rows={3}
                value={form.insight}
                onChange={(e) => setField('insight', e.target.value)}
                placeholder={t('voyahCbo.placeholders.insight')}
                className="mt-2 w-full border border-border-strong bg-surface p-4 text-sm text-foreground outline-none focus:border-accent resize-y min-h-[80px]"
              />
            </label>

            <label className="block">
              <span className="text-sm">
                {t('voyahCbo.fields.data')}
                <span className="text-micro text-accent ml-2">{t('voyahCbo.required')}</span>
              </span>
              <p className="text-sm text-foreground/90 mt-1 leading-relaxed">{t('voyahCbo.hints.data')}</p>
              <textarea
                rows={4}
                value={form.data}
                onChange={(e) => setField('data', e.target.value)}
                placeholder={t('voyahCbo.placeholders.data')}
                className="mt-2 w-full border border-border-strong bg-surface p-4 text-sm text-foreground outline-none focus:border-accent resize-y min-h-[100px]"
              />
            </label>
          </div>

          {error ? (
            <p className="text-sm text-red-700 border-l-2 border-red-700 pl-4" role="alert">
              {error}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 pt-2">
            <LuxuryButton
              variant="primary"
              className="w-full"
              disabled={loading}
              onClick={handleGenerate}
            >
              {loading ? t('voyahCbo.generating') : t('voyahCbo.generate')}
            </LuxuryButton>
            {loading ? (
              <LuxuryButton variant="secondary" className="w-full" onClick={handleStop}>
                {t('voyahCbo.stop')}
              </LuxuryButton>
            ) : null}
          </div>
        </aside>

        <section className="flex flex-col min-h-[400px] lg:min-h-0">
          <div className="flex flex-wrap items-center justify-between gap-4 px-8 py-6 border-b border-border bg-surface">
            <Overline>{t('voyahCbo.outputTitle')}</Overline>
            <div className="flex items-center gap-6">
              <span className="text-sm text-foreground font-medium">
                {t('voyahCbo.charCount', { count: wordCount })}
              </span>
              <LuxuryButton variant="secondary" disabled={!output} onClick={handleCopy}>
                {copied ? t('voyahCbo.copied') : t('voyahCbo.copy')}
              </LuxuryButton>
            </div>
          </div>
          <div className="flex-1 p-8 lg:p-12 overflow-y-auto">
            {loading && !output ? (
              <div className="space-y-4 page-enter">
                <div className="h-px w-full bg-border overflow-hidden">
                  <div className="h-full w-1/3 bg-accent animate-[shimmer_1.2s_ease-in-out_infinite]" />
                </div>
                <p className="font-serif text-lg text-foreground/90 italic">{t('voyahCbo.loadingHint')}</p>
              </div>
            ) : output ? (
              <article className="font-serif text-lg leading-relaxed whitespace-pre-wrap page-enter">
                {output}
              </article>
            ) : (
              <p className="font-serif text-xl text-foreground/85 italic max-w-md">
                {t('voyahCbo.outputEmpty')}
              </p>
            )}
          </div>
        </section>
      </div>

      <TableAiApiSettings
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onSaved={(s) => setTableAi(s)}
      />
    </>
  )
}
