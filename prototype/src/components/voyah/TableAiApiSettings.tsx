import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { LuxuryButton } from '../LuxuryButton'
import {
  loadTableAiSettings,
  saveTableAiSettings,
  type TableAiSettings,
} from '../../lib/tableai/settings'

type Props = {
  open: boolean
  onClose: () => void
  onSaved?: (settings: TableAiSettings) => void
}

export function TableAiApiSettings({ open, onClose, onSaved }: Props) {
  const { t } = useTranslation()
  const [apiKey, setApiKey] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (open) setApiKey(loadTableAiSettings().apiKey)
  }, [open])

  if (!open) return null

  const handleSave = () => {
    const next = { apiKey }
    saveTableAiSettings(next)
    onSaved?.(next)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tableai-settings-title"
    >
      <div className="w-full max-w-md bg-background border-2 border-border-strong shadow-[0_24px_64px_rgba(0,0,0,0.18)] p-8">
        <h2
          id="tableai-settings-title"
          className="font-serif text-2xl text-foreground"
        >
          {t('voyahCbo.settings.title')}
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">{t('voyahCbo.settings.contactAdmin')}</p>

        <label className="block mt-8">
          <span className="text-overline text-foreground">{t('voyahCbo.settings.apiKey')}</span>
          <input
            type="password"
            autoComplete="off"
            placeholder={t('voyahCbo.settings.apiKeyPlaceholder')}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="mt-3 w-full border border-border-strong bg-surface py-3 px-3 text-sm text-foreground outline-none focus:border-accent"
          />
        </label>

        <div className="mt-8 flex gap-3">
          <LuxuryButton variant="primary" className="flex-1" onClick={handleSave}>
            {saved ? t('voyahCbo.settings.saved') : t('voyahCbo.settings.save')}
          </LuxuryButton>
          <LuxuryButton variant="secondary" onClick={onClose}>
            {t('voyahCbo.settings.close')}
          </LuxuryButton>
        </div>
      </div>
    </div>
  )
}
