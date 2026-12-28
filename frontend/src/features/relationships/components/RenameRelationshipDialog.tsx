import { FormDialog } from '@/shared/forms/FormDialog'
import { toRelationshipText } from '@/shared/model/readRelationship'
import type { Relationship } from '@/shared/model/useRelationships'
import { Button } from '@/shared/ui/button'
import type { CreateRelationshipRequest } from '../api/useCreateRelationship'
import { useRenameRelationship } from '../api/useRenameRelationship'
import { RelationshipNameFields } from './RelationshipNameFields'

interface RenameRelationshipDialogProps {
  workspaceId: string
  relationship: Relationship
}

/** Changes the name and the inverse name. The types can't change, because links depend on them. */
export function RenameRelationshipDialog({
  workspaceId,
  relationship,
}: RenameRelationshipDialogProps) {
  const renameRelationship = useRenameRelationship(workspaceId, relationship.id)
  const { name, inverseName, source, target } = relationship
  const title = `Rename ${toRelationshipText(relationship, 'source')}`

  return (
    <FormDialog<CreateRelationshipRequest>
      trigger={
        <Button variant="outline" aria-label={title}>
          Rename
        </Button>
      }
      title={title}
      submitLabel="Rename"
      defaultValues={{
        sourceTypeId: source.typeId,
        targetTypeId: target.typeId,
        name,
        inverseName: inverseName ?? '',
      }}
      onSubmit={(values) =>
        renameRelationship.mutateAsync({
          name: values.name,
          inverseName: values.inverseName ?? null,
        })
      }
    >
      {(form) => (
        <RelationshipNameFields
          form={form}
          sourceName={source.typeName}
          targetName={target.typeName}
        />
      )}
    </FormDialog>
  )
}
