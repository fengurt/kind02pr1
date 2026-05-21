import { useTranslation } from 'react-i18next'
import { LuxuryCard } from './LuxuryCard'
import { Overline } from './Overline'
import { LuxuryButton } from './LuxuryButton'

export function MandateBanner() {
  const { t } = useTranslation()

  return (
    <LuxuryCard featured className="mb-16 md:mb-24 page-enter">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Overline>{t('brand.mandate')}</Overline>
          <h2 className="font-serif text-3xl md:text-4xl mt-6 leading-tight">{t('brand.mandateTitle')}</h2>
          <p className="mt-6 text-sm text-muted-foreground flex items-center gap-3">
            <span className="w-2 h-2 bg-crisis shrink-0" aria-hidden />
            {t('command.mandateStatus')}
          </p>
        </div>
        <div className="lg:col-span-5 flex flex-col justify-end border-t lg:border-t-0 lg:border-l border-border lg:pl-12 pt-10 lg:pt-0">
          <p className="text-overline text-muted-foreground mb-2">{t('command.nextAction')}</p>
          <p className="text-sm leading-relaxed mb-8">{t('command.nextActionDesc')}</p>
          <LuxuryButton variant="link" to="/brand-voice">
            {t('command.goTo')} →
          </LuxuryButton>
        </div>
        <div className="lg:col-span-12 lg:col-start-9 lg:col-span-4 flex items-end justify-between border-t border-border pt-10">
          <div>
            <p className="text-micro text-muted-foreground mb-2">{t('command.readiness')}</p>
            <p className="font-serif text-5xl md:text-6xl leading-none">{t('command.readinessScore')}</p>
          </div>
        </div>
      </div>
    </LuxuryCard>
  )
}
