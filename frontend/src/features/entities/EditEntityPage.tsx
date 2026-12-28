import { useNavigate, useParams } from 'react-router'
import { ApiError } from '@/shared/api/ApiError'
import { ConfirmDialog } from '@/shared/components/ConfirmDialog'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { NotFoundMessage } from '@/shared/components/NotFoundMessage'
import { UpLink } from '@/shared/components/UpLink'
import { useType } from '@/shared/model/useType'
import { Button } from '@/shared/ui/button'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { useMembers } from '@/shared/workspace/useMembers'
import { useDeleteEntity } from './api/useDeleteEntity'
import { useEntity } from './api/useEntity'
import { useUpdateEntity } from './api/useUpdateEntity'
import { EntityForm } from './components/EntityForm'
import { typeNameInSentence } from './typeNameInSentence'

export function EditEntityPage() {
  const { id: workspaceId } = useCurrentWorkspace()
  const { typeId = '', entityId = '' } = useParams()
  const typeQuery = useType(workspaceId, typeId)
  const membersQuery = useMembers(workspaceId)
  const entityQuery = useEntity(workspaceId, typeId, entityId)
  const updateEntity = useUpdateEntity(workspaceId, typeId, entityId)
  const deleteEntity = useDeleteEntity(workspaceId, typeId, entityId)
  const navigate = useNavigate()
  const homePath = `/workspaces/${workspaceId}`
  const listPath = `${homePath}/types/${typeId}`

  if (typeQuery.error instanceof ApiError && typeQuery.error.status === 404)
    return <NotFoundMessage what="type" typesPath={homePath} />

  const typeName = typeQuery.data && typeNameInSentence(typeQuery.data.name)

  if (typeName && entityQuery.error instanceof ApiError && entityQuery.error.status === 404)
    return <NotFoundMessage what={typeName} typesPath={homePath} />

  // The form keeps the values it starts with, so those can't be the ones from an earlier visit
  if (
    !typeQuery.data ||
    !typeName ||
    !membersQuery.data ||
    !entityQuery.data ||
    !entityQuery.isFetchedAfterMount
  ) {
    const queries = [typeQuery, membersQuery, entityQuery]
    return (
      <LoadStatus
        failed={queries.some((query) => query.isError)}
        onRetry={() => queries.forEach((query) => void query.refetch())}
      />
    )
  }

  const type = typeQuery.data
  const entity = entityQuery.data

  return (
    <div className="flex flex-col gap-6">
      <UpLink to={listPath}>{type.name}</UpLink>
      <div className="flex max-w-xl items-start justify-between gap-4">
        <h1 className="min-w-0 text-2xl font-semibold wrap-anywhere">Edit {entity.name}</h1>
        <ConfirmDialog
          trigger={
            <Button variant="destructive" size="lg">
              Delete {typeName}
            </Button>
          }
          title={`Delete ${entity.name}?`}
          confirmLabel={`Delete ${typeName}`}
          onConfirm={async () => {
            await deleteEntity.mutateAsync()
            // So the back button doesn't lead to something that's gone
            await navigate(listPath, { replace: true })
          }}
        >
          This also deletes everything that's filled in for this {typeName}. You can't undo this.
        </ConfirmDialog>
      </div>
      <EntityForm
        // Starts afresh for another entity
        key={entity.id}
        properties={type.properties}
        members={membersQuery.data.members}
        entity={entity}
        submitLabel="Save"
        cancelTo={listPath}
        onSubmit={async (changes) => {
          await updateEntity.mutateAsync(changes)
          await navigate(listPath)
        }}
      />
    </div>
  )
}
