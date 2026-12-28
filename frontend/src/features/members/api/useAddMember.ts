import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

export type AddMemberRequest = components['schemas']['AddMemberRequest']

export function useAddMember(workspaceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: AddMemberRequest) =>
      api.post(`/workspaces/${workspaceId}/members`, request),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'members'] }),
  })
}
