import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost' | 'link'

type LuxuryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  children: ReactNode
  to?: string
}

export function LuxuryButton({
  variant = 'primary',
  children,
  className = '',
  to,
  ...props
}: LuxuryButtonProps) {
  if (variant === 'link' && to) {
    return (
      <Link
        to={to}
        className={`text-overline text-foreground hover:text-accent transition-colors duration-500 ${className}`}
      >
        {children}
      </Link>
    )
  }

  if (variant === 'primary') {
    const classNames = `group relative h-12 overflow-hidden border border-foreground px-10 text-overline transition-shadow duration-500 hover:shadow-[0_8px_24px_rgba(0,0,0,0.25)] inline-flex items-center justify-center ${className}`
    const inner = (
      <>
        <span
          className="absolute inset-0 bg-accent -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-x-0"
          aria-hidden
        />
        <span className="relative z-10 flex items-center justify-center gap-2 text-foreground transition-colors duration-500 group-hover:text-background group-disabled:text-muted-foreground">
          {children}
        </span>
      </>
    )
    if (to) {
      return (
        <Link to={to} className={classNames}>
          {inner}
        </Link>
      )
    }
    return (
      <button type="button" className={classNames} {...props}>
        {inner}
      </button>
    )
  }

  if (variant === 'secondary') {
    const classNames = `h-12 border border-foreground px-10 text-overline text-foreground transition-all duration-500 hover:bg-foreground hover:text-background inline-flex items-center justify-center ${className}`
    if (to) {
      return (
        <Link to={to} className={classNames}>
          {children}
        </Link>
      )
    }
    return (
      <button type="button" className={classNames} {...props}>
        {children}
      </button>
    )
  }

  return (
    <button
      type="button"
      className={`text-overline text-muted-foreground transition-colors duration-500 hover:text-accent ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
