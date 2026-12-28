import { LoadStatus } from '@/shared/components/LoadStatus'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { useMembers } from './api/useMembers'
import { AddMemberForm } from './components/AddMemberForm'
import { MemberRow } from './components/MemberRow'

export function MembersPage() {
  const { id: workspaceId } = useCurrentWorkspace()
  const { data, isError, refetch } = useMembers(workspaceId)

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold">Members</h1>
        <p className="mt-2 text-muted-foreground">
          Contributors work with the data. Modellers can also change the model and manage members.
        </p>
      </div>
      {data ? (
        <ul aria-label="Members" className="divide-y rounded-lg border">
          {data.members.map((member) => (
            <MemberRow key={member.userId} workspaceId={workspaceId} member={member} />
          ))}
        </ul>
      ) : (
        <LoadStatus failed={isError} onRetry={() => void refetch()} />
      )}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Add a member</h2>
        <AddMemberForm workspaceId={workspaceId} />
      </section>
    </div>
  )
}
