import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'
import { currentUserKey } from './session'

export type SignUpRequest = components['schemas']['SignUpRequest']

export function useSignUp() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: SignUpRequest) => api.post('/accounts', request),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: currentUserKey }),
  })
}
