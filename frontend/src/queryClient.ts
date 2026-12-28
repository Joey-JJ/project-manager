import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { endSession, isNotLoggedIn } from '@/features/accounts/api/session'
import { ApiError } from '@/shared/api/ApiError'

function handleError(error: Error) {
  if (isNotLoggedIn(error)) endSession(queryClient)
}

export const queryClient: QueryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleError }),
  mutationCache: new MutationCache({ onError: handleError }),
  defaultOptions: {
    queries: {
      // Trying again doesn't help when the API refuses the request itself
      retry: (failureCount, error) =>
        !(error instanceof ApiError && error.status < 500) && failureCount < 3,
    },
  },
})
