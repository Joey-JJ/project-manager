import { Outlet } from 'react-router'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'

/** Wraps the settings of a workspace. Only opens them for modellers. */
export function RequireModeller() {
  const { role } = useCurrentWorkspace()

  if (role !== 'modeller') {
    return (
      <>
        <h1 className="text-2xl font-semibold">Only for modellers</h1>
        <p className="mt-2 text-muted-foreground">
          Only a modeller can change the settings of this workspace.
        </p>
      </>
    )
  }

  return <Outlet />
}
