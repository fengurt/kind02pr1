import { useTranslation } from 'react-i18next'
import { PlaybookStepper } from '../components/PlaybookStepper'
import { PageHeader } from '../components/PageHeader'
import { StakeholderMatrix } from '../components/StakeholderMatrix'
import { LuxuryCard } from '../components/LuxuryCard'
import { LuxuryButton } from '../components/LuxuryButton'

export function CrisisPage() {
  const { t } = useTranslation()
  const feedKeys = ['item1', 'item2', 'item3'] as const
  const checklistKeys = ['triage', 'stakeholders', 'holding', 'approval'] as const

  return (
    <>
      <PageHeader
        overline={t('nav.crisisCenter')}
        title={t('crisis.title')}
        subtitle={t('crisis.subtitle')}
        badge={t('crisis.defcon')}
        actions={<LuxuryButton variant="primary">{t('crisis.draftStatement')}</LuxuryButton>}
      />
      <PlaybookStepper playbookId="crisis" />

      <section className="bg-foreground text-background px-8 md:px-16 py-12 md:py-16 mb-16 md:mb-24 -mx-8 md:-mx-16 page-enter">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="text-micro text-background/60 flex items-center gap-3">
              <span className="h-px w-8 bg-background/40" aria-hidden />
              {t('crisis.goldenHour')}
            </p>
            <h2 className="font-serif text-3xl md:text-5xl mt-6 leading-tight">{t('crisis.incident')}</h2>
            <p className="text-sm text-background/70 mt-4">{t('crisis.timeRemaining')}</p>
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-12 gap-12 md:gap-16">
        <div className="lg:col-span-8 space-y-12">
          <LuxuryCard>
            <div className="flex justify-between items-start border-b border-border pb-6 mb-8">
              <p className="text-overline">{t('crisis.sentimentIndex')}</p>
              <span className="font-serif text-2xl text-crisis">−42.8%</span>
            </div>
            <div className="h-48 bg-muted relative">
              <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-crisis/20" style={{ clipPath: 'polygon(0 40%, 100% 95%, 100% 100%, 0 100%)' }} />
            </div>
          </LuxuryCard>

          <LuxuryCard>
            <p className="text-overline mb-8">{t('crisis.liveFeed')}</p>
            <ul>
              {feedKeys.map((key, i) => (
                <li key={key} className="py-5 border-t border-border text-sm flex gap-6 transition-all duration-500 hover:pl-4 hover:border-l-accent">
                  <span className="text-micro text-accent">{String(i + 1).padStart(2, '0')}</span>
                  {t(`crisis.feedItems.${key}`)}
                </li>
              ))}
            </ul>
          </LuxuryCard>
        </div>

        <aside className="lg:col-span-4 space-y-12">
          <StakeholderMatrix compact />
          <LuxuryCard featured>
            <p className="text-overline mb-6">{t('crisis.recommendedActions')}</p>
            <ul className="space-y-3 mb-8">
              {checklistKeys.map((key) => (
                <li key={key} className="text-sm flex gap-3 text-muted-foreground">
                  <span className="text-accent">—</span>
                  {t(`crisis.checklist.${key}`)}
                </li>
              ))}
            </ul>
            {[t('crisis.draftStatement'), t('crisis.escalateLegal'), t('crisis.pauseCampaigns')].map((label) => (
              <LuxuryButton key={label} variant="secondary" className="w-full mb-3 !text-foreground">
                {label}
              </LuxuryButton>
            ))}
          </LuxuryCard>
        </aside>
      </div>
    </>
  )
}
