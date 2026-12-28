import { Controller, useWatch, type UseFormReturn } from 'react-hook-form'
import type { components } from '@/shared/api/schema'
import { TypeSelect } from '@/shared/components/TypeSelect'
import { FieldLayout } from '@/shared/forms/FieldLayout'
import { FormDialog } from '@/shared/forms/FormDialog'
import { Button } from '@/shared/ui/button'
import {
  useCreateRelationship,
  type CreateRelationshipRequest,
} from '../api/useCreateRelationship'
import { RelationshipNameFields } from './RelationshipNameFields'

type TypeListItem = components['schemas']['TypeListItem']

interface CreateRelationshipDialogProps {
  workspaceId: string
  types: TypeListItem[]
}

export function CreateRelationshipDialog({ workspaceId, types }: CreateRelationshipDialogProps) {
  const createRelationship = useCreateRelationship(workspaceId)

  return (
    <FormDialog<CreateRelationshipRequest>
      trigger={<Button size="lg">New relationship</Button>}
      title="New relationship"
      submitLabel="Create relationship"
      defaultValues={{ sourceTypeId: '', targetTypeId: '', name: '', inverseName: '' }}
      onSubmit={createRelationship.mutateAsync}
    >
      {(form) => <CreateRelationshipFields form={form} types={types} />}
    </FormDialog>
  )
}

interface CreateRelationshipFieldsProps {
  form: UseFormReturn<CreateRelationshipRequest>
  types: TypeListItem[]
}

function CreateRelationshipFields({ form, types }: CreateRelationshipFieldsProps) {
  const [sourceTypeId, targetTypeId] = useWatch({
    control: form.control,
    name: ['sourceTypeId', 'targetTypeId'],
  })
  const nameOf = (typeId: string) => types.find((type) => type.id === typeId)?.name

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TypeField form={form} types={types} name="sourceTypeId" label="From" />
        <TypeField form={form} types={types} name="targetTypeId" label="To" />
      </div>
      <RelationshipNameFields
        form={form}
        sourceName={nameOf(sourceTypeId)}
        targetName={nameOf(targetTypeId)}
      />
    </>
  )
}

interface TypeFieldProps extends CreateRelationshipFieldsProps {
  name: 'sourceTypeId' | 'targetTypeId'
  label: string
}

function TypeField({ form, types, name, label }: TypeFieldProps) {
  return (
    <Controller
      control={form.control}
      name={name}
      rules={{ required: 'Choose a type.' }}
      render={({ field, fieldState }) => (
        <FieldLayout label={label} error={fieldState.error?.message}>
          {(layoutProps) => (
            <TypeSelect
              {...layoutProps}
              ref={field.ref}
              types={types}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        </FieldLayout>
      )}
    />
  )
}
