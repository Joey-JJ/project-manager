import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetGapsResponse = components['schemas']['GetGapsResponse']

/** The gaps of one entity, in the order of the rules. */
export function useEntityGaps(workspaceId: string, entityId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'gaps', { entityId }],
    queryFn: () =>
      api.get<GetGapsResponse>(`/workspaces/${workspaceId}/gaps?entityId=${entityId}`),
  })
}
