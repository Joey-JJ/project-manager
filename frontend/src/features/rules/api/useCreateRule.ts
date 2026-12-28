import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

export type CreateRuleRequest = components['schemas']['CreateRuleRequest']
type CreateRuleResponse = components['schemas']['CreateRuleResponse']

export function useCreateRule(workspaceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: CreateRuleRequest) =>
      api.post<CreateRuleResponse>(`/workspaces/${workspaceId}/rules`, request),
    onSuccess: () => {
      // Saving doesn't wait for the gaps
      void queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'gaps'] })
      return queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'rules'] })
    },
  })
}
