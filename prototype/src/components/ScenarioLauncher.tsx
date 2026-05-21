import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { highValueScenarios } from '../data/playbook'
import { Overline } from './Overline'
import { LuxuryCard } from './LuxuryCard'

export function ScenarioLauncher() {
  const { t } = useTranslation()

  return (
    <section className="mb-20 md:mb-32 page-enter">
      <Overline className="mb-6">{t('scenarios.title')}</Overline>
      <p className="font-serif text-xl text-muted-foreground max-w-2xl mb-16 leading-relaxed">
        {t('scenarios.subtitle')}
      </p>
      <div className="grid md:grid-cols-2 gap-12 md:gap-16">
        {highValueScenarios.map((scenario) => (
          <Link key={scenario.id} to={scenario.route} className="group block">
            <LuxuryCard featured={scenario.priority === 'critical'} className="h-full">
              <p className="text-micro text-accent mb-4">{t(scenario.valueKey)}</p>
              <h3 className="font-serif text-2xl md:text-3xl mb-4 group-hover:text-accent transition-colors duration-500">
                {t(scenario.titleKey)}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t(scenario.descKey)}</p>
              <span className="inline-block mt-8 text-overline text-foreground group-hover:text-accent transition-colors duration-500">
                Enter →
              </span>
            </LuxuryCard>
          </Link>
        ))}
      </div>
    </section>
  )
}
