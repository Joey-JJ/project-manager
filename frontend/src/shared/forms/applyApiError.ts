import { get, type FieldValues, type Path, type UseFormReturn } from 'react-hook-form'
import { ApiError } from '@/shared/api/ApiError'
import { getErrorMessage } from '@/shared/api/getErrorMessage'

/** Shows an API error next to the fields it's about, or above the form if it isn't about a field. */
export function applyApiError<T extends FieldValues>(form: UseFormReturn<T>, error: Error) {
  const values = form.getValues()
  const fieldErrors = error instanceof ApiError ? Object.entries(error.fieldErrors) : []
  const known = fieldErrors.filter(([field]) => get(values, field) !== undefined)

  known.forEach(([field, messages], index) =>
    form.setError(field as Path<T>, { message: messages[0] }, { shouldFocus: index === 0 }),
  )

  if (known.length === 0) {
    form.setError('root', { message: getErrorMessage(error) })
  }
}
