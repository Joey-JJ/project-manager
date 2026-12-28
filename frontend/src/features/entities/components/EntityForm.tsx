import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { applyApiError } from '@/shared/forms/applyApiError'
import { FormField } from '@/shared/forms/FormField'
import { cn } from '@/shared/lib/utils'
import type { Property } from '@/shared/model/useType'
import { Button, buttonVariants } from '@/shared/ui/button'
import type { Member } from '@/shared/workspace/useMembers'
import type { EntityFormValues } from '../entityFormValues'
import { ValueField } from './ValueField'

interface EntityFormProps {
  properties: Property[]
  members: Member[]
  /** What the form starts with. Leave this out for a new entity. */
  entity?: EntityFormValues
  submitLabel: string
  cancelTo: string
  /** Only gets the values that were changed, so nothing another member changed in the meantime is undone. */
  onSubmit: (changes: { name?: string; values: Record<string, string> }) => Promise<unknown>
}

/** The form to create or edit an entity, with a field for its name and for each property of its type. */
export function EntityForm({
  properties,
  members,
  entity = { name: '', values: {} },
  submitLabel,
  cancelTo,
  onSubmit,
}: EntityFormProps) {
  const form = useForm<EntityFormValues>({
    defaultValues: {
      name: entity.name,
      values: Object.fromEntries(properties.map(({ id }) => [id, entity.values[id] ?? ''])),
    },
  })
  const { errors, isSubmitting, dirtyFields } = form.formState

  const submit = form.handleSubmit(async ({ name, values }) => {
    const changed = properties.filter(({ id }) => dirtyFields.values?.[id])

    try {
      await onSubmit({
        name: dirtyFields.name ? name : undefined,
        values: Object.fromEntries(changed.map(({ id }) => [id, values[id]])),
      })
    } catch (error) {
      applyApiError(form, error as Error)
    }
  })

  return (
    <form
      noValidate
      className="flex max-w-xl flex-col gap-4"
      onSubmit={(event) => void submit(event)}
    >
      {errors.root && (
        <p role="alert" className="text-sm text-destructive">
          {errors.root.message}
        </p>
      )}
      <FormField
        label="Name"
        autoComplete="off"
        error={errors.name?.message}
        {...form.register('name', {
          validate: (name) => name.trim() !== '' || 'Enter a name.',
        })}
      />
      {properties.map((property) => (
        <ValueField
          key={property.id}
          control={form.control}
          property={property}
          members={members}
        />
      ))}
      <div className="flex gap-2">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {submitLabel}
        </Button>
        <Link to={cancelTo} className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}>
          Cancel
        </Link>
      </div>
    </form>
  )
}
