import { useState } from 'react'
import { DeleteModelPartDialog } from '@/shared/components/DeleteModelPartDialog'
import { LossCount } from '@/shared/components/LossCount'
import { typeNameInSentence } from '@/shared/model/typeNameInSentence'
import type { Property } from '@/shared/model/useType'
import { Button } from '@/shared/ui/button'
import { useDeleteProperty } from '../api/useDeleteProperty'
import { usePropertyLosses } from '../api/usePropertyLosses'
import { LostNames } from './LostNames'

interface DeletePropertyDialogProps {
  workspaceId: string
  typeId: string
  typeName: string
  property: Property
}

export function DeletePropertyDialog({
  workspaceId,
  typeId,
  typeName,
  property,
}: DeletePropertyDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const losses = usePropertyLosses(workspaceId, typeId, property.id, isOpen)
  const deleteProperty = useDeleteProperty(workspaceId, typeId, property.id)
  const { entityCount = 0, optionNames = [] } = losses.data ?? {}

  return (
    <DeleteModelPartDialog
      trigger={
        <Button variant="outline" aria-label={`Delete ${property.name}`}>
          Delete
        </Button>
      }
      part="property"
      name={property.name}
      losses={losses}
      nothingLost={`No ${typeNameInSentence(typeName)} has a value for it, and no rule uses it.`}
      onOpenChange={setIsOpen}
      onConfirm={() => deleteProperty.mutateAsync()}
    >
      {(entityCount > 0 || optionNames.length > 0) && (
        <>
          {entityCount > 0 && (
            <LossCount count={entityCount}>
              This removes <span className="font-medium">{property.name}</span> from every{' '}
              {typeNameInSentence(typeName)} that has a value for it
            </LossCount>
          )}
          <LostNames title="Options that are deleted too" names={optionNames} />
        </>
      )}
    </DeleteModelPartDialog>
  )
}
