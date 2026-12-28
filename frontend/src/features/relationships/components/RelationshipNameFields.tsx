import { useWatch, type UseFormReturn } from 'react-hook-form'
import { FormField } from '@/shared/forms/FormField'
import { toRelationshipText } from '@/shared/model/readRelationship'
import type { CreateRelationshipRequest } from '../api/useCreateRelationship'

interface RelationshipNameFieldsProps {
  form: UseFormReturn<CreateRelationshipRequest>
  /** The names of the types, or nothing while they aren't chosen yet. */
  sourceName?: string
  targetName?: string
}

/** The name and the inverse name, with how they will read from both sides while the modeller types. */
export function RelationshipNameFields({
  form,
  sourceName,
  targetName,
}: RelationshipNameFieldsProps) {
  const { errors } = form.formState
  const [name, inverseName] = useWatch({ control: form.control, name: ['name', 'inverseName'] })

  const relationship = sourceName &&
    targetName &&
    name.trim() && {
      name: name.trim(),
      inverseName: inverseName?.trim() || null,
      source: { typeName: sourceName },
      target: { typeName: targetName },
    }

  return (
    <>
      <FormField
        label="Name"
        autoComplete="off"
        hint={
          relationship
            ? `Reads as: ${toRelationshipText(relationship, 'source')}`
            : 'What the connection means, such as “requires”.'
        }
        error={errors.name?.message}
        {...form.register('name', {
          validate: (value) => value.trim() !== '' || 'Enter a name.',
        })}
      />
      <FormField
        label="Inverse name (optional)"
        autoComplete="off"
        hint={
          relationship
            ? `Reads from the other side as: ${toRelationshipText(relationship, 'target')}`
            : 'How it reads from the other side, such as “is required by”.'
        }
        error={errors.inverseName?.message}
        {...form.register('inverseName')}
      />
    </>
  )
}
