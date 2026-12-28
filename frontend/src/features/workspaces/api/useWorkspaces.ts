import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetWorkspacesResponse = components['schemas']['GetWorkspacesResponse']

/** The workspaces the current user is a member of. */
export function useWorkspaces() {
  return useQuery({
    queryKey: ['workspaces'],
    queryFn: () => api.get<GetWorkspacesResponse>('/workspaces'),
  })
}
