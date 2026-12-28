import { Link, Outlet } from 'react-router'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'

/** Wraps the routes inside a workspace that only a modeller can open. */
export function RequireModeller() {
  const { id, role } = useCurrentWorkspace()
  if (role === 'modeller') return <Outlet />

  return (
    <>
      <h1 className="text-2xl font-semibold">Only for modellers</h1>
      <p className="mt-2 text-muted-foreground">
        You're a contributor in this workspace, so you can't open its settings.{' '}
        <Link to={`/workspaces/${id}`} className="text-foreground underline underline-offset-4">
          Go to the workspace's home page
        </Link>
      </p>
    </>
  )
}
