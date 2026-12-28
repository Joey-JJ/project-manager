import { getErrorMessage } from '@/shared/api/getErrorMessage'
import type { components } from '@/shared/api/schema'
import { useChangeMemberRole } from '../api/useChangeMemberRole'
import { RoleSelect } from './RoleSelect'

interface MemberListProps {
  workspaceId: string
  members: components['schemas']['MemberListItem'][]
}

export function MemberList({ workspaceId, members }: MemberListProps) {
  // Shared by all members, so the next change also clears the error of the previous one
  const { variables: change, isPending, error, mutate } = useChangeMemberRole(workspaceId)

  return (
    <ul aria-label="Members" className="divide-y rounded-lg border">
      {members.map((member) => {
        const isChanged = change?.userId === member.userId

        return (
          <li key={member.userId} className="flex flex-col gap-2 px-4 py-3">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate font-medium">{member.fullName}</p>
                <p className="truncate text-sm text-muted-foreground">{member.email}</p>
              </div>
              <RoleSelect
                aria-label={`Role of ${member.fullName}`}
                // Shows the new role while it's being saved, and the old one again if that fails
                value={isChanged && isPending ? change.role : member.role}
                onChange={(role) => mutate({ userId: member.userId, role })}
              />
            </div>
            {isChanged && error && (
              <p role="alert" className="text-sm text-destructive">
                {getErrorMessage(error)}
              </p>
            )}
          </li>
        )
      })}
    </ul>
  )
}
