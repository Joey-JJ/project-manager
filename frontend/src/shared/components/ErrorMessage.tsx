import type { ReactNode } from 'react'

/** Why something didn't work, next to what someone tried. Shows nothing without a message. */
export function ErrorMessage({ children }: { children: ReactNode }) {
  if (!children) return null

  return (
    <p role="alert" className="text-sm text-destructive">
      {children}
    </p>
  )
}
