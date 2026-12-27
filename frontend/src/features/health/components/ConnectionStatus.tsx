import { Button } from '@/shared/ui/button'
import { useHealth } from '../api/useHealth'

export function ConnectionStatus() {
  const { data, isPending, isError, isFetching, refetch } = useHealth()

  let message = 'Connected'
  if (isPending) message = 'Connecting…'
  else if (isError) message = "Can't reach the API"
  else if (!data.databaseAvailable) message = "Can't reach the database"

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <span role="status">{message}</span>
      <Button variant="ghost" size="sm" disabled={isFetching} onClick={() => void refetch()}>
        Check again
      </Button>
    </div>
  )
}
