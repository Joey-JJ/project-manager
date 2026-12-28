import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'

export function WorkspacePage() {
  const workspace = useCurrentWorkspace()

  return (
    <>
      <h1 className="text-2xl font-semibold break-words">{workspace.name}</h1>
      <p className="mt-2 text-muted-foreground">
        This workspace is empty: it has no types and no data yet.
      </p>
    </>
  )
}
