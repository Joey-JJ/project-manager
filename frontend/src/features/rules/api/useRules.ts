import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetRulesResponse = components['schemas']['GetRulesResponse']
export type Rule = components['schemas']['RuleDetails']

/** All rules in the workspace, with the names that are needed to show them as sentences. */
export function useRules(workspaceId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'rules'],
    queryFn: () => api.get<GetRulesResponse>(`/workspaces/${workspaceId}/rules`),
  })
}
