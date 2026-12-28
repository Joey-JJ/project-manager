import type { components } from '@/shared/api/schema'
import { useLosses } from '@/shared/model/useLosses'

type GetTypeLossesResponse = components['schemas']['GetTypeLossesResponse']

export function useTypeLosses(workspaceId: string, typeId: string, isWarningOpen: boolean) {
  return useLosses<GetTypeLossesResponse>(workspaceId, `/types/${typeId}`, isWarningOpen)
}
