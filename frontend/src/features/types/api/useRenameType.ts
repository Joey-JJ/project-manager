import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type RenameTypeRequest = components['schemas']['RenameTypeRequest']

export function useRenameType(workspaceId: string, typeId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: RenameTypeRequest) =>
      api.put(`/workspaces/${workspaceId}/types/${typeId}`, request),
    // The name is also in the list of types, the relationships and the rules
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'types'] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'relationships'] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'rules'] }),
      ]),
  })
}
