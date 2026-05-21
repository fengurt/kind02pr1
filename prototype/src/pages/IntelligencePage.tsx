import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PlaybookStepper } from '../components/PlaybookStepper'
import { PageHeader } from '../components/PageHeader'
import { LuxuryCard } from '../components/LuxuryCard'
import { Overline } from '../components/Overline'

const protocols = ['resilience', 'transparency', 'silence'] as const

export function IntelligencePage() {
  const { t } = useTranslation()
  const [active, setActive] = useState<(typeof protocols)[number]>('resilience')

  return (
    <>
      <PageHeader overline={t('nav.intelligence')} title={t('intelligence.title')} subtitle={t('intelligence.subtitle')} />
      <PlaybookStepper playbookId="intelligence" />

      <div className="grid md:grid-cols-3 gap-12 mb-20">
        {[
          { label: t('intelligence.volume'), value: '2.4M', delta: '+18%' },
          { label: t('intelligence.velocity'), value: '847', delta: '+340%', alert: true },
          { label: t('intelligence.risk'), value: 'ELEVATED', delta: 'DEFCON 2', alert: true },
        ].map((m) => (
          <LuxuryCard key={m.label}>
            <p className="text-micro text-muted-foreground mb-4">{m.label}</p>
            <p className="font-serif text-4xl">{m.value}</p>
            <p className={`text-micro mt-2 ${m.alert ? 'text-accent' : 'text-muted-foreground'}`}>{m.delta}</p>
          </LuxuryCard>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-12">
        <LuxuryCard className="lg:col-span-7 !p-0 overflow-hidden">
          {protocols.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={`w-full text-left p-8 md:p-10 border-t border-border first:border-t-0 transition-all duration-700 ${active === key ? 'bg-muted border-l-4 border-l-accent' : 'hover:bg-muted/50'}`}
            >
              <h3 className="font-serif text-xl md:text-2xl">{t(`intelligence.protocols.${key}`)}</h3>
              <p className="text-sm text-muted-foreground mt-3 max-w-lg">{t(`intelligence.protocolDesc.${key}`)}</p>
            </button>
          ))}
        </LuxuryCard>
        <LuxuryCard className="lg:col-span-5">
          <Overline>{t(`intelligence.protocols.${active}`)}</Overline>
          <p className="font-serif text-xl mt-8 leading-relaxed">{t(`intelligence.protocolDesc.${active}`)}</p>
          <p className="mt-12 text-sm text-muted-foreground border-t border-border pt-8">{t('methodology.frameworkDesc.scct')}</p>
        </LuxuryCard>
      </div>
    </>
  )
}
