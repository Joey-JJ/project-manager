import { useMutationState } from '@tanstack/react-query'
import { getUpdateValueKey, type ValueUpdate } from './useUpdateValue'

/** The changes of `useUpdateValue` that aren't saved yet, from old to new. */
export function usePendingValueUpdates(workspaceId: string, typeId: string) {
  return useMutationState({
    filters: { mutationKey: getUpdateValueKey(workspaceId, typeId), status: 'pending' },
    select: (mutation) => mutation.state.variables as ValueUpdate,
  })
}
