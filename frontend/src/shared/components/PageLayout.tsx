import type { ReactNode } from 'react'

/** The main part of a page that isn't inside a workspace. */
export function PageLayout({ children }: { children: ReactNode }) {
  return <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">{children}</main>
}
