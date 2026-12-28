import { useId, type ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'
import { Label } from '@/shared/ui/label'

interface FieldLayoutProps {
  label: string
  hint?: string
  error?: string
  /** Renders the input with the attributes that connect it to its label and message. */
  children: (inputProps: {
    id: string
    'aria-invalid': boolean
    'aria-describedby': string | undefined
  }) => ReactNode
}

/** The label and message around an input of any kind. */
export function FieldLayout({ label, hint, error, children }: FieldLayoutProps) {
  const id = useId()
  const message = error ?? hint

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children({
        id,
        'aria-invalid': error !== undefined,
        'aria-describedby': message ? `${id}-message` : undefined,
      })}
      {message && (
        <p
          id={`${id}-message`}
          className={cn(
            'text-sm wrap-anywhere',
            error ? 'text-destructive' : 'text-muted-foreground',
          )}
        >
          {message}
        </p>
      )}
    </div>
  )
}
