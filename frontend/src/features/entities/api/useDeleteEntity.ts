import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'

export function useDeleteEntity(workspaceId: string, typeId: string, entityId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () =>
      api.delete(`/workspaces/${workspaceId}/types/${typeId}/entities/${entityId}`),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ['workspaces', workspaceId, 'types', typeId, 'entities'],
        // Not the entity itself, because its page is still open and would say that it doesn't exist
        exact: true,
      }),
  })
}
