import { useState } from 'react'
import { DeleteModelPartDialog } from '@/shared/components/DeleteModelPartDialog'
import { LossCount } from '@/shared/components/LossCount'
import { toRelationshipText } from '@/shared/model/readRelationship'
import type { Relationship } from '@/shared/model/useRelationships'
import { Button } from '@/shared/ui/button'
import { useDeleteRelationship } from '../api/useDeleteRelationship'
import { useRelationshipLosses } from '../api/useRelationshipLosses'

interface DeleteRelationshipDialogProps {
  workspaceId: string
  relationship: Relationship
}

export function DeleteRelationshipDialog({
  workspaceId,
  relationship,
}: DeleteRelationshipDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const losses = useRelationshipLosses(workspaceId, relationship.id, isOpen)
  const deleteRelationship = useDeleteRelationship(workspaceId, relationship.id)
  const linkCount = losses.data?.linkCount ?? 0
  const sentence = toRelationshipText(relationship, 'source')

  return (
    <DeleteModelPartDialog
      trigger={
        <Button variant="outline" aria-label={`Delete ${sentence}`}>
          Delete
        </Button>
      }
      part="relationship"
      name={sentence}
      losses={losses}
      nothingLost="It has no links, and no rule is about it."
      onOpenChange={setIsOpen}
      onConfirm={() => deleteRelationship.mutateAsync()}
    >
      {linkCount > 0 && (
        <LossCount count={linkCount}>This deletes every link that is based on it</LossCount>
      )}
    </DeleteModelPartDialog>
  )
}
