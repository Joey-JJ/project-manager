import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'

export function useDeleteLink(workspaceId: string, linkId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => api.delete(`/workspaces/${workspaceId}/links/${linkId}`),
    // Also after an error, because another member can have removed it already
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'links'] }),
  })
}
