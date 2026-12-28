import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'

export function useDeleteOption(
  workspaceId: string,
  typeId: string,
  propertyId: string,
  optionId: string,
) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () =>
      api.delete(
        `/workspaces/${workspaceId}/types/${typeId}/properties/${propertyId}/options/${optionId}`,
      ),
    // The values are part of the entities, which are below the type
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'types', typeId] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'rules'] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'gaps'] }),
      ]),
  })
}
