import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type ChangeRuleRequest = components['schemas']['ChangeRuleRequest']

export function useChangeRule(workspaceId: string, ruleId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: ChangeRuleRequest) =>
      api.put(`/workspaces/${workspaceId}/rules/${ruleId}`, request),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'rules'] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'gaps'] }),
      ]),
  })
}
