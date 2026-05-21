import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../components/PageHeader'
import { VoyahCboWorkbench } from '../../components/voyah/VoyahCboWorkbench'

export function VoyahCboPage() {
  const { t } = useTranslation()

  return (
    <>
      <Link
        to="/brands/voyah"
        className="text-overline text-foreground hover:text-accent transition-colors duration-500 mb-8 inline-block font-medium"
      >
        ← {t('voyahCbo.backToHub')}
      </Link>
      <PageHeader
        overline={t('brands.zoneOne')}
        title={t('voyahCbo.pageTitle')}
        subtitle={t('voyahCbo.pageSubtitle')}
        badge="VOYAH · CBO"
      />
      <VoyahCboWorkbench />
    </>
  )
}
