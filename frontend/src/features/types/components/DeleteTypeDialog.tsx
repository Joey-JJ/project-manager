import { useState } from 'react'
import { useNavigate } from 'react-router'
import { DeleteModelPartDialog } from '@/shared/components/DeleteModelPartDialog'
import { LossCount } from '@/shared/components/LossCount'
import { LossList } from '@/shared/components/LossList'
import { RelationshipSentence } from '@/shared/components/RelationshipSentence'
import { typeNameInSentence } from '@/shared/model/typeNameInSentence'
import { Button } from '@/shared/ui/button'
import { useDeleteType } from '../api/useDeleteType'
import { useTypeLosses } from '../api/useTypeLosses'
import { LostNames } from './LostNames'

interface DeleteTypeDialogProps {
  workspaceId: string
  typeId: string
  name: string
}

export function DeleteTypeDialog({ workspaceId, typeId, name }: DeleteTypeDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const losses = useTypeLosses(workspaceId, typeId, isOpen)
  const deleteType = useDeleteType(workspaceId, typeId)
  const navigate = useNavigate()

  const { data } = losses
  const losesData =
    data &&
    (data.entityCount > 0 || data.propertyNames.length > 0 || data.relationshipIds.length > 0)

  return (
    <DeleteModelPartDialog
      trigger={
        <Button variant="destructive" size="lg">
          Delete type
        </Button>
      }
      part="type"
      name={name}
      losses={losses}
      nothingLost={`There is no ${typeNameInSentence(name)} yet, and it has no properties, relationships or rules.`}
      onOpenChange={setIsOpen}
      onConfirm={async () => {
        await deleteType.mutateAsync()
        // So the back button doesn't lead to something that's gone
        await navigate(`/workspaces/${workspaceId}/settings/types`, { replace: true })
      }}
    >
      {losesData && (
        <>
          {data.entityCount > 0 && (
            <LossCount count={data.entityCount}>
              This deletes every {typeNameInSentence(name)}, with everything that's filled in for it
            </LossCount>
          )}
          {data.linkCount > 0 && (
            <LossCount count={data.linkCount}>
              This deletes every link based on its relationships
            </LossCount>
          )}
          <LostNames title="Properties that are deleted too, with their options" names={data.propertyNames} />
          <LossList title="Relationships that are deleted too">
            {data.relationships
              .filter(({ id }) => data.relationshipIds.includes(id))
              .map((relationship) => (
                <RelationshipSentence
                  key={relationship.id}
                  relationship={relationship}
                  side="source"
                />
              ))}
          </LossList>
        </>
      )}
    </DeleteModelPartDialog>
  )
}
