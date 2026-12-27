import { Navigate, Outlet, useSearchParams } from 'react-router'
import { useCurrentUser } from '../api/useCurrentUser'
import { getReturnTo } from '../returnTo'
import { SessionCheck } from './SessionCheck'

/** Wraps the login and sign-up pages. Sends users on to the app, also right after they log in. */
export function VisitorOnly() {
  const { data: user, isError, refetch } = useCurrentUser()
  const [searchParams] = useSearchParams()

  if (user === undefined) return <SessionCheck failed={isError} onRetry={() => void refetch()} />
  if (user) return <Navigate to={getReturnTo(searchParams)} replace />
  return <Outlet />
}
