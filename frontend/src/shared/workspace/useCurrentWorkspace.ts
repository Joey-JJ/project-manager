import { createContext, use } from 'react'
import type { components } from '@/shared/api/schema'

/** The open workspace, with the role the current user has in it. */
export type CurrentWorkspace = components['schemas']['GetWorkspaceResponse']

export const CurrentWorkspaceContext = createContext<CurrentWorkspace | null>(null)

/** The workspace in the URL. Works on every page inside a workspace. */
export function useCurrentWorkspace() {
  const workspace = use(CurrentWorkspaceContext)
  if (!workspace) throw new Error('This component is only for pages inside a workspace.')
  return workspace
}
