import { NavigationItem } from '@/shared/components/NavigationItem'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'

/** The entries in the sidebar of a workspace. Every feature with its own screens adds them here. */
export function WorkspaceNavigation() {
  const { id } = useCurrentWorkspace()

  return (
    <nav aria-label="Workspace" className="flex flex-col gap-1">
      <NavigationItem to={`/workspaces/${id}`} end>
        Home
      </NavigationItem>
    </nav>
  )
}
