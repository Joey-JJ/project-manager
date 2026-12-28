import { CheckIcon, ChevronsUpDownIcon, PlusIcon } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/shared/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { useWorkspaces } from '../api/useWorkspaces'

export function WorkspaceSwitcher() {
  const current = useCurrentWorkspace()
  const { data, isError } = useWorkspaces()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="outline" size="lg" className="w-full justify-between" />}
      >
        <span className="sr-only">Switch workspace, now in</span>
        <span className="truncate">{current.name}</span>
        <ChevronsUpDownIcon className="text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Your workspaces</DropdownMenuLabel>
          {!data && (
            <p className="px-1.5 py-1 text-sm text-muted-foreground">
              {isError ? "Can't load your workspaces." : 'Loading…'}
            </p>
          )}
          {data?.workspaces.map((workspace) => (
            <DropdownMenuItem
              key={workspace.id}
              render={
                <Link
                  to={`/workspaces/${workspace.id}`}
                  aria-current={workspace.id === current.id || undefined}
                />
              }
            >
              <span className="truncate">{workspace.name}</span>
              {workspace.id === current.id && <CheckIcon className="ml-auto" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link to="/workspaces/new" />}>
          <PlusIcon />
          New workspace
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
