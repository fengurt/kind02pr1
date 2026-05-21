import { useTranslation } from 'react-i18next'
import { MandateBanner } from '../components/MandateBanner'
import { ScenarioLauncher } from '../components/ScenarioLauncher'
import { PlaybookStepper } from '../components/PlaybookStepper'
import { PageHeader } from '../components/PageHeader'
import { TeamHubRoster } from './TeamHubRoster'
import { Overline } from '../components/Overline'

export function CommandCenterPage() {
  const { t } = useTranslation()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12">
      <div className="lg:col-span-12">
        <PageHeader
          overline={t('brand.product')}
          title={t('command.title')}
          subtitle={t('command.subtitle')}
          align="left"
        />
        <MandateBanner />
        <PlaybookStepper playbookId="crisis" />
        <ScenarioLauncher />
        <Overline className="mb-8">{t('teamHub.title')}</Overline>
        <TeamHubRoster />
      </div>
    </div>
  )
}
