import { useTranslation } from 'react-i18next'
import { stakeholderTiers } from '../data/playbook'
import { LuxuryCard } from './LuxuryCard'
import { Overline } from './Overline'

export function StakeholderMatrix({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation()

  return (
    <LuxuryCard className={compact ? '!p-6' : ''}>
      {!compact ? (
        <>
          <Overline className="mb-4">{t('stakeholders.title')}</Overline>
          <p className="text-sm text-muted-foreground mb-8">{t('stakeholders.subtitle')}</p>
        </>
      ) : null}
      <ul>
        {stakeholderTiers.map((row) => (
          <li
            key={row.tier}
            className="flex justify-between items-center py-4 border-t border-border first:border-t-0 transition-all duration-500 hover:pl-2 hover:border-l-2 hover:border-l-accent"
          >
            <div className="flex gap-4 items-center">
              <span className="text-micro text-muted-foreground w-6">{row.tier}</span>
              <span className="text-sm">{t(row.key)}</span>
            </div>
            <span
              className={`text-micro ${row.impact === 'critical' ? 'text-accent' : 'text-muted-foreground'}`}
            >
              {t(`stakeholders.impact.${row.impact}`)}
            </span>
          </li>
        ))}
      </ul>
    </LuxuryCard>
  )
}
