import { Controller, type UseFormReturn } from 'react-hook-form'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { RelationshipSentence } from '@/shared/components/RelationshipSentence'
import { FieldLayout } from '@/shared/forms/FieldLayout'
import { FormDialog } from '@/shared/forms/FormDialog'
import { toRelationshipText } from '@/shared/model/readRelationship'
import { typeNameInSentence } from '@/shared/model/typeNameInSentence'
import { Button } from '@/shared/ui/button'
import { useCreateLink } from '../api/useCreateLink'
import { useEntities } from '../api/useEntities'
import { getOtherSide, toSentenceAboutEntity, type RelationshipSide } from '../relationshipSides'
import { EntityCombobox } from './EntityCombobox'

interface LinkFormValues {
  entityId: string
}

interface CreateLinkDialogProps {
  workspaceId: string
  /** The entity whose page this is on. */
  entityId: string
  /** The relationship, with the side this entity is on. */
  relationshipSide: RelationshipSide
  /** What's already linked, so it isn't offered again. */
  linkedEntityIds: string[]
}

/** Links an entity to another one, on the other side of a relationship. */
export function CreateLinkDialog({
  workspaceId,
  entityId,
  relationshipSide,
  linkedEntityIds,
}: CreateLinkDialogProps) {
  const createLink = useCreateLink(workspaceId)
  const { relationship, side } = relationshipSide
  const { typeId, typeName } = relationship[getOtherSide(side)]
  const sentence = toSentenceAboutEntity(relationshipSide)
  const title = `Link ${typeNameInSentence(typeName)}`

  return (
    <FormDialog<LinkFormValues>
      trigger={
        <Button variant="outline" aria-label={`${title}: ${toRelationshipText(sentence, side)}`}>
          {title}
        </Button>
      }
      title={title}
      submitLabel="Link"
      defaultValues={{ entityId: '' }}
      onSubmit={(values) =>
        createLink.mutateAsync({
          relationshipId: relationship.id,
          sourceEntityId: side === 'source' ? entityId : values.entityId,
          targetEntityId: side === 'source' ? values.entityId : entityId,
        })
      }
    >
      {(form) => (
        <>
          <p className="text-muted-foreground wrap-anywhere">
            <RelationshipSentence relationship={sentence} side={side} />
          </p>
          <LinkedEntityField
            form={form}
            workspaceId={workspaceId}
            typeId={typeId}
            typeName={typeName}
            excludedIds={[entityId, ...linkedEntityIds]}
          />
        </>
      )}
    </FormDialog>
  )
}

interface LinkedEntityFieldProps {
  form: UseFormReturn<LinkFormValues>
  workspaceId: string
  typeId: string
  typeName: string
  excludedIds: string[]
}

// Loads the entities itself, so that only happens once the dialog is open
function LinkedEntityField({
  form,
  workspaceId,
  typeId,
  typeName,
  excludedIds,
}: LinkedEntityFieldProps) {
  const { data, isError, refetch } = useEntities(workspaceId, typeId)

  const entities = data?.entities.filter(({ id }) => !excludedIds.includes(id)) ?? []
  const otherType = typeNameInSentence(typeName)

  return (
    <Controller
      control={form.control}
      name="entityId"
      // Also stops the form while there's nothing to choose from
      rules={{ required: 'Choose one from the list.' }}
      render={({ field, fieldState }) => {
        if (!data) return <LoadStatus failed={isError} onRetry={() => void refetch()} />

        if (entities.length === 0) {
          return (
            <p>
              {data.entities.length === 0
                ? `There's no ${otherType} to link yet.`
                : `There's no other ${otherType} left to link.`}
            </p>
          )
        }

        return (
          <FieldLayout label={typeName} error={fieldState.error?.message}>
            {(layoutProps) => (
              <EntityCombobox
                {...layoutProps}
                ref={field.ref}
                // Appears after the dialog opens, which has moved the focus somewhere else by then
                autoFocus
                entities={entities}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
              />
            )}
          </FieldLayout>
        )
      }}
    />
  )
}
