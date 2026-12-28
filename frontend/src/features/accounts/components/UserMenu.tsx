import { Button } from '@/shared/ui/button'
import { useCurrentUser } from '../api/useCurrentUser'
import { useLogOut } from '../api/useLogOut'

export function UserMenu() {
  const { data: user } = useCurrentUser()
  const logOut = useLogOut()

  return (
    <div className="flex items-center gap-2 text-sm">
      {logOut.isError && (
        <span role="alert" className="text-destructive">
          Couldn't log out. Try again.
        </span>
      )}
      <span className="max-w-48 truncate">{user?.fullName}</span>
      <Button
        variant="outline"
        size="sm"
        disabled={logOut.isPending}
        onClick={() => logOut.mutate()}
      >
        Log out
      </Button>
    </div>
  )
}
