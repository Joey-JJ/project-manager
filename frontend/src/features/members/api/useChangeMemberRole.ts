import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type ChangeMemberRoleRequest = components['schemas']['ChangeMemberRoleRequest']

export function useChangeMemberRole(workspaceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    // One at a time, so quick changes are saved in the order they were made
    scope: { id: `change-member-role-${workspaceId}` },
    mutationFn: ({ userId, ...request }: ChangeMemberRoleRequest & { userId: string }) =>
      api.put(`/workspaces/${workspaceId}/members/${userId}/role`, request),
    // The workspace itself too, because it holds the current user's role, and that may be the one that changed
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId] }),
  })
}
