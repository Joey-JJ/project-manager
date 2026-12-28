import { useMutation, useMutationState, useQueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type UpdateEntityRequest = components['schemas']['UpdateEntityRequest']

export interface ValueUpdate {
  entityId: string
  propertyId: string
  /** Empty for no value. */
  value: string
}

function getMutationKey(workspaceId: string, typeId: string) {
  return ['workspaces', workspaceId, 'types', typeId, 'entities', 'updateValue']
}

/** Changes one value of any entity of a type. Show what's still being saved with `usePendingValueUpdates`. */
export function useUpdateValue(workspaceId: string, typeId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: getMutationKey(workspaceId, typeId),
    // One at a time, so the last change to an entity is also the last one to be saved
    scope: { id: `updateValue-${typeId}` },
    // Offline, saving fails right away. Otherwise it waits and looks as if it worked.
    networkMode: 'always',
    mutationFn: ({ entityId, propertyId, value }: ValueUpdate) => {
      const request: UpdateEntityRequest = { values: { [propertyId]: value } }
      return api.patch(`/workspaces/${workspaceId}/types/${typeId}/entities/${entityId}`, request)
    },
    onSuccess: () => {
      // Saving doesn't wait for the gaps, because the next change only starts after this one
      void queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'gaps'] })
      // Keeps the change pending until the new value is loaded
      return queryClient.invalidateQueries({
        queryKey: ['workspaces', workspaceId, 'types', typeId, 'entities'],
      })
    },
    onError: () => {
      // The entity or the option can be gone, so this also loads the type again. It doesn't wait
      // for that, because the change has to be undone right away.
      void queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'types', typeId] })
    },
  })
}

/** The changes of `useUpdateValue` that aren't saved yet, from old to new. */
export function usePendingValueUpdates(workspaceId: string, typeId: string) {
  return useMutationState({
    filters: { mutationKey: getMutationKey(workspaceId, typeId), status: 'pending' },
    select: (mutation) => mutation.state.variables as ValueUpdate,
  })
}
