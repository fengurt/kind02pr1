import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../components/PageHeader'
import { LuxuryCard } from '../../components/LuxuryCard'
import { LuxuryButton } from '../../components/LuxuryButton'
import { Overline } from '../../components/Overline'
import { voyahExperts } from '../../content/brands/voyah/experts'
import { PortraitImage } from '../../components/PortraitImage'
import { voyahSkillPublic, decodeVoyahSkillPublic } from '../../content/brands/voyah/skill.public.data'
import type { VoyahFrameworkId } from '../../content/brands/voyah/skill.types'

const tabs = ['overview', 'experts', 'methodology', 'skill'] as const
type Tab = (typeof tabs)[number]

export function VoyahBrandPage() {
  const { t } = useTranslation()
  const [params, setParams] = useSearchParams()
  const tab = (params.get('tab') as Tab) || 'overview'
  const [framework, setFramework] = useState<VoyahFrameworkId>('A')
  const [showDecoded, setShowDecoded] = useState(false)
  const [copied, setCopied] = useState(false)
  const skill = voyahSkillPublic
  const decoded = useMemo(() => (showDecoded ? decodeVoyahSkillPublic() : null), [showDecoded])
  const activeFw = skill.frameworks.find((f) => f.id === framework)
  const setTab = (next: Tab) => setParams({ tab: next })

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(skill.promptTemplateMasked)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <Link to="/brands" className="text-overline text-muted-foreground hover:text-accent transition-colors duration-500 mb-8 inline-block">
        ← {t('brands.zoneTitle')}
      </Link>
      <PageHeader
        overline={t('brands.zoneOne')}
        title={t('brands.voyah.hubTitle')}
        subtitle={t('brands.voyah.hubSubtitle')}
        badge="VOYAH"
      />

      <nav className="flex flex-wrap gap-0 border-b border-border mb-16">
        {tabs.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-6 py-4 text-overline transition-colors duration-500 border-b-2 -mb-px ${tab === id ? 'border-accent text-foreground font-semibold' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
          >
            {t(`brands.voyah.tabs.${id}`)}
          </button>
        ))}
      </nav>

      {tab === 'overview' && (
        <div className="grid lg:grid-cols-12 gap-12 page-enter">
          <LuxuryCard className="lg:col-span-8">
            <Overline>{t('brands.voyah.overview.brandSoul')}</Overline>
            <ul className="mt-10 space-y-6">
              {skill.brandProfile.map((row) => (
                <li key={row.key} className="border-t border-border pt-6">
                  <p className="text-micro text-foreground mb-2">{row.key}</p>
                  <p className="font-serif text-lg">{row.value}</p>
                </li>
              ))}
            </ul>
            <p className="mt-12 text-sm text-muted-foreground italic font-serif leading-relaxed">{skill.persona.preview}</p>
          </LuxuryCard>
          <div className="lg:col-span-4 space-y-8">
            <LuxuryCard featured>
              <p className="font-serif text-lg italic leading-relaxed">{skill.activationPhrase}</p>
              <LuxuryButton variant="primary" className="mt-8 w-full" to="/brands/voyah/cbo">
                {t('brands.voyah.overview.openCbo')}
              </LuxuryButton>
              <LuxuryButton variant="secondary" className="mt-4 w-full" onClick={() => setTab('skill')}>
                {t('brands.voyah.overview.invoke')}
              </LuxuryButton>
            </LuxuryCard>
            <LuxuryCard>
              <Overline>{t('brands.voyah.overview.frameworks')}</Overline>
              {skill.frameworks.map((fw) => (
                <button
                  key={fw.id}
                  type="button"
                  onClick={() => { setFramework(fw.id); setTab('methodology') }}
                  className="w-full text-left py-4 border-t border-border text-sm hover:text-accent transition-colors duration-500"
                >
                  {fw.title}
                </button>
              ))}
            </LuxuryCard>
          </div>
        </div>
      )}

      {tab === 'experts' && (
        <section className="page-enter">
          <Overline className="mb-4">{t('brands.voyah.experts.title')}</Overline>
          <p className="font-serif text-xl text-muted-foreground mb-16 max-w-2xl leading-relaxed">{t('brands.voyah.experts.subtitle')}</p>
          <div className="grid md:grid-cols-2 gap-12">
            {voyahExperts.map((ex) => (
              <LuxuryCard key={ex.id} featured={ex.status === 'active'} as="article" className="group">
                <div className="flex gap-6 mb-6">
                  <PortraitImage id={ex.portraitId} alt={ex.name} variant="avatar" />
                  <p className="text-micro text-muted-foreground self-end pb-1">
                    {ex.status === 'active' ? t('brands.voyah.experts.deploy') : t('brands.voyah.experts.standby')}
                  </p>
                </div>
                <h3 className="font-serif text-2xl">{ex.name}</h3>
                <p className="text-overline text-accent mt-2 mb-4">{ex.role}</p>
                <p className="text-sm text-muted-foreground">{ex.specialty}</p>
                <p className="mt-6 text-sm italic font-serif border-l border-border pl-4">{ex.greeting}</p>
                {ex.id === 'cbo' ? (
                  <LuxuryButton variant="primary" className="mt-8" to="/brands/voyah/cbo">
                    {t('brands.voyah.experts.openCboStudio')}
                  </LuxuryButton>
                ) : null}
              </LuxuryCard>
            ))}
          </div>
        </section>
      )}

      {tab === 'methodology' && activeFw && (
        <section className="page-enter">
          <div className="flex gap-4 mb-12">
            {skill.frameworks.map((fw) => (
              <button
                key={fw.id}
                type="button"
                onClick={() => setFramework(fw.id)}
                className={`text-overline px-4 py-2 border transition-colors duration-500 ${framework === fw.id ? 'border-foreground bg-surface text-foreground font-semibold' : 'border-border text-muted-foreground hover:text-foreground'}`}
              >
                {fw.id}
              </button>
            ))}
          </div>
          <LuxuryCard featured>
            <h2 className="font-serif text-3xl">{activeFw.title}</h2>
            <p className="text-micro text-accent mt-2">{activeFw.useCase}</p>
            <ol className="mt-12 space-y-6">
              {activeFw.stepsPreview.map((step, i) => (
                <li key={i} className="flex gap-6 border-t border-border pt-6">
                  <span className="text-micro text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-sm">{step}</span>
                </li>
              ))}
            </ol>
          </LuxuryCard>
        </section>
      )}

      {tab === 'skill' && (
        <section className="page-enter space-y-12">
          <p className="text-sm text-muted-foreground border-l-2 border-accent pl-4">{t('brands.voyah.skill.maskedNote')}</p>
          <div className="grid md:grid-cols-2 gap-12">
            <LuxuryCard>
              <Overline>{t('brands.voyah.skill.runtimeTitle')}</Overline>
              <p className="text-sm mt-6 leading-relaxed">{skill.skillRuntimeSummary}</p>
            </LuxuryCard>
            <LuxuryCard>
              <Overline>{t('brands.voyah.skill.checklistTitle')}</Overline>
              <ul className="mt-6 space-y-3">
                {skill.dynamicChecklist.map((c) => (
                  <li key={c.item} className="text-sm flex gap-3">
                    <span className="text-accent">□</span>
                    {c.item}
                  </li>
                ))}
              </ul>
            </LuxuryCard>
          </div>
          <LuxuryCard>
            <div className="flex flex-wrap justify-between gap-4 mb-6">
              <Overline>{t('brands.voyah.skill.promptBuilder')}</Overline>
              <div className="flex gap-3">
                <LuxuryButton variant="secondary" onClick={copyPrompt}>{copied ? '✓' : t('brands.voyah.skill.copyPrompt')}</LuxuryButton>
                <a href="/brands/voyah/SKILL.full.md" download className="h-12 inline-flex items-center text-overline border border-foreground px-6 hover:bg-foreground hover:text-background transition-all duration-500">
                  {t('brands.voyah.skill.downloadFull')}
                </a>
              </div>
            </div>
            <p className="mt-8 text-sm text-foreground/85 leading-relaxed">
              {t('brands.voyah.skill.agentPackHint')}{' '}
              <code className="text-xs bg-surface px-2 py-1 border border-border">agents/voyah-digital-cbo/</code>
            </p>
            <pre className="text-xs font-sans text-foreground/80 leading-relaxed whitespace-pre-wrap border-t border-border pt-8 mt-8">{skill.promptTemplateMasked}</pre>
          </LuxuryCard>
          <LuxuryCard>
            <LuxuryButton variant="secondary" onClick={() => setShowDecoded(!showDecoded)}>{t('brands.voyah.skill.decrypt')}</LuxuryButton>
            {showDecoded && decoded ? (
              <p className="mt-6 text-sm text-muted-foreground">Frameworks: {decoded.frameworks.length} · Guardrails: {decoded.guardrails.length}</p>
            ) : null}
          </LuxuryCard>
        </section>
      )}
    </>
  )
}
