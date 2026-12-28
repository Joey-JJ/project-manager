import { Navigate, Outlet, useLocation } from 'react-router'
import { useCurrentUser } from '../api/useCurrentUser'
import { SessionCheck } from './SessionCheck'

/** Wraps the routes that only a logged-in user can open. */
export function RequireLogin() {
  const { data: user, isError, refetch } = useCurrentUser()
  const { pathname, search, hash } = useLocation()

  if (user === undefined) return <SessionCheck failed={isError} onRetry={() => void refetch()} />
  if (user) return <Outlet />

  const page = pathname + search + hash
  const query = page === '/' ? '' : `?${new URLSearchParams({ returnTo: page })}`
  return <Navigate to={`/login${query}`} replace />
}
