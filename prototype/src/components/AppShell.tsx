import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { BrandMark } from './BrandMark'
import { AppHeader } from './AppHeader'
import { PageTransition } from './PageTransition'
import { EditorialShell } from './EditorialShell'

type NavGroup = { labelKey: string; items: { to: string; labelKey: string }[] }

const navGroups: NavGroup[] = [
  { labelKey: 'nav.mandate', items: [{ to: '/', labelKey: 'nav.commandCenter' }] },
  {
    labelKey: 'nav.playbooks',
    items: [
      { to: '/crisis', labelKey: 'nav.crisisCenter' },
      { to: '/intelligence', labelKey: 'nav.intelligence' },
      { to: '/brand-voice', labelKey: 'nav.brandVoice' },
      { to: '/workflow', labelKey: 'nav.workflow' },
    ],
  },
  { labelKey: 'nav.frameworks', items: [{ to: '/methodology', labelKey: 'nav.methodology' }] },
  { labelKey: 'nav.brandZones', items: [{ to: '/brands', labelKey: 'nav.brandZones' }] },
]

export function AppShell() {
  const { t } = useTranslation()
  const location = useLocation()
  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  return (
    <EditorialShell>
      <div className="min-h-screen flex flex-col">
        {/* Always first in DOM → sticks to viewport top on mobile */}
        <AppHeader variant="mobile" />

        <div className="flex flex-1 flex-col lg:flex-row min-h-0">
          <aside className="shrink-0 lg:fixed lg:top-0 lg:left-0 lg:bottom-0 lg:w-72 lg:z-50 flex flex-col border-b lg:border-b-0 lg:border-r border-border bg-background">
            <div className="hidden lg:block px-8 py-12 border-b border-border">
              <NavLink to="/">
                <BrandMark size="md" />
              </NavLink>
              <p className="text-micro text-muted-foreground mt-4">{t('brand.tier')}</p>
            </div>

            <nav className="overflow-y-auto py-6 px-6 lg:px-8 lg:flex-1 max-h-[45vh] lg:max-h-none">
              {navGroups.map((group) => (
                <div key={group.labelKey} className="mb-8 lg:mb-10">
                  <p className="text-micro text-muted-foreground mb-3 lg:mb-4">{t(group.labelKey)}</p>
                  <ul className="space-y-0.5">
                    {group.items.map((item) => (
                      <li key={item.to}>
                        <NavLink
                          to={item.to}
                          className={() =>
                            [
                              'block py-2.5 lg:py-3 text-overline transition-colors duration-500 border-l-2 pl-4 -ml-px',
                              isActive(item.to)
                                ? 'border-accent text-foreground'
                                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-accent/50',
                            ].join(' ')
                          }
                        >
                          {t(item.labelKey)}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            <div className="hidden lg:block p-8 border-t border-border">
              <p className="vertical-label h-24">{t('brand.product')}</p>
            </div>
          </aside>

          <div className="flex flex-1 flex-col min-w-0 lg:ml-72">
            <AppHeader variant="desktop" />
            <main className="flex-1 px-8 md:px-16 py-10 md:py-16 lg:py-20 w-full max-w-[1600px] mx-auto">
              <PageTransition>
                <Outlet />
              </PageTransition>
            </main>
          </div>
        </div>
      </div>
    </EditorialShell>
  )
}
