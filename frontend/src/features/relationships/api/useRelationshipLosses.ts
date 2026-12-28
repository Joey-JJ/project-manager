import type { components } from '@/shared/api/schema'
import { useLosses } from '@/shared/model/useLosses'

type GetRelationshipLossesResponse = components['schemas']['GetRelationshipLossesResponse']

export function useRelationshipLosses(
  workspaceId: string,
  relationshipId: string,
  isWarningOpen: boolean,
) {
  return useLosses<GetRelationshipLossesResponse>(
    workspaceId,
    `/relationships/${relationshipId}`,
    isWarningOpen,
  )
}
