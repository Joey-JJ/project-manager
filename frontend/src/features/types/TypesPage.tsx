import { Link, useNavigate } from 'react-router'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { useTypes } from '@/shared/model/useTypes'
import { Button } from '@/shared/ui/button'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { useCreateType } from './api/useCreateType'
import { NameDialog } from './components/NameDialog'

export function TypesPage() {
  const { id: workspaceId } = useCurrentWorkspace()
  const { data, isError, refetch } = useTypes(workspaceId)
  const createType = useCreateType(workspaceId)
  const navigate = useNavigate()

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Types</h1>
          <p className="mt-2 text-muted-foreground">
            The kinds of things your business works with, and what you want to know about them.
          </p>
        </div>
        <NameDialog
          trigger={<Button size="lg">New type</Button>}
          title="New type"
          submitLabel="Create type"
          onSubmit={async (request) => {
            const { id } = await createType.mutateAsync(request)
            await navigate(id)
          }}
        />
      </div>
      {!data && <LoadStatus failed={isError} onRetry={() => void refetch()} />}
      {data?.types.length === 0 && (
        <p className="text-muted-foreground">
          There are no types yet. Create one for each kind of thing you want to keep track of.
        </p>
      )}
      {data && data.types.length > 0 && (
        <ul className="divide-y rounded-lg border">
          {data.types.map((type) => (
            <li key={type.id}>
              <Link
                to={type.id}
                className="block truncate rounded-lg px-4 py-3 font-medium outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {type.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
