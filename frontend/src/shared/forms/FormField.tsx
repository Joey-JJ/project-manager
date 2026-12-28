import { useId, type ComponentProps } from 'react'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'

interface FormFieldProps extends ComponentProps<'input'> {
  label: string
  hint?: string
  error?: string
}

export function FormField({ label, hint, error, ...inputProps }: FormFieldProps) {
  const id = useId()
  const message = error ?? hint

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        aria-invalid={error !== undefined}
        aria-describedby={message ? `${id}-message` : undefined}
        {...inputProps}
      />
      {message && (
        <p
          id={`${id}-message`}
          className={error ? 'text-sm text-destructive' : 'text-sm text-muted-foreground'}
        >
          {message}
        </p>
      )}
    </div>
  )
}
