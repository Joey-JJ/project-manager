import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

export type CreatePropertyRequest = components['schemas']['CreatePropertyRequest']
type CreatePropertyResponse = components['schemas']['CreatePropertyResponse']

export function useCreateProperty(workspaceId: string, typeId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: CreatePropertyRequest) =>
      api.post<CreatePropertyResponse>(
        `/workspaces/${workspaceId}/types/${typeId}/properties`,
        request,
      ),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'types', typeId] }),
  })
}
