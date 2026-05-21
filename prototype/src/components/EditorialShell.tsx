import type { ReactNode } from 'react'

export function EditorialShell({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="editorial-noise" aria-hidden />
      <div className="editorial-gridlines hidden lg:block" aria-hidden>
        <span />
        <span />
      </div>
      {children}
    </>
  )
}
