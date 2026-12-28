import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetRelationshipsResponse = components['schemas']['GetRelationshipsResponse']
export type Relationship = components['schemas']['RelationshipDetails']

/** All relationships in the workspace, with the names of the types they connect. */
export function useRelationships(workspaceId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'relationships'],
    queryFn: () => api.get<GetRelationshipsResponse>(`/workspaces/${workspaceId}/relationships`),
  })
}
