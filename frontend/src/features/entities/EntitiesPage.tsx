import { Link, useParams } from 'react-router'
import { ApiError } from '@/shared/api/ApiError'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { NotFoundMessage } from '@/shared/components/NotFoundMessage'
import { cn } from '@/shared/lib/utils'
import { useType } from '@/shared/model/useType'
import { Button, buttonVariants } from '@/shared/ui/button'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { useMembers } from '@/shared/workspace/useMembers'
import { useEntities } from './api/useEntities'
import { EntityTable } from './components/EntityTable'
import { ListFilters } from './components/ListFilters'
import { containsText, matchesFilter } from './filters'
import { sortEntities } from './sorting'
import { typeNameInSentence } from './typeNameInSentence'
import { nameColumn, useListView } from './useListView'

/** The list of all entities of a type, with a column and a filter for each of its properties. */
export function EntitiesPage() {
  const { id: workspaceId } = useCurrentWorkspace()
  const { typeId = '' } = useParams()
  const typeQuery = useType(workspaceId, typeId)
  const membersQuery = useMembers(workspaceId)
  const entitiesQuery = useEntities(workspaceId, typeId)
  const view = useListView()

  if (typeQuery.error instanceof ApiError && typeQuery.error.status === 404)
    return <NotFoundMessage what="type" typesPath={`/workspaces/${workspaceId}`} />

  if (!typeQuery.data || !membersQuery.data || !entitiesQuery.data) {
    const queries = [typeQuery, membersQuery, entitiesQuery]
    return (
      <LoadStatus
        failed={queries.some((query) => query.isError)}
        onRetry={() => queries.forEach((query) => void query.refetch())}
      />
    )
  }

  const { name, properties } = typeQuery.data
  const { members } = membersQuery.data
  const { entities } = entitiesQuery.data

  const nameFilter = view.getFilter(nameColumn) ?? ''
  const filtered = entities.filter(
    (entity) =>
      containsText(entity.name, nameFilter) &&
      properties.every((property) => {
        const filter = view.getFilter(property.id)
        return (
          !filter?.trim() || matchesFilter(property, entity.values[property.id], filter, members)
        )
      }),
  )
  const sorted = sortEntities(
    filtered,
    properties.find(({ id }) => id === view.sortedColumn),
    view.descending,
    members,
  )

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <h1 className="min-w-0 text-2xl font-semibold wrap-anywhere">{name}</h1>
        <Link to="entities/new" className={cn(buttonVariants({ size: 'lg' }))}>
          New {typeNameInSentence(name)}
        </Link>
      </div>
      {entities.length === 0 ? (
        <p className="text-muted-foreground">
          There's nothing here yet. Create the first {typeNameInSentence(name)}.
        </p>
      ) : (
        <>
          <ListFilters properties={properties} members={members} view={view} />
          <div className="flex flex-col gap-2">
            <p role="status" className="text-sm text-muted-foreground">
              {filtered.length === entities.length
                ? `${entities.length} in total`
                : `${filtered.length} of ${entities.length}`}
            </p>
            {sorted.length > 0 ? (
              <EntityTable
                label={name}
                entities={sorted}
                properties={properties}
                members={members}
                view={view}
              />
            ) : (
              <div className="flex flex-col items-start gap-4">
                <p>Nothing matches these filters.</p>
                <Button
                  variant="outline"
                  onClick={() => view.clearFilters([nameColumn, ...properties.map(({ id }) => id)])}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
