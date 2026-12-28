import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type CreateLinkRequest = components['schemas']['CreateLinkRequest']
type CreateLinkResponse = components['schemas']['CreateLinkResponse']

export function useCreateLink(workspaceId: string) {
  const queryClient = useQueryClient()
  const loadLinksAndGapsAgain = () => {
    // Saving doesn't wait for the gaps
    void queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'gaps'] })
    // The page of the entity stays open, and a new gap can be about a rule that isn't loaded yet
    void queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'rules'] })
    return queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'links'] })
  }

  return useMutation({
    mutationFn: (request: CreateLinkRequest) =>
      api.post<CreateLinkResponse>(`/workspaces/${workspaceId}/links`, request),
    onSuccess: loadLinksAndGapsAgain,
    onError: () => {
      // Another member can have added it already. This doesn't wait, so the error shows right away.
      void loadLinksAndGapsAgain()
    },
  })
}
