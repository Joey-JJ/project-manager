import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type CreateEntityRequest = components['schemas']['CreateEntityRequest']
type CreateEntityResponse = components['schemas']['CreateEntityResponse']

export function useCreateEntity(workspaceId: string, typeId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: CreateEntityRequest) =>
      api.post<CreateEntityResponse>(
        `/workspaces/${workspaceId}/types/${typeId}/entities`,
        request,
      ),
    onSuccess: () => {
      // Saving doesn't wait for the gaps
      void queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'gaps'] })
      return queryClient.invalidateQueries({
        queryKey: ['workspaces', workspaceId, 'types', typeId, 'entities'],
      })
    },
  })
}
