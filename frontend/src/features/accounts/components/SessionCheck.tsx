import { LoadStatus } from '@/shared/components/LoadStatus'

interface SessionCheckProps {
  failed: boolean
  onRetry: () => void
}

/** Shown while we don't know yet whether someone is logged in. */
export function SessionCheck(props: SessionCheckProps) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6">
      <LoadStatus {...props} />
    </main>
  )
}
