import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetMembersResponse = components['schemas']['GetMembersResponse']
export type Member = components['schemas']['MemberListItem']

export function useMembers(workspaceId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'members'],
    queryFn: () => api.get<GetMembersResponse>(`/workspaces/${workspaceId}/members`),
  })
}
