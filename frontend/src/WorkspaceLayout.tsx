import { Outlet } from 'react-router'
import { WorkspaceSwitcher } from '@/features/workspaces/components/WorkspaceSwitcher'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { WorkspaceNavigation } from './WorkspaceNavigation'

export function WorkspaceLayout() {
  const { role } = useCurrentWorkspace()

  return (
    <div className="flex flex-1 flex-col md:flex-row">
      <aside className="flex shrink-0 flex-col gap-4 border-b bg-sidebar p-4 text-sidebar-foreground md:w-64 md:border-r md:border-b-0">
        <div className="flex flex-col gap-2">
          <WorkspaceSwitcher />
          <p className="px-2.5 text-sm text-muted-foreground">
            You're a {role} in this workspace.
          </p>
        </div>
        <WorkspaceNavigation />
      </aside>
      <main className="min-w-0 flex-1 px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
