import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

export type CreateRelationshipRequest = components['schemas']['CreateRelationshipRequest']
type CreateRelationshipResponse = components['schemas']['CreateRelationshipResponse']

export function useCreateRelationship(workspaceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: CreateRelationshipRequest) =>
      api.post<CreateRelationshipResponse>(`/workspaces/${workspaceId}/relationships`, request),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'relationships'] }),
  })
}
