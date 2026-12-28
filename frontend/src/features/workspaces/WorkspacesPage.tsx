import { Link } from 'react-router'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { buttonVariants } from '@/shared/ui/button'
import { useWorkspaces } from './api/useWorkspaces'

export function WorkspacesPage() {
  const { data, isError, refetch } = useWorkspaces()

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Your workspaces</h1>
        <Link to="/workspaces/new" className={buttonVariants({ size: 'lg' })}>
          New workspace
        </Link>
      </div>
      {!data && <LoadStatus failed={isError} onRetry={() => void refetch()} />}
      {data?.workspaces.length === 0 && (
        <p className="text-muted-foreground">
          You're not a member of any workspace yet. Create one for your business, or ask a modeller
          to add you to theirs.
        </p>
      )}
      {data && data.workspaces.length > 0 && (
        <ul className="divide-y rounded-lg border">
          {data.workspaces.map((workspace) => (
            <li key={workspace.id}>
              <Link
                to={`/workspaces/${workspace.id}`}
                className="block truncate rounded-lg px-4 py-3 font-medium outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {workspace.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
