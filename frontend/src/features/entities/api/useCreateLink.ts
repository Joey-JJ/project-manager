import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type CreateLinkRequest = components['schemas']['CreateLinkRequest']
type CreateLinkResponse = components['schemas']['CreateLinkResponse']

export function useCreateLink(workspaceId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: CreateLinkRequest) =>
      api.post<CreateLinkResponse>(`/workspaces/${workspaceId}/links`, request),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'links'] }),
  })
}
