import { useNavigate } from 'react-router'
import { FormField } from '@/shared/forms/FormField'
import { Button } from '@/shared/ui/button'
import { NativeSelectOption } from '@/shared/ui/native-select'
import { useCreateProperty, type CreatePropertyRequest } from '../api/useCreateProperty'
import { propertyTypes } from '../propertyTypes'
import { FormDialog } from './FormDialog'
import { SelectField } from './SelectField'

interface CreatePropertyDialogProps {
  workspaceId: string
  typeId: string
}

export function CreatePropertyDialog({ workspaceId, typeId }: CreatePropertyDialogProps) {
  const navigate = useNavigate()
  const createProperty = useCreateProperty(workspaceId, typeId)

  const create = async (request: CreatePropertyRequest) => {
    const { id } = await createProperty.mutateAsync(request)
    // A choice property is of no use until it has options
    if (request.propertyType === 'choice') await navigate(`properties/${id}/options`)
  }

  return (
    <FormDialog<CreatePropertyRequest>
      trigger={<Button size="lg">New property</Button>}
      title="New property"
      submitLabel="Create property"
      defaultValues={{ name: '', propertyType: 'text' }}
      onSubmit={create}
    >
      {(form) => (
        <>
          <FormField
            label="Name"
            autoComplete="off"
            error={form.formState.errors.name?.message}
            {...form.register('name', {
              validate: (name) => name.trim() !== '' || 'Enter a name.',
            })}
          />
          <SelectField
            label="Property type"
            hint={`${propertyTypes[form.watch('propertyType')].description} You can't change the property type later.`}
            error={form.formState.errors.propertyType?.message}
            {...form.register('propertyType')}
          >
            {Object.entries(propertyTypes).map(([propertyType, { label }]) => (
              <NativeSelectOption key={propertyType} value={propertyType}>
                {label}
              </NativeSelectOption>
            ))}
          </SelectField>
        </>
      )}
    </FormDialog>
  )
}
