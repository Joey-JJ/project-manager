import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type ChangeMemberRoleRequest = components['schemas']['ChangeMemberRoleRequest']

export function useChangeMemberRole(workspaceId: string, userId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: ChangeMemberRoleRequest) =>
      api.put(`/workspaces/${workspaceId}/members/${userId}/role`, request),
    // The workspace itself too, because it holds the current user's role, and that may be the one that changed
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId] }),
  })
}
