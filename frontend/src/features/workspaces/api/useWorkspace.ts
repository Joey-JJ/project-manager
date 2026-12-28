import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetWorkspaceResponse = components['schemas']['GetWorkspaceResponse']

export function useWorkspace(workspaceId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId],
    queryFn: () => api.get<GetWorkspaceResponse>(`/workspaces/${workspaceId}`),
  })
}
