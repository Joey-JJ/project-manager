import { useState } from 'react'
import { DeleteModelPartDialog } from '@/shared/components/DeleteModelPartDialog'
import { LossCount } from '@/shared/components/LossCount'
import { typeNameInSentence } from '@/shared/model/typeNameInSentence'
import type { Option, Property } from '@/shared/model/useType'
import { Button } from '@/shared/ui/button'
import { useDeleteOption } from '../api/useDeleteOption'
import { useOptionLosses } from '../api/useOptionLosses'

interface DeleteOptionDialogProps {
  workspaceId: string
  typeId: string
  typeName: string
  property: Property
  option: Option
}

export function DeleteOptionDialog({
  workspaceId,
  typeId,
  typeName,
  property,
  option,
}: DeleteOptionDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const losses = useOptionLosses(workspaceId, typeId, property.id, option.id, isOpen)
  const deleteOption = useDeleteOption(workspaceId, typeId, property.id, option.id)
  const entityCount = losses.data?.entityCount ?? 0

  return (
    <DeleteModelPartDialog
      trigger={
        <Button variant="outline" aria-label={`Delete ${option.name}`}>
          Delete
        </Button>
      }
      part="option"
      name={option.name}
      losses={losses}
      nothingLost={`No ${typeNameInSentence(typeName)} has this option, and no rule uses it.`}
      onOpenChange={setIsOpen}
      onConfirm={() => deleteOption.mutateAsync()}
    >
      {entityCount > 0 && (
        <LossCount count={entityCount}>
          This clears <span className="font-medium">{property.name}</span> on every{' '}
          {typeNameInSentence(typeName)} where it is{' '}
          <span className="font-medium">{option.name}</span>
        </LossCount>
      )}
    </DeleteModelPartDialog>
  )
}
