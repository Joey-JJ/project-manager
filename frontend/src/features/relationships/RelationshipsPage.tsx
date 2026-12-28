import { Link } from 'react-router'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { useRelationships } from '@/shared/model/useRelationships'
import { useTypes } from '@/shared/model/useTypes'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { CreateRelationshipDialog } from './components/CreateRelationshipDialog'
import { RelationshipListItem } from './components/RelationshipListItem'

export function RelationshipsPage() {
  const { id: workspaceId } = useCurrentWorkspace()
  const types = useTypes(workspaceId)
  const relationships = useRelationships(workspaceId)
  const hasTypes = types.data && types.data.types.length > 0

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Relationships</h1>
          <p className="mt-2 text-muted-foreground">How your types connect to each other.</p>
        </div>
        {hasTypes && (
          <CreateRelationshipDialog workspaceId={workspaceId} types={types.data.types} />
        )}
      </div>
      {types.data && relationships.data ? (
        <>
          {!hasTypes && (
            <p className="text-muted-foreground">
              A relationship connects two types, but there are no types yet.{' '}
              <Link
                to={`/workspaces/${workspaceId}/settings/types`}
                className="text-foreground underline underline-offset-4"
              >
                Define the first one
              </Link>
            </p>
          )}
          {hasTypes && relationships.data.relationships.length === 0 && (
            <p className="text-muted-foreground">
              There are no relationships yet. Create one for each way your types connect.
            </p>
          )}
          {relationships.data.relationships.length > 0 && (
            <ul className="divide-y rounded-lg border">
              {relationships.data.relationships.map((relationship) => (
                <RelationshipListItem
                  key={relationship.id}
                  workspaceId={workspaceId}
                  relationship={relationship}
                />
              ))}
            </ul>
          )}
        </>
      ) : (
        <LoadStatus
          failed={types.isError || relationships.isError}
          onRetry={() => {
            if (types.isError) void types.refetch()
            if (relationships.isError) void relationships.refetch()
          }}
        />
      )}
    </div>
  )
}
