import type { ReactNode } from 'react'

type LuxuryCardProps = {
  children: ReactNode
  featured?: boolean
  className?: string
  as?: 'div' | 'article' | 'section'
}

export function LuxuryCard({
  children,
  featured = false,
  className = '',
  as: Tag = 'div',
}: LuxuryCardProps) {
  return (
    <Tag
      className={[
        'border-t bg-transparent p-8 md:p-12 transition-all duration-700',
        featured ? 'border-t-4 border-t-accent' : 'border-t border-foreground',
        'hover:bg-surface shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)]',
        className,
      ].join(' ')}
    >
      {children}
    </Tag>
  )
}
