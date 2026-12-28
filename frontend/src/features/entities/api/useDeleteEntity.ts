import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'

export function useDeleteEntity(workspaceId: string, typeId: string, entityId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () =>
      api.delete(`/workspaces/${workspaceId}/types/${typeId}/entities/${entityId}`),
    // The page of the entity is still open and would say that it doesn't exist, so nothing about the entity itself is
    // loaded again here
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['workspaces', workspaceId, 'types', typeId, 'entities'],
          exact: true,
        }),
        queryClient.invalidateQueries({
          queryKey: ['workspaces', workspaceId, 'links'],
          refetchType: 'none',
        }),
        queryClient.invalidateQueries({
          queryKey: ['workspaces', workspaceId, 'gaps'],
          refetchType: 'none',
        }),
      ])
      // Unlike the gaps of the entity, the number in the navigation stays on screen. Deleting doesn't wait for it.
      void queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'gaps', 'count'] })
    },
  })
}
