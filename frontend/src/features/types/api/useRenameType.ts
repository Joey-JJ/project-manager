import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type RenameTypeRequest = components['schemas']['RenameTypeRequest']

export function useRenameType(workspaceId: string, typeId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: RenameTypeRequest) =>
      api.put(`/workspaces/${workspaceId}/types/${typeId}`, request),
    // Includes the list, because the name is in there too
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'types'] }),
  })
}
