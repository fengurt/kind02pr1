import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PlaybookStepper } from '../components/PlaybookStepper'
import { PageHeader } from '../components/PageHeader'
import { methodologyFrameworks } from '../data/playbook'
import { LuxuryCard } from '../components/LuxuryCard'

const pillars = ['clarity', 'empathy', 'authority'] as const

export function MethodologyPage() {
  const { t } = useTranslation()
  const [framework, setFramework] = useState<(typeof methodologyFrameworks)[number]['id']>(
    methodologyFrameworks[0].id,
  )

  return (
    <>
      <PageHeader overline={t('nav.methodology')} title={t('methodology.title')} subtitle={t('methodology.subtitle')} />
      <PlaybookStepper playbookId="methodology" />

      <div className="grid md:grid-cols-3 gap-12 mb-20">
        {pillars.map((pillar, i) => (
          <LuxuryCard key={pillar} featured={i === 0}>
            <p className="text-micro text-accent mb-3">{t('methodology.pillar', { n: i + 1 })}</p>
            <h3 className="font-serif text-2xl">{t(`methodology.pillars.${pillar}`)}</h3>
          </LuxuryCard>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-12">
        <LuxuryCard className="lg:col-span-4 !p-0">
          {methodologyFrameworks.map((fw) => (
            <button
              key={fw.id}
              type="button"
              onClick={() => setFramework(fw.id)}
              className={`w-full text-left px-8 py-6 border-t border-border first:border-t-0 text-overline transition-all duration-500 ${framework === fw.id ? 'text-accent bg-muted' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {t(fw.key)}
            </button>
          ))}
        </LuxuryCard>
        <LuxuryCard className="lg:col-span-8">
          <h2 className="font-serif text-3xl md:text-4xl">{t(`methodology.frameworks.${framework}`)}</h2>
          <p className="font-serif text-lg text-muted-foreground mt-8 leading-relaxed max-w-2xl">
            {t(`methodology.frameworkDesc.${framework}`)}
          </p>
          <div className="mt-16 pt-10 border-t border-border flex items-end gap-8">
            <div>
              <p className="text-micro text-muted-foreground">{t('methodology.score')}</p>
              <p className="font-serif text-6xl text-accent leading-none mt-2">98</p>
            </div>
            <div className="flex-1 h-px bg-border relative top-[-12px]">
              <div className="absolute left-0 top-0 h-px w-[98%] bg-accent" />
            </div>
          </div>
        </LuxuryCard>
      </div>
    </>
  )
}
