import { ApiError } from './ApiError'

/** Whether a request failed because something doesn't exist, or not for this user. */
export function isNotFound(error: unknown) {
  return error instanceof ApiError && error.status === 404
}
