import type { ReactElement } from 'react'
import { FormDialog } from '@/shared/forms/FormDialog'
import { FormField } from '@/shared/forms/FormField'

interface NameDialogProps {
  trigger: ReactElement
  title: string
  submitLabel: string
  /** The current name, when renaming. */
  name?: string
  onSubmit: (request: { name: string }) => Promise<unknown>
}

/** Asks for the name of something new, or the new name of something that exists. */
export function NameDialog({ name = '', ...dialogProps }: NameDialogProps) {
  return (
    <FormDialog defaultValues={{ name }} {...dialogProps}>
      {(form) => (
        <FormField
          label="Name"
          autoComplete="off"
          error={form.formState.errors.name?.message}
          {...form.register('name', {
            validate: (value) => value.trim() !== '' || 'Enter a name.',
          })}
        />
      )}
    </FormDialog>
  )
}
