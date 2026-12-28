import type { ComponentProps } from 'react'
import { Input } from '@/shared/ui/input'
import { FieldLayout } from './FieldLayout'

interface FormFieldProps extends ComponentProps<'input'> {
  label: string
  hint?: string
  error?: string
}

export function FormField({ label, hint, error, ...inputProps }: FormFieldProps) {
  return (
    <FieldLayout label={label} hint={hint} error={error}>
      {(layoutProps) => <Input {...layoutProps} {...inputProps} />}
    </FieldLayout>
  )
}
