import type { ComponentProps } from 'react'
import { FieldLayout } from '@/shared/forms/FieldLayout'
import { NativeSelect } from '@/shared/ui/native-select'

interface SelectFieldProps extends Omit<ComponentProps<'select'>, 'size'> {
  label: string
  hint?: string
  error?: string
}

export function SelectField({ label, hint, error, ...selectProps }: SelectFieldProps) {
  return (
    <FieldLayout label={label} hint={hint} error={error}>
      {(layoutProps) => <NativeSelect className="w-full" {...layoutProps} {...selectProps} />}
    </FieldLayout>
  )
}
