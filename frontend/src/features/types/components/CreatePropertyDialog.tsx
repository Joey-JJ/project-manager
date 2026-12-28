import { Controller } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { FieldLayout } from '@/shared/forms/FieldLayout'
import { FormDialog } from '@/shared/forms/FormDialog'
import { FormField } from '@/shared/forms/FormField'
import { Button } from '@/shared/ui/button'
import { useCreateProperty, type CreatePropertyRequest } from '../api/useCreateProperty'
import { propertyTypes } from '../propertyTypes'
import { PropertyTypeSelect } from './PropertyTypeSelect'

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
          <Controller
            control={form.control}
            name="propertyType"
            render={({ field, fieldState }) => (
              <FieldLayout
                label="Property type"
                hint={`${propertyTypes[field.value].description} You can't change the property type later.`}
                error={fieldState.error?.message}
              >
                {(layoutProps) => (
                  <PropertyTypeSelect
                    {...layoutProps}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              </FieldLayout>
            )}
          />
        </>
      )}
    </FormDialog>
  )
}
