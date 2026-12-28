import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type RenameRelationshipRequest = components['schemas']['RenameRelationshipRequest']

export function useRenameRelationship(workspaceId: string, relationshipId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: RenameRelationshipRequest) =>
      api.put(`/workspaces/${workspaceId}/relationships/${relationshipId}`, request),
    // The name is also in the rules
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'relationships'] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'rules'] }),
      ]),
  })
}
