import type { ReactNode } from 'react'

interface AccountFormLayoutProps {
  title: string
  footer: ReactNode
  children: ReactNode
}

export function AccountFormLayout({ title, footer, children }: AccountFormLayoutProps) {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-sm flex-col justify-center gap-6 px-6 py-8">
      <div>
        <p className="text-sm text-muted-foreground">Project manager</p>
        <h1 className="text-2xl font-semibold">{title}</h1>
      </div>
      {children}
      <p className="text-sm text-muted-foreground">{footer}</p>
    </main>
  )
}
