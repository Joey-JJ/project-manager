import { ApiError } from './ApiError'

/** What to tell the user about a failed request. */
export function getErrorMessage(error: Error) {
  return error instanceof ApiError && error.status < 500
    ? error.message
    : 'Something went wrong. Try again.'
}
