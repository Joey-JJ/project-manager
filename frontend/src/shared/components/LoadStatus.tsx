import { Button } from '@/shared/ui/button'

interface LoadStatusProps {
  failed: boolean
  onRetry: () => void
}

/** Shown in place of data that is still loading or couldn't be loaded. */
export function LoadStatus({ failed, onRetry }: LoadStatusProps) {
  if (!failed) {
    return (
      <p role="status" className="text-muted-foreground">
        Loading…
      </p>
    )
  }

  return (
    <div className="flex flex-col items-start gap-4">
      <p role="alert">Can't reach the server.</p>
      <Button onClick={onRetry}>Try again</Button>
    </div>
  )
}
