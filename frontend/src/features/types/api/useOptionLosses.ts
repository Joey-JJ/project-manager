import type { components } from '@/shared/api/schema'
import { useLosses } from '@/shared/model/useLosses'

type GetOptionLossesResponse = components['schemas']['GetOptionLossesResponse']

export function useOptionLosses(
  workspaceId: string,
  typeId: string,
  propertyId: string,
  optionId: string,
  isWarningOpen: boolean,
) {
  return useLosses<GetOptionLossesResponse>(
    workspaceId,
    `/types/${typeId}/properties/${propertyId}/options/${optionId}`,
    isWarningOpen,
  )
}
