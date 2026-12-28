import { useParams } from 'react-router'
import { ApiError } from '@/shared/api/ApiError'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { NotFoundMessage } from '@/shared/components/NotFoundMessage'
import { UpLink } from '@/shared/components/UpLink'
import { useType } from '@/shared/model/useType'
import { Button } from '@/shared/ui/button'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { useRenameType } from './api/useRenameType'
import { CreatePropertyDialog } from './components/CreatePropertyDialog'
import { DeleteTypeDialog } from './components/DeleteTypeDialog'
import { NameDialog } from './components/NameDialog'
import { PropertyListItem } from './components/PropertyListItem'

export function TypePage() {
  const { id: workspaceId } = useCurrentWorkspace()
  const { typeId = '' } = useParams()
  const { data: type, error, refetch } = useType(workspaceId, typeId)
  const renameType = useRenameType(workspaceId, typeId)
  const typesPath = `/workspaces/${workspaceId}/settings/types`

  if (error instanceof ApiError && error.status === 404)
    return <NotFoundMessage what="type" typesPath={typesPath} />

  if (!type) return <LoadStatus failed={error !== null} onRetry={() => void refetch()} />

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <UpLink to={typesPath}>All types</UpLink>
      <div className="flex items-start justify-between gap-4">
        <h1 className="min-w-0 text-2xl font-semibold wrap-anywhere">{type.name}</h1>
        <div className="flex shrink-0 gap-2">
          <NameDialog
            trigger={
              <Button variant="outline" size="lg">
                Rename type
              </Button>
            }
            title={`Rename ${type.name}`}
            submitLabel="Rename"
            name={type.name}
            onSubmit={renameType.mutateAsync}
          />
          <DeleteTypeDialog workspaceId={workspaceId} typeId={typeId} name={type.name} />
        </div>
      </div>
      <section aria-labelledby="properties" className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="properties" className="text-lg font-semibold">
              Properties
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              What you want to know about this type. A name is always included, so you don't have to
              add it.
            </p>
          </div>
          <CreatePropertyDialog workspaceId={workspaceId} typeId={typeId} />
        </div>
        {type.properties.length === 0 ? (
          <p className="text-muted-foreground">This type has no properties yet.</p>
        ) : (
          <ul className="divide-y rounded-lg border">
            {type.properties.map((property) => (
              <PropertyListItem
                key={property.id}
                workspaceId={workspaceId}
                typeId={typeId}
                typeName={type.name}
                property={property}
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
