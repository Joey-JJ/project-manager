import { useParams, useSearchParams } from 'react-router'
import { ApiError } from '@/shared/api/ApiError'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { ModelHint } from '@/shared/components/ModelHint'
import { NotFoundMessage } from '@/shared/components/NotFoundMessage'
import { typeNameInSentence } from '@/shared/model/typeNameInSentence'
import { useType } from '@/shared/model/useType'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { useEntities } from './api/useEntities'
import { Board } from './components/Board'
import { ColumnsSelect } from './components/ColumnsSelect'
import { TypeHeader } from './components/TypeHeader'
import { sortEntities } from './sorting'

const columnsParameter = 'columns'

/** All entities of a type on a board, with a column for each option of one of its choice properties. */
export function BoardPage() {
  const { id: workspaceId } = useCurrentWorkspace()
  const { typeId = '' } = useParams()
  const [parameters, setParameters] = useSearchParams()
  const typeQuery = useType(workspaceId, typeId)
  const entitiesQuery = useEntities(workspaceId, typeId)

  if (typeQuery.error instanceof ApiError && typeQuery.error.status === 404)
    return <NotFoundMessage what="type" typesPath={`/workspaces/${workspaceId}`} />

  if (!typeQuery.data || !entitiesQuery.data) {
    const queries = [typeQuery, entitiesQuery]
    return (
      <LoadStatus
        failed={queries.some((query) => query.isError)}
        onRetry={() => queries.forEach((query) => void query.refetch())}
      />
    )
  }

  const { name, properties } = typeQuery.data
  const { entities } = entitiesQuery.data
  const settingsPath = `/workspaces/${workspaceId}/settings/types/${typeId}`

  const choiceProperties = properties.filter(({ propertyType }) => propertyType === 'choice')
  const property =
    choiceProperties.find(({ id }) => id === parameters.get(columnsParameter)) ??
    choiceProperties.at(0)

  return (
    <div className="flex flex-col gap-6">
      <TypeHeader name={name} typePath={`/workspaces/${workspaceId}/types/${typeId}`} />
      {property ? (
        <>
          {choiceProperties.length > 1 && (
            <ColumnsSelect
              choiceProperties={choiceProperties}
              propertyId={property.id}
              onChange={(propertyId) => setParameters({ [columnsParameter]: propertyId })}
            />
          )}
          {property.options.length === 0 && (
            <ModelHint
              settingsPath={`${settingsPath}/properties/${property.id}/options`}
              settingsLabel="Add options"
            >
              {property.name} has no options yet. On a board, each option is a column.
            </ModelHint>
          )}
          {entities.length === 0 && (
            <p className="text-muted-foreground">
              There's nothing here yet. Create the first {typeNameInSentence(name)}.
            </p>
          )}
          <Board
            // Starts afresh with other columns
            key={property.id}
            workspaceId={workspaceId}
            typeId={typeId}
            property={property}
            entities={sortEntities(entities, undefined, false, [])}
          />
        </>
      ) : (
        <ModelHint settingsPath={settingsPath} settingsLabel="Add a choice property">
          A board has a column for each option of a choice property, and this type doesn't have a
          choice property yet.
        </ModelHint>
      )}
    </div>
  )
}
