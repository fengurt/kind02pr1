import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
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
import { pickRandomCboLuck } from '../../content/brands/voyah/cbo-scenarios'
import type { VoyahFrameworkId } from '../../content/brands/voyah/skill.types'
import { loadTableAiSettings, type TableAiSettings } from '../../lib/tableai/settings'
import { assertKindPrersApi, ApiReachabilityError } from '../../lib/api/kind-prers-api'
import { persistCboGeneration } from '../../lib/api/cboHistory'
import { streamTableAiChat } from '../../lib/tableai/streamChat'
import { TableAiApiSettings } from './TableAiApiSettings'

const emptyForm: Omit<CboFormInput, 'framework'> = {
  target: '',
  wordCount: 800,
  context: '',
  insight: '',
  data: '',
}

const inputClass =
  'cbo-input mt-2 w-full px-3 py-3 text-sm outline-none focus:border-accent transition-colors duration-300'

export function VoyahCboWorkbench() {
  const { t } = useTranslation()
  const [framework, setFramework] = useState<VoyahFrameworkId>('A')
  const [form, setForm] = useState(emptyForm)
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [tableAi, setTableAi] = useState<TableAiSettings>(() => loadTableAiSettings())
  const [copied, setCopied] = useState(false)
  const [apiReachable, setApiReachable] = useState<boolean | null>(null)
  const [apiReachError, setApiReachError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    let cancelled = false
    assertKindPrersApi()
      .then(() => {
        if (!cancelled) {
          setApiReachable(true)
          setApiReachError(null)
        }
      })
      .catch((e: unknown) => {
        if (cancelled) return
        setApiReachable(false)
        const msg =
          e instanceof ApiReachabilityError
            ? e.message
            : e instanceof Error
              ? e.message
              : 'API 不可达'
        setApiReachError(msg)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const wordCount = useMemo(() => output.replace(/\s/g, '').length, [output])

  const setField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
  }

  const handleTryLuck = () => {
    const luck = pickRandomCboLuck()
    setFramework(luck.framework)
    setForm(luck.form)
    setError(null)
  }

  const validate = (): string | null => {
    if (!tableAi.apiKey.trim()) return t('voyahCbo.errors.apiKey')
    return null
  }

  const handleGenerate = useCallback(async () => {
    if (apiReachable === false) {
      setError(apiReachError ?? t('voyahCbo.errors.apiUnreachable'))
      return
    }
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
  }, [apiReachable, apiReachError, framework, form, tableAi, t])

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
    <div className="cbo-workbench">
      <div className="flex flex-wrap items-center justify-between gap-6 mb-12 border-b border-border-strong pb-8">
        <div className="flex items-center gap-6">
          <PortraitImage id="voyahCbo" alt="VOYAH CBO" variant="avatar" />
          <div>
            <p className="text-overline text-accent font-semibold">{t('voyahCbo.status')}</p>
            <p className="font-serif text-xl mt-1 text-foreground font-medium">{t('voyahCbo.role')}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span
            className={`text-sm font-semibold ${hasKey ? 'text-accent' : 'text-foreground'}`}
            title={hasKey ? t('voyahCbo.keyConfigured') : t('voyahCbo.keyMissing')}
          >
            {hasKey ? '● ' + t('voyahCbo.keyConfigured') : '○ ' + t('voyahCbo.keyMissing')}
          </span>
          <LuxuryButton variant="secondary" onClick={() => setSettingsOpen(true)}>
            {t('voyahCbo.openSettings')}
          </LuxuryButton>
        </div>
      </div>

      {apiReachable === false && apiReachError ? (
        <div
          className="mb-8 border-2 border-red-700 bg-red-50 px-5 py-4 text-sm text-red-950"
          role="alert"
        >
          <p className="font-semibold">{t('voyahCbo.apiUnreachableTitle')}</p>
          <p className="mt-2 leading-relaxed">{apiReachError}</p>
          <p className="mt-3 text-xs font-mono text-red-900">./scripts/check-stack.sh</p>
        </div>
      ) : null}

      <div className="grid lg:grid-cols-[minmax(320px,380px)_1fr] gap-0 border-2 border-border-strong min-h-[calc(100vh-280px)] bg-white shadow-[var(--shadow-card)]">
        <aside className="cbo-panel border-b lg:border-b-0 lg:border-r p-8 lg:p-10 space-y-10 overflow-y-auto max-h-[70vh] lg:max-h-none">
          <div>
            <Overline>{t('voyahCbo.frameworkSection')}</Overline>
            <div className="mt-6 space-y-3">
              {cboFrameworkMeta.map((fw) => (
                <button
                  key={fw.id}
                  type="button"
                  data-active={framework === fw.id}
                  onClick={() => setFramework(fw.id)}
                  className="cbo-fw-btn w-full text-left border p-4 transition-colors duration-300 hover:border-accent"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 shrink-0 flex items-center justify-center bg-accent text-white text-xs font-bold">
                      {fw.id}
                    </span>
                    <span className="cbo-fw-title text-sm">{t(fw.titleKey)}</span>
                  </div>
                  <p className="mt-3 text-sm cbo-hint pl-10">{t(fw.descKey)}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <Overline>{t('voyahCbo.inputsSection')}</Overline>

            <label className="block">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="cbo-label">{t('voyahCbo.fields.target')}</span>
                <LuxuryButton
                  type="button"
                  variant="secondary"
                  className="!py-1.5 !px-3 !text-xs shrink-0"
                  onClick={handleTryLuck}
                >
                  {t('voyahCbo.tryLuck')}
                </LuxuryButton>
              </div>
              <input
                type="text"
                value={form.target}
                onChange={(e) => setField('target', e.target.value)}
                placeholder={t('voyahCbo.placeholders.target')}
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="cbo-label">{t('voyahCbo.fields.wordCount')}</span>
              <select
                value={form.wordCount}
                onChange={(e) => setField('wordCount', Number(e.target.value))}
                className={inputClass}
              >
                {[400, 600, 800, 1000, 1200, 1500, 2000].map((n) => (
                  <option key={n} value={n}>
                    {n} {t('voyahCbo.wordsUnit')}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="cbo-label">{t('voyahCbo.fields.context')}</span>
              <p className="cbo-hint mt-1">{t('voyahCbo.hints.context')}</p>
              <textarea
                rows={3}
                value={form.context}
                onChange={(e) => setField('context', e.target.value)}
                placeholder={t('voyahCbo.placeholders.context')}
                className={`${inputClass} resize-y min-h-[88px] p-4`}
              />
            </label>

            <label className="block">
              <span className="cbo-label">{t('voyahCbo.fields.insight')}</span>
              <p className="cbo-hint mt-1">{t('voyahCbo.hints.insight')}</p>
              <textarea
                rows={3}
                value={form.insight}
                onChange={(e) => setField('insight', e.target.value)}
                placeholder={t('voyahCbo.placeholders.insight')}
                className={`${inputClass} resize-y min-h-[88px] p-4`}
              />
            </label>

            <label className="block">
              <span className="cbo-label">{t('voyahCbo.fields.data')}</span>
              <p className="cbo-hint mt-1">{t('voyahCbo.hints.data')}</p>
              <textarea
                rows={4}
                value={form.data}
                onChange={(e) => setField('data', e.target.value)}
                placeholder={t('voyahCbo.placeholders.data')}
                className={`${inputClass} resize-y min-h-[104px] p-4`}
              />
            </label>
          </div>

          {error ? (
            <p className="text-sm font-medium text-red-800 bg-red-50 border border-red-200 px-4 py-3" role="alert">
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

        <section className="flex flex-col min-h-[400px] lg:min-h-0 cbo-panel">
          <div className="flex flex-wrap items-center justify-between gap-4 px-8 py-6 border-b border-border-strong bg-[#fff9eb]">
            <Overline>{t('voyahCbo.outputTitle')}</Overline>
            <div className="flex items-center gap-6">
              <span className="text-sm font-semibold text-foreground">
                {t('voyahCbo.charCount', { count: wordCount })}
              </span>
              <LuxuryButton variant="secondary" disabled={!output} onClick={handleCopy}>
                {copied ? t('voyahCbo.copied') : t('voyahCbo.copy')}
              </LuxuryButton>
            </div>
          </div>
          <div className="cbo-output-body flex-1 p-8 lg:p-12 overflow-y-auto">
            {loading && !output ? (
              <div className="space-y-4 page-enter">
                <div className="h-1 w-full bg-border overflow-hidden">
                  <div className="h-full w-1/3 bg-accent animate-[shimmer_1.2s_ease-in-out_infinite]" />
                </div>
                <p className="font-serif text-lg text-foreground italic">{t('voyahCbo.loadingHint')}</p>
              </div>
            ) : output ? (
              <article className="cbo-output-draft font-serif whitespace-pre-wrap page-enter">
                {output}
              </article>
            ) : (
              <p className="font-serif text-xl cbo-empty italic max-w-md">{t('voyahCbo.outputEmpty')}</p>
            )}
          </div>
        </section>
      </div>

      <TableAiApiSettings
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onSaved={(s) => setTableAi(s)}
      />
    </div>
  )
}
