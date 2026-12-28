import { useNavigate, useParams } from 'react-router'
import { ApiError } from '@/shared/api/ApiError'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { NotFoundMessage } from '@/shared/components/NotFoundMessage'
import { UpLink } from '@/shared/components/UpLink'
import { typeNameInSentence } from '@/shared/model/typeNameInSentence'
import { useType } from '@/shared/model/useType'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { useMembers } from '@/shared/workspace/useMembers'
import { useCreateEntity } from './api/useCreateEntity'
import { EntityForm } from './components/EntityForm'

export function CreateEntityPage() {
  const { id: workspaceId } = useCurrentWorkspace()
  const { typeId = '' } = useParams()
  const typeQuery = useType(workspaceId, typeId)
  const membersQuery = useMembers(workspaceId)
  const createEntity = useCreateEntity(workspaceId, typeId)
  const navigate = useNavigate()
  const listPath = `/workspaces/${workspaceId}/types/${typeId}`

  if (typeQuery.error instanceof ApiError && typeQuery.error.status === 404)
    return <NotFoundMessage what="type" typesPath={`/workspaces/${workspaceId}`} />

  if (!typeQuery.data || !membersQuery.data) {
    const queries = [typeQuery, membersQuery]
    return (
      <LoadStatus
        failed={queries.some((query) => query.isError)}
        onRetry={() => queries.forEach((query) => void query.refetch())}
      />
    )
  }

  const type = typeQuery.data
  const typeName = typeNameInSentence(type.name)

  return (
    <div className="flex flex-col gap-6">
      <UpLink to={listPath}>{type.name}</UpLink>
      <h1 className="text-2xl font-semibold wrap-anywhere">New {typeName}</h1>
      <EntityForm
        // Starts afresh for another type
        key={type.id}
        properties={type.properties}
        members={membersQuery.data.members}
        submitLabel={`Create ${typeName}`}
        cancelTo={listPath}
        onSubmit={async ({ name = '', values }) => {
          const { id } = await createEntity.mutateAsync({ name, values })
          // So the back button leads to the list or the board, and not to a form that's done
          await navigate(`${listPath}/entities/${id}`, { replace: true })
        }}
      />
    </div>
  )
}
