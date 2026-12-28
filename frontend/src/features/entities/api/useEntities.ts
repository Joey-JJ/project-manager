import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetEntitiesResponse = components['schemas']['GetEntitiesResponse']
export type Entity = components['schemas']['EntityListItem']

/** All entities of a type, with their values. */
export function useEntities(workspaceId: string, typeId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'types', typeId, 'entities'],
    queryFn: () =>
      api.get<GetEntitiesResponse>(`/workspaces/${workspaceId}/types/${typeId}/entities`),
  })
}
