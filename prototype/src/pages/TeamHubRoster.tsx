import { useTranslation } from 'react-i18next'
import type { PortraitId } from '../data/portraits'
import { LuxuryCard } from '../components/LuxuryCard'
import { LuxuryButton } from '../components/LuxuryButton'
import { PortraitImage } from '../components/PortraitImage'

const agents: { portraitId: PortraitId; nameKey: string; roleKey: string; badgeKey: string; taskKey: string; actionKey: string; crisis?: boolean }[] = [
  { portraitId: 'aria', nameKey: 'teamHub.agents.aria.name', roleKey: 'teamHub.agents.aria.role', badgeKey: 'teamHub.agents.aria.tier', taskKey: 'teamHub.agents.aria.task', actionKey: 'actions.intervene', crisis: true },
  { portraitId: 'bastian', nameKey: 'teamHub.agents.bastian.name', roleKey: 'teamHub.agents.bastian.role', badgeKey: 'teamHub.agents.bastian.badge', taskKey: 'teamHub.agents.bastian.task', actionKey: 'actions.reviewWork' },
  { portraitId: 'chloe', nameKey: 'teamHub.agents.chloe.name', roleKey: 'teamHub.agents.chloe.role', badgeKey: 'teamHub.agents.chloe.badge', taskKey: 'teamHub.agents.chloe.task', actionKey: 'actions.viewLogs' },
]

export function TeamHubRoster() {
  const { t } = useTranslation()

  return (
    <section className="page-enter pb-24">
      <div className="grid md:grid-cols-12 gap-12 md:gap-16 mb-16">
        <LuxuryCard className="md:col-span-12">
          <div className="grid md:grid-cols-3 gap-12">
            <Metric label={t('teamHub.globalSentiment')} value="94.2" meta={t('teamHub.sentimentDelta')} highlight />
            <Metric label={t('teamHub.avgResponse')} value="1.4s" meta={t('teamHub.responseTarget')} />
            <div>
              <p className="text-micro text-muted-foreground mb-4">{t('teamHub.activeOperations')}</p>
              <Op label={t('teamHub.crisisMitigation')} val={t('teamHub.active', { count: 1 })} urgent />
              <Op label={t('teamHub.contentGeneration')} val={t('teamHub.active', { count: 14 })} />
              <Op label={t('teamHub.mediaMonitoring')} val={t('teamHub.infinite')} />
            </div>
          </div>
        </LuxuryCard>
      </div>

      <div className="grid md:grid-cols-12 gap-12">
        {agents.map((agent) => (
          <Agent
            key={agent.portraitId}
            portraitId={agent.portraitId}
            crisis={agent.crisis}
            name={t(agent.nameKey)}
            role={t(agent.roleKey)}
            badge={t(agent.badgeKey)}
            task={t(agent.taskKey)}
            action={t(agent.actionKey)}
            className="md:col-span-4"
          />
        ))}
      </div>
    </section>
  )
}

function Metric({ label, value, meta, highlight }: { label: string; value: string; meta: string; highlight?: boolean }) {
  return (
    <div>
      <p className="text-micro text-muted-foreground mb-3">{label}</p>
      <p className="font-serif text-4xl md:text-5xl leading-none">{value}</p>
      <p className={`text-micro mt-2 ${highlight ? 'text-accent' : 'text-muted-foreground'}`}>{meta}</p>
    </div>
  )
}

function Op({ label, val, urgent }: { label: string; val: string; urgent?: boolean }) {
  return (
    <div className="flex justify-between py-2 border-b border-border text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={urgent ? 'text-accent' : 'text-foreground'}>{val}</span>
    </div>
  )
}

function Agent({
  portraitId,
  crisis,
  name,
  role,
  badge,
  task,
  action,
  className = '',
}: {
  portraitId: PortraitId
  crisis?: boolean
  name: string
  role: string
  badge: string
  task: string
  action: string
  className?: string
}) {
  const { t } = useTranslation()
  return (
    <LuxuryCard featured={crisis} className={`group ${className}`} as="article">
      {crisis ? <p className="text-micro text-crisis mb-4">{t('teamHub.crisisBanner')}</p> : null}
      <div className="aspect-[3/4] overflow-hidden mb-8 -mx-4 md:-mx-6 mt-2">
        <PortraitImage id={portraitId} alt={name} variant="editorial" />
      </div>
      <p className="text-micro text-muted-foreground mb-2">{badge}</p>
      <h3 className="font-serif text-2xl">{name}</h3>
      <p className="text-micro text-muted-foreground mt-1 mb-6">{role}</p>
      <p className="text-xs text-muted-foreground mb-2">{t('teamHub.currentTask')}</p>
      <p className="text-sm leading-relaxed mb-8">{task}</p>
      <LuxuryButton variant="ghost">{action}</LuxuryButton>
    </LuxuryCard>
  )
}
