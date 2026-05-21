import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { brandZones } from '../../content/brands'
import { PageHeader } from '../../components/PageHeader'
import { LuxuryCard } from '../../components/LuxuryCard'
import { Overline } from '../../components/Overline'

export function BrandZonesPage() {
  const { t } = useTranslation()

  return (
    <>
      <PageHeader overline={t('nav.brandZones')} title={t('brands.zoneTitle')} subtitle={t('brands.zoneSubtitle')} />
      <div className="space-y-16">
        {brandZones.map((brand) => (
          <Link key={brand.id} to={brand.route} className="block group">
            <LuxuryCard featured className="md:col-span-12">
              <div className="grid lg:grid-cols-12 gap-12 items-end">
                <div className="lg:col-span-8">
                  <Overline>{t('brands.zoneOne')}</Overline>
                  <h2 className="font-serif text-4xl md:text-5xl mt-6 group-hover:text-accent transition-colors duration-500">
                    {t(brand.nameKey)}
                  </h2>
                  <p className="font-serif text-lg text-muted-foreground mt-6 max-w-xl">{t(brand.taglineKey)}</p>
                  <span className="inline-block mt-8 text-micro border border-border px-4 py-2">{t(brand.dnaKey)}</span>
                </div>
                <div className="lg:col-span-4 text-right">
                  <span className="font-serif text-6xl text-muted-foreground/40">{brand.logoAccent}</span>
                  <p className="text-overline mt-8 group-hover:text-accent transition-colors duration-500">
                    {t('brands.enterZone')} →
                  </p>
                </div>
              </div>
            </LuxuryCard>
          </Link>
        ))}
      </div>
    </>
  )
}
