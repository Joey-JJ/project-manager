import type { UseQueryResult } from '@tanstack/react-query'
import { LoadStatus } from './LoadStatus'

interface QueriesStatusProps {
  queries: Pick<UseQueryResult, 'isError' | 'refetch'>[]
}

/** Shown in place of a page that needs several queries, as long as one of them has no data. */
export function QueriesStatus({ queries }: QueriesStatusProps) {
  const failed = queries.filter((query) => query.isError)

  return (
    <LoadStatus
      failed={failed.length > 0}
      onRetry={() => failed.forEach((query) => void query.refetch())}
    />
  )
}
