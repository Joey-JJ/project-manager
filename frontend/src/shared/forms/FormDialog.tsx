import { useState, type ReactElement, type ReactNode } from 'react'
import {
  useForm,
  type DefaultValues,
  type FieldValues,
  type UseFormReturn,
} from 'react-hook-form'
import { applyApiError } from './applyApiError'
import { Button } from '@/shared/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog'

interface FormProps<T extends FieldValues> {
  defaultValues: DefaultValues<T>
  submitLabel: string
  /** The dialog closes when this succeeds, and shows the API's errors when it fails. */
  onSubmit: (values: T) => Promise<unknown>
  children: (form: UseFormReturn<T>) => ReactNode
}

interface FormDialogProps<T extends FieldValues> extends FormProps<T> {
  /** The button that opens the dialog. */
  trigger: ReactElement
  title: string
}

export function FormDialog<T extends FieldValues>({
  trigger,
  title,
  ...formProps
}: FormDialogProps<T>) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="pr-8 leading-snug wrap-anywhere">{title}</DialogTitle>
        </DialogHeader>
        <DialogForm {...formProps} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}

// Separate, because the content of a closed dialog doesn't exist. So the form starts afresh every time.
function DialogForm<T extends FieldValues>({
  defaultValues,
  submitLabel,
  onSubmit,
  onDone,
  children,
}: FormProps<T> & { onDone: () => void }) {
  const form = useForm<T>({ defaultValues })
  const { errors, isSubmitting } = form.formState

  const submit = form.handleSubmit(async (values) => {
    try {
      await onSubmit(values)
      onDone()
    } catch (error) {
      applyApiError(form, error as Error)
    }
  })

  return (
    <form
      noValidate
      className="flex min-w-0 flex-col gap-4"
      onSubmit={(event) => void submit(event)}
    >
      {errors.root && (
        <p role="alert" className="text-sm text-destructive">
          {errors.root.message}
        </p>
      )}
      {children(form)}
      <DialogFooter>
        <DialogClose render={<Button variant="outline" size="lg" />}>Cancel</DialogClose>
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {submitLabel}
        </Button>
      </DialogFooter>
    </form>
  )
}
