import type { QueryClient } from '@tanstack/react-query'
import { ApiError } from '@/shared/api/ApiError'

export const currentUserKey = ['accounts', 'current']

export function isNotLoggedIn(error: unknown) {
  return error instanceof ApiError && error.status === 401
}

/** Removes everything loaded for the previous user, so the next one never sees it. */
export function clearUserData(queryClient: QueryClient) {
  queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== currentUserKey[0] })
}

/** Call this when any request finds out that the session has ended. */
export function endSession(queryClient: QueryClient) {
  queryClient.setQueryData(currentUserKey, null)
  clearUserData(queryClient)
}
