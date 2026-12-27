import { Link, Outlet } from 'react-router'
import { UserMenu } from '@/features/accounts/components/UserMenu'
import { ConnectionStatus } from '@/features/health/components/ConnectionStatus'

export function AppLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex items-center justify-between border-b px-6 py-3">
        <Link to="/" className="font-semibold">
          Project manager
        </Link>
        <div className="flex items-center gap-6">
          <ConnectionStatus />
          <UserMenu />
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
