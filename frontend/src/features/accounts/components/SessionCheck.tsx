import { Button } from '@/shared/ui/button'

interface SessionCheckProps {
  failed: boolean
  onRetry: () => void
}

/** Shown while we don't know yet whether someone is logged in. */
export function SessionCheck({ failed, onRetry }: SessionCheckProps) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-6">
      {failed ? (
        <>
          <p role="alert">Can't reach the server.</p>
          <Button onClick={onRetry}>Try again</Button>
        </>
      ) : (
        <p role="status" className="text-muted-foreground">
          Loading…
        </p>
      )}
    </main>
  )
}
