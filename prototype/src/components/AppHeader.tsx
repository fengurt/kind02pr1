import { useTranslation } from 'react-i18next'
import { BrandMark } from './BrandMark'
import { LanguageSwitcher } from './LanguageSwitcher'

/**
 * Single viewport-top bar. Mobile: brand + language. Desktop: mandate strip over main column.
 */
export function AppHeader({ variant = 'mobile' }: { variant?: 'mobile' | 'desktop' }) {
  const { t } = useTranslation()

  if (variant === 'desktop') {
    return (
      <header className="hidden lg:flex sticky top-0 z-[60] h-topbar shrink-0 items-center gap-8 border-b border-border bg-background/95 backdrop-blur-md">
        <p className="text-micro text-muted-foreground truncate max-w-lg">{t('command.mandateStatus')}</p>
        <div className="ml-auto shrink-0">
          <LanguageSwitcher />
        </div>
      </header>
    )
  }

  return (
    <header className="lg:hidden sticky top-0 z-[70] h-topbar shrink-0 flex items-center justify-between gap-4 border-b border-border bg-background/95 backdrop-blur-md px-8">
      <BrandMark size="sm" />
      <div className="shrink-0">
        <LanguageSwitcher />
      </div>
    </header>
  )
}
