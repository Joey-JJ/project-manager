import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'

export function useDeleteLink(workspaceId: string, linkId: string) {
  const queryClient = useQueryClient()
  const loadLinksAndGapsAgain = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'links'] }),
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'gaps'] }),
    ])

  return useMutation({
    mutationFn: () => api.delete(`/workspaces/${workspaceId}/links/${linkId}`),
    onSuccess: loadLinksAndGapsAgain,
    onError: () => {
      // Another member can have removed it already. This doesn't wait, so the error shows right away.
      void loadLinksAndGapsAgain()
    },
  })
}
