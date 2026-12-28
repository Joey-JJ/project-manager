import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetLinksResponse = components['schemas']['GetLinksResponse']
export type LinkDetails = components['schemas']['LinkDetails']

/** All links of an entity, on both sides of every relationship. */
export function useLinks(workspaceId: string, entityId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'links', { entityId }],
    queryFn: () =>
      api.get<GetLinksResponse>(`/workspaces/${workspaceId}/links?entityId=${entityId}`),
  })
}
