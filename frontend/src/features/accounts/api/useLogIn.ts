import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'
import { currentUserKey } from './session'

export type LogInRequest = components['schemas']['LogInRequest']

export function useLogIn() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: LogInRequest) => api.post('/sessions', request),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: currentUserKey }),
  })
}
