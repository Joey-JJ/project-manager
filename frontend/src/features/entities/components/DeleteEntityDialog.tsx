import { useNavigate } from 'react-router'
import { ConfirmDialog } from '@/shared/components/ConfirmDialog'
import { Button } from '@/shared/ui/button'
import { useDeleteEntity } from '../api/useDeleteEntity'
import type { Entity } from '../api/useEntities'

interface DeleteEntityDialogProps {
  workspaceId: string
  typeId: string
  /** The name of the type, as it's written inside a sentence. */
  typeName: string
  entity: Entity
}

export function DeleteEntityDialog({
  workspaceId,
  typeId,
  typeName,
  entity,
}: DeleteEntityDialogProps) {
  const deleteEntity = useDeleteEntity(workspaceId, typeId, entity.id)
  const navigate = useNavigate()

  return (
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
        await navigate(`/workspaces/${workspaceId}/types/${typeId}`, { replace: true })
      }}
    >
      This also deletes everything that's filled in for this {typeName}, and all its links. What it's
      linked to stays. You can't undo this.
    </ConfirmDialog>
  )
}
