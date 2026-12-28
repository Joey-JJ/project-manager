import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'

export function useDeleteRule(workspaceId: string, ruleId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => api.delete(`/workspaces/${workspaceId}/rules/${ruleId}`),
    onSuccess: () => {
      // Saving doesn't wait for the gaps
      void queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'gaps'] })
      return queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'rules'] })
    },
  })
}
