import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PlaybookStepper } from '../components/PlaybookStepper'
import { PageHeader } from '../components/PageHeader'
import { StakeholderMatrix } from '../components/StakeholderMatrix'
import { LuxuryCard } from '../components/LuxuryCard'
import { LuxuryButton } from '../components/LuxuryButton'
import { Overline } from '../components/Overline'

const axes = ['formal', 'casual', 'bold', 'restrained'] as const
const audiences = ['board', 'media', 'public'] as const

export function BrandVoicePage() {
  const { t } = useTranslation()
  const [active, setActive] = useState<(typeof axes)[number]>('formal')
  const [audience, setAudience] = useState<(typeof audiences)[number]>('board')

  return (
    <>
      <PageHeader
        overline={t('nav.brandVoice')}
        title={t('brandVoice.title')}
        subtitle={t('brandVoice.subtitle')}
        actions={<LuxuryButton variant="primary">{t('actions.approve')}</LuxuryButton>}
      />
      <PlaybookStepper playbookId="brandVoice" />

      <div className="grid lg:grid-cols-12 gap-12 md:gap-16">
        <div className="lg:col-span-3 space-y-8">
          <LuxuryCard>
            <p className="text-micro text-muted-foreground mb-4">{t('brandVoice.audience')}</p>
            {audiences.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAudience(a)}
                className={`block w-full text-left py-3 text-overline transition-colors duration-500 ${audience === a ? 'text-accent' : 'text-muted-foreground hover:text-foreground'}`}
              >
                {t(`brandVoice.audiences.${a}`)}
              </button>
            ))}
          </LuxuryCard>
          <StakeholderMatrix compact />
        </div>

        <LuxuryCard className="lg:col-span-4">
          <Overline>{t('brandVoice.toneMatrix')}</Overline>
          <div className="grid grid-cols-2 gap-px bg-border mt-8">
            {axes.map((axis) => (
              <button
                key={axis}
                type="button"
                onClick={() => setActive(axis)}
                className={`p-6 text-overline text-left bg-background transition-colors duration-500 ${active === axis ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-accent'}`}
              >
                {t(`brandVoice.axes.${axis}`)}
              </button>
            ))}
          </div>
        </LuxuryCard>

        <LuxuryCard featured className="lg:col-span-5">
          <Overline>{t('brandVoice.preview')}</Overline>
          <p className="font-serif text-xl md:text-2xl mt-10 leading-relaxed">{t('brandVoice.sampleDraft')}</p>
          <p className="mt-12 text-sm text-accent border-l-2 border-accent pl-4 italic font-serif">{t('brandVoice.principle')}</p>
        </LuxuryCard>
      </div>
    </>
  )
}
