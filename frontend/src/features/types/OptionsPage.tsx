import { useParams } from 'react-router'
import { ApiError } from '@/shared/api/ApiError'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { NotFoundMessage } from '@/shared/components/NotFoundMessage'
import { UpLink } from '@/shared/components/UpLink'
import { useType } from '@/shared/model/useType'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { CreateOptionForm } from './components/CreateOptionForm'
import { OptionList } from './components/OptionList'

/** The options of one choice property. */
export function OptionsPage() {
  const { id: workspaceId } = useCurrentWorkspace()
  const { typeId = '', propertyId = '' } = useParams()
  const { data: type, error, refetch } = useType(workspaceId, typeId)
  const typesPath = `/workspaces/${workspaceId}/settings/types`

  if (error instanceof ApiError && error.status === 404)
    return <NotFoundMessage what="type" typesPath={typesPath} />

  if (!type) return <LoadStatus failed={error !== null} onRetry={() => void refetch()} />

  const property = type.properties.find(({ id }) => id === propertyId)
  if (property?.propertyType !== 'choice')
    return <NotFoundMessage what="choice property" typesPath={typesPath} />

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <UpLink to={`${typesPath}/${typeId}`}>{type.name}</UpLink>
      <div>
        <h1 className="text-2xl font-semibold wrap-anywhere">Options of {property.name}</h1>
        <p className="mt-2 text-muted-foreground">
          What people can choose from, in this order. On a board, each option is a column.
        </p>
      </div>
      {property.options.length === 0 ? (
        <p className="text-muted-foreground">This property has no options yet.</p>
      ) : (
        <OptionList
          workspaceId={workspaceId}
          typeId={typeId}
          typeName={type.name}
          property={property}
        />
      )}
      <CreateOptionForm workspaceId={workspaceId} typeId={typeId} propertyId={propertyId} />
    </div>
  )
}
