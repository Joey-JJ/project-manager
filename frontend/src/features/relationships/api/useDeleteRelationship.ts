import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'

export function useDeleteRelationship(workspaceId: string, relationshipId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => api.delete(`/workspaces/${workspaceId}/relationships/${relationshipId}`),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'relationships'] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'links'] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'rules'] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'gaps'] }),
      ]),
  })
}
