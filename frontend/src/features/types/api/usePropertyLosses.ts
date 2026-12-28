import type { components } from '@/shared/api/schema'
import { useLosses } from '@/shared/model/useLosses'

type GetPropertyLossesResponse = components['schemas']['GetPropertyLossesResponse']

export function usePropertyLosses(
  workspaceId: string,
  typeId: string,
  propertyId: string,
  isWarningOpen: boolean,
) {
  return useLosses<GetPropertyLossesResponse>(
    workspaceId,
    `/types/${typeId}/properties/${propertyId}`,
    isWarningOpen,
  )
}
