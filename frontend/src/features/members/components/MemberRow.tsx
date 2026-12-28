import { getErrorMessage } from '@/shared/api/getErrorMessage'
import type { components } from '@/shared/api/schema'
import { useChangeMemberRole } from '../api/useChangeMemberRole'
import { RoleSelect } from './RoleSelect'

interface MemberRowProps {
  workspaceId: string
  member: components['schemas']['MemberListItem']
}

export function MemberRow({ workspaceId, member }: MemberRowProps) {
  const changeRole = useChangeMemberRole(workspaceId, member.userId)

  return (
    <li className="flex flex-col gap-2 px-4 py-3">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate font-medium">{member.fullName}</p>
          <p className="truncate text-sm text-muted-foreground">{member.email}</p>
        </div>
        <RoleSelect
          aria-label={`Role of ${member.fullName}`}
          // Shows the new role while it's being saved, and the old one again if that fails
          value={changeRole.isPending ? changeRole.variables.role : member.role}
          disabled={changeRole.isPending}
          onChange={(role) => changeRole.mutate({ role })}
        />
      </div>
      {changeRole.isError && (
        <p role="alert" className="text-sm text-destructive">
          {getErrorMessage(changeRole.error)}
        </p>
      )}
    </li>
  )
}
