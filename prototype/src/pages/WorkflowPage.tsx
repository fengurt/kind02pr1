import { useTranslation } from 'react-i18next'
import { PlaybookStepper } from '../components/PlaybookStepper'
import { PageHeader } from '../components/PageHeader'
import { LuxuryCard } from '../components/LuxuryCard'
import { LuxuryButton } from '../components/LuxuryButton'
import { Overline } from '../components/Overline'

const stages = ['intake', 'draft', 'review', 'publish'] as const
const statuses = ['complete', 'running', 'queued', 'queued'] as const

export function WorkflowPage() {
  const { t } = useTranslation()

  return (
    <>
      <PageHeader
        overline={t('nav.workflow')}
        title={t('workflow.title')}
        subtitle={t('workflow.subtitle')}
        actions={<LuxuryButton variant="primary">{t('actions.approve')}</LuxuryButton>}
      />
      <PlaybookStepper playbookId="workflow" />

      <LuxuryCard featured>
        <Overline className="mb-10">{t('workflow.pipeline')}</Overline>
        <div className="grid md:grid-cols-4 gap-12">
          {stages.map((stage, i) => {
            const status = statuses[i]
            return (
              <div key={stage}>
                <p className="text-micro text-muted-foreground mb-4">{t('workflow.stage', { n: i + 1 })}</p>
                <h3 className="font-serif text-xl mb-4">{t(`workflow.stages.${stage}`)}</h3>
                <span className={`text-micro ${status === 'running' ? 'text-accent' : 'text-muted-foreground'}`}>
                  {t(`workflow.status.${status}`)}
                </span>
              </div>
            )
          })}
        </div>
      </LuxuryCard>
    </>
  )
}
