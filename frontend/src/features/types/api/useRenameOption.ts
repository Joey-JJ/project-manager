import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type RenameOptionRequest = components['schemas']['RenameOptionRequest']

export function useRenameOption(
  workspaceId: string,
  typeId: string,
  propertyId: string,
  optionId: string,
) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: RenameOptionRequest) =>
      api.put(
        `/workspaces/${workspaceId}/types/${typeId}/properties/${propertyId}/options/${optionId}`,
        request,
      ),
    // The name is also in the rules
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'types', typeId] }),
        queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'rules'] }),
      ]),
  })
}
