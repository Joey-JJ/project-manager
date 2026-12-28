import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetEntityResponse = components['schemas']['GetEntityResponse']

export function useEntity(workspaceId: string, typeId: string, entityId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'types', typeId, 'entities', entityId],
    queryFn: () =>
      api.get<GetEntityResponse>(
        `/workspaces/${workspaceId}/types/${typeId}/entities/${entityId}`,
      ),
  })
}
