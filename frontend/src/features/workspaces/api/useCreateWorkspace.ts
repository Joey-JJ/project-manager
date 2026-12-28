import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

export type CreateWorkspaceRequest = components['schemas']['CreateWorkspaceRequest']
type CreateWorkspaceResponse = components['schemas']['CreateWorkspaceResponse']

export function useCreateWorkspace() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: CreateWorkspaceRequest) =>
      api.post<CreateWorkspaceResponse>('/workspaces', request),
    // Only the list: nothing changes inside the workspaces that were already there
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workspaces'], exact: true }),
  })
}
