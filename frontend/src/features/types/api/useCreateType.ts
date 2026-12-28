import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type CreateTypeRequest = components['schemas']['CreateTypeRequest']
type CreateTypeResponse = components['schemas']['CreateTypeResponse']

export function useCreateType(workspaceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: CreateTypeRequest) =>
      api.post<CreateTypeResponse>(`/workspaces/${workspaceId}/types`, request),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'types'] }),
  })
}
