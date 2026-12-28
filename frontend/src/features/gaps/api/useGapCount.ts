import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetGapCountResponse = components['schemas']['GetGapCountResponse']

/** Only the number of gaps, because every page of the workspace shows it. */
export function useGapCount(workspaceId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'gaps', 'count'],
    queryFn: () => api.get<GetGapCountResponse>(`/workspaces/${workspaceId}/gaps/count`),
  })
}
