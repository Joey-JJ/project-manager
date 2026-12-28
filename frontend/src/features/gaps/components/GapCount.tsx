import { useGapCount } from '../api/useGapCount'
import { toGapCountText } from '../toGapCountText'

/** The number of gaps in the workspace, or nothing if there are none. */
export function GapCount({ workspaceId }: { workspaceId: string }) {
  const { data } = useGapCount(workspaceId)
  if (!data || data.count === 0) return null

  return (
    <span className="rounded-md bg-gap px-1.5 text-xs/5 font-medium text-gap-foreground">
      {toGapCountText(data.count)}
    </span>
  )
}
