import { useForm } from 'react-hook-form'
import { applyApiError } from '@/shared/forms/applyApiError'
import { FormField } from '@/shared/forms/FormField'
import { Button } from '@/shared/ui/button'
import { useCreateOption } from '../api/useCreateOption'

interface CreateOptionFormProps {
  workspaceId: string
  typeId: string
  propertyId: string
}

/** Stays open after adding an option, because a choice property usually needs several. */
export function CreateOptionForm({ workspaceId, typeId, propertyId }: CreateOptionFormProps) {
  const createOption = useCreateOption(workspaceId, typeId, propertyId)
  const form = useForm({ defaultValues: { name: '' } })
  const { errors } = form.formState

  const submit = form.handleSubmit((request) => {
    // Right away, so the next option can be typed while this one is being added
    form.reset()
    form.setFocus('name')

    createOption.mutate(request, {
      onError: (error) => {
        form.setValue('name', request.name)
        applyApiError(form, error)
      },
    })
  })

  return (
    <form noValidate className="flex flex-col gap-4" onSubmit={(event) => void submit(event)}>
      {errors.root && (
        <p role="alert" className="text-sm text-destructive">
          {errors.root.message}
        </p>
      )}
      <FormField
        label="New option"
        autoComplete="off"
        error={errors.name?.message}
        {...form.register('name', {
          validate: (name) => name.trim() !== '' || 'Enter a name.',
        })}
      />
      <Button type="submit" size="lg" className="self-start" disabled={createOption.isPending}>
        Add option
      </Button>
    </form>
  )
}
