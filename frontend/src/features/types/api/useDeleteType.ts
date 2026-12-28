import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'

export function useDeleteType(workspaceId: string, typeId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => api.delete(`/workspaces/${workspaceId}/types/${typeId}`),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['workspaces', workspaceId, 'types'],
          exact: true,
        }),
        // The page of the type is still open and would say that it doesn't exist, so the type itself isn't loaded
        // again here
        queryClient.invalidateQueries({
          queryKey: ['workspaces', workspaceId, 'types', typeId],
          refetchType: 'none',
        }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'relationships'] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'links'] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'rules'] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'gaps'] }),
      ]),
  })
}
