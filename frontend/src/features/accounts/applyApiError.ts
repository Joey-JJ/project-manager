import type { FieldValues, Path, UseFormReturn } from 'react-hook-form'
import { ApiError } from '@/shared/api/ApiError'

/** Shows an API error next to the fields it's about, or above the form if it isn't about a field. */
export function applyApiError<T extends FieldValues>(form: UseFormReturn<T>, error: Error) {
  const fields = Object.keys(form.getValues())
  const fieldErrors = error instanceof ApiError ? Object.entries(error.fieldErrors) : []
  const known = fieldErrors.filter(([field]) => fields.includes(field))

  known.forEach(([field, messages], index) =>
    form.setError(field as Path<T>, { message: messages[0] }, { shouldFocus: index === 0 }),
  )

  if (known.length === 0) {
    const message =
      error instanceof ApiError && error.status < 500
        ? error.message
        : 'Something went wrong. Try again.'
    form.setError('root', { message })
  }
}
