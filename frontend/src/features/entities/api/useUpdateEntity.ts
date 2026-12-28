import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type UpdateEntityRequest = components['schemas']['UpdateEntityRequest']

/** Changes only the name and values in the request. An empty value means no value. */
export function useUpdateEntity(workspaceId: string, typeId: string, entityId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: UpdateEntityRequest) =>
      api.patch(`/workspaces/${workspaceId}/types/${typeId}/entities/${entityId}`, request),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['workspaces', workspaceId, 'types', typeId, 'entities'],
        }),
        // These show the names of the linked entities
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'links'] }),
        // Also those of other entities, because a condition can be about these values
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'gaps'] }),
      ]),
  })
}
