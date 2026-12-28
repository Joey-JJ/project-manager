import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetTypesResponse = components['schemas']['GetTypesResponse']
export type TypeListItem = components['schemas']['TypeListItem']

/** All types in the workspace, without their properties. */
export function useTypes(workspaceId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'types'],
    queryFn: () => api.get<GetTypesResponse>(`/workspaces/${workspaceId}/types`),
  })
}
