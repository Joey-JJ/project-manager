import { Link, Outlet } from 'react-router'
import { UserMenu } from '@/features/accounts/components/UserMenu'

export function AppLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex items-center justify-between border-b px-6 py-3">
        <Link to="/" className="font-semibold">
          Project manager
        </Link>
        <UserMenu />
      </header>
      <Outlet />
    </div>
  )
}
