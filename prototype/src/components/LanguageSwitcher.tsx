import { useTranslation } from 'react-i18next'
import type { SupportedLanguage } from '../i18n'

const options: { code: SupportedLanguage; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
]

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const current = (i18n.language.split('-')[0] as SupportedLanguage) || 'en'

  return (
    <div
      className="inline-flex h-10 items-stretch border border-foreground shrink-0"
      role="group"
      aria-label={t('language.label')}
    >
      {options.map(({ code, label }) => {
        const active = current === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => void i18n.changeLanguage(code)}
            className={[
              'min-w-[52px] px-3 flex items-center justify-center text-micro leading-none transition-all duration-500',
              active ? 'bg-foreground text-background' : 'bg-background text-muted-foreground hover:text-accent',
            ].join(' ')}
            aria-pressed={active}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
