import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type CreateOptionRequest = components['schemas']['CreateOptionRequest']
type CreateOptionResponse = components['schemas']['CreateOptionResponse']

export function useCreateOption(workspaceId: string, typeId: string, propertyId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: CreateOptionRequest) =>
      api.post<CreateOptionResponse>(
        `/workspaces/${workspaceId}/types/${typeId}/properties/${propertyId}/options`,
        request,
      ),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'types', typeId] }),
  })
}
