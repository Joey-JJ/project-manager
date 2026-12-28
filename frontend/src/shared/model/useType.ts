import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetTypeResponse = components['schemas']['GetTypeResponse']
export type Property = components['schemas']['PropertyDetails']
export type Option = components['schemas']['OptionDetails']

/**
 * One type with its properties, and the options of its choice properties. Loads nothing while the ID is empty, because
 * someone still has to choose the type.
 */
export function useType(workspaceId: string, typeId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'types', typeId],
    queryFn: () => api.get<GetTypeResponse>(`/workspaces/${workspaceId}/types/${typeId}`),
    enabled: typeId !== '',
  })
}
