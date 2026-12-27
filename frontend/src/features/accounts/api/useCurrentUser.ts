import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'
import { clearUserData, currentUserKey, isNotLoggedIn } from './session'

type GetCurrentUserResponse = components['schemas']['GetCurrentUserResponse']

/** The logged-in user, or null for a visitor. */
export function useCurrentUser() {
  const queryClient = useQueryClient()

  return useQuery({
    queryKey: currentUserKey,
    queryFn: async () => {
      try {
        return await api.get<GetCurrentUserResponse>('/accounts/current')
      } catch (error) {
        if (!isNotLoggedIn(error)) throw error
        clearUserData(queryClient)
        return null
      }
    },
  })
}
