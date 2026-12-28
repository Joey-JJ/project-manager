import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type ReorderOptionsRequest = components['schemas']['ReorderOptionsRequest']

export function useReorderOptions(workspaceId: string, typeId: string, propertyId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: ReorderOptionsRequest) =>
      api.put(
        `/workspaces/${workspaceId}/types/${typeId}/properties/${propertyId}/options/order`,
        request,
      ),
    // Also after a failure, because that can mean the options here are out of date
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'types', typeId] }),
  })
}
