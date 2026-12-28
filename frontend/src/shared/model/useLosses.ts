import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetRulesResponse = components['schemas']['GetRulesResponse']
type GetRelationshipsResponse = components['schemas']['GetRelationshipsResponse']

/** What is lost along with a part of the model, with what's needed to show it as sentences. */
export type Losses<TResponse = unknown> = TResponse & {
  /** The rules that are lost. */
  rules: GetRulesResponse['rules']
  /** All relationships in the workspace, including those that stay. */
  relationships: GetRelationshipsResponse['relationships']
}

export type LossesQuery<TResponse = unknown> = UseQueryResult<Losses<TResponse>>

/**
 * What deleting a part of the model would also delete, at the moment its warning opens. Everything the warning needs
 * is loaded together, so it's never shown, or confirmed, before it's complete.
 *
 * @param partPath The API route of the part, within the workspace.
 */
export function useLosses<TResponse extends { ruleIds: string[] }>(
  workspaceId: string,
  partPath: string,
  isWarningOpen: boolean,
): LossesQuery<TResponse> {
  return useQuery({
    // Not below the key of the part, because that's loaded again after deleting it, when there are no losses to load
    queryKey: ['workspaces', workspaceId, 'losses', partPath],
    queryFn: async () => {
      const [losses, { rules }, { relationships }] = await Promise.all([
        api.get<TResponse>(`/workspaces/${workspaceId}${partPath}/losses`),
        api.get<GetRulesResponse>(`/workspaces/${workspaceId}/rules`),
        api.get<GetRelationshipsResponse>(`/workspaces/${workspaceId}/relationships`),
      ])

      return { ...losses, rules: rules.filter(({ id }) => losses.ruleIds.includes(id)), relationships }
    },
    enabled: isWarningOpen,
    // The warning doesn't change while someone reads it
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  })
}
