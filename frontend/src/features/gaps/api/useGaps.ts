import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetGapsResponse = components['schemas']['GetGapsResponse']
export type Gap = components['schemas']['GapDetails']

/** All gaps in the workspace, in the order of the types. */
export function useGaps(workspaceId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'gaps'],
    queryFn: () => api.get<GetGapsResponse>(`/workspaces/${workspaceId}/gaps`),
  })
}
