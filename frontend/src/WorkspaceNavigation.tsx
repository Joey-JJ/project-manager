import { GapCount } from '@/features/gaps/components/GapCount'
import { NavigationItem } from '@/shared/components/NavigationItem'
import { useTypes } from '@/shared/model/useTypes'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'

/** The entries in the sidebar of a workspace. Every feature with its own screens adds them here. */
export function WorkspaceNavigation() {
  const { id, role } = useCurrentWorkspace()
  const { data } = useTypes(id)

  return (
    <nav aria-label="Workspace" className="flex flex-col gap-1">
      <NavigationItem to={`/workspaces/${id}`} end>
        Home
      </NavigationItem>
      <NavigationItem to={`/workspaces/${id}/whats-missing`}>
        <span className="flex items-center justify-between gap-2">
          What's missing <GapCount workspaceId={id} />
        </span>
      </NavigationItem>
      {data && data.types.length > 0 && (
        <div role="group" aria-labelledby="data-navigation" className="mt-4 flex flex-col gap-1">
          <p id="data-navigation" className="px-2.5 text-xs font-medium text-muted-foreground">
            Data
          </p>
          {data.types.map((type) => (
            <NavigationItem key={type.id} to={`/workspaces/${id}/types/${type.id}`}>
              {type.name}
            </NavigationItem>
          ))}
        </div>
      )}
      {role === 'modeller' && (
        <div role="group" aria-labelledby="settings-navigation" className="mt-4 flex flex-col gap-1">
          <p id="settings-navigation" className="px-2.5 text-xs font-medium text-muted-foreground">
            Settings
          </p>
          <NavigationItem to={`/workspaces/${id}/settings/types`}>Types</NavigationItem>
          <NavigationItem to={`/workspaces/${id}/settings/relationships`}>
            Relationships
          </NavigationItem>
          <NavigationItem to={`/workspaces/${id}/settings/rules`}>Rules</NavigationItem>
          <NavigationItem to={`/workspaces/${id}/settings/members`}>Members</NavigationItem>
        </div>
      )}
    </nav>
  )
}
