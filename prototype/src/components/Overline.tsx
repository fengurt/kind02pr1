import type { ReactNode } from 'react'

type OverlineProps = { children: ReactNode; className?: string; invert?: boolean }

export function Overline({ children, className = '', invert = false }: OverlineProps) {
  return (
    <p
      className={`text-overline flex items-center gap-3 ${invert ? 'text-background' : ''} ${className}`}
    >
      <span className={`h-px w-8 md:w-12 shrink-0 ${invert ? 'bg-background/40' : 'bg-foreground'}`} aria-hidden />
      {children}
    </p>
  )
}
