import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type RenamePropertyRequest = components['schemas']['RenamePropertyRequest']

export function useRenameProperty(workspaceId: string, typeId: string, propertyId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: RenamePropertyRequest) =>
      api.put(`/workspaces/${workspaceId}/types/${typeId}/properties/${propertyId}`, request),
    // The name is also in the rules
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'types', typeId] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'rules'] }),
      ]),
  })
}
