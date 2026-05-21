import type { ReactNode } from 'react'
import { Overline } from './Overline'

type PageHeaderProps = {
  title: string
  subtitle?: string
  overline?: string
  actions?: ReactNode
  badge?: string
  align?: 'left' | 'offset'
}

export function PageHeader({
  title,
  subtitle,
  overline,
  actions,
  badge,
  align = 'offset',
}: PageHeaderProps) {
  return (
    <header
      className={`mb-16 md:mb-24 pb-12 border-b border-border page-enter ${align === 'offset' ? 'md:col-start-2 md:col-span-10' : ''}`}
    >
      {overline ? <Overline className="mb-6">{overline}</Overline> : null}
      {badge ? (
        <span className="text-micro text-accent border border-accent/40 px-3 py-1 inline-block mb-6">
          {badge}
        </span>
      ) : null}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[0.9] tracking-tight text-foreground">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-8 font-serif text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl drop-cap">
              {subtitle}
            </p>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap gap-4 shrink-0">{actions}</div> : null}
      </div>
    </header>
  )
}
