import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { prExcellenceLoop, playbookStepIndex, type PlaybookId } from '../data/playbook'
import { Overline } from './Overline'
import { LuxuryCard } from './LuxuryCard'

const stepRoutes: Record<string, string> = {
  detect: '/intelligence',
  frame: '/methodology',
  formulate: '/brand-voice',
  clear: '/workflow',
  deploy: '/crisis',
}

export function PlaybookStepper({ playbookId }: { playbookId: PlaybookId }) {
  const { t } = useTranslation()
  const activeIndex = playbookStepIndex[playbookId]

  return (
    <LuxuryCard featured className="mb-16 md:mb-24 page-enter">
      <Overline className="mb-4">{t('playbook.title')}</Overline>
      <p className="text-sm text-muted-foreground mb-10 max-w-2xl">{t('playbook.subtitle')}</p>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-border">
        {prExcellenceLoop.map((step, index) => {
          const isActive = index === activeIndex
          const isPast = index < activeIndex
          return (
            <Link
              key={step.id}
              to={stepRoutes[step.id]}
              className={[
                'p-5 md:p-6 bg-background transition-all duration-700 min-h-[120px] flex flex-col justify-between group',
                isActive ? 'bg-muted' : 'hover:bg-muted/60',
              ].join(' ')}
            >
              <span className="text-micro text-muted-foreground">
                {isPast ? '✓' : String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <span
                  className={`text-overline block mb-2 transition-colors duration-500 ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-accent'}`}
                >
                  {t(step.labelKey)}
                </span>
                <span className="text-xs text-muted-foreground leading-relaxed hidden md:block">
                  {t(step.descKey)}
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </LuxuryCard>
  )
}
