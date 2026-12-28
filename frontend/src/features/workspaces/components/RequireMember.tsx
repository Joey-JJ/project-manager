import { Link, Outlet, useParams } from 'react-router'
import { ApiError } from '@/shared/api/ApiError'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { PageLayout } from '@/shared/components/PageLayout'
import { CurrentWorkspaceContext } from '@/shared/workspace/useCurrentWorkspace'
import { useWorkspace } from '../api/useWorkspace'

/** Wraps the routes inside a workspace. Only opens them for members, and tells them which workspace it is. */
export function RequireMember() {
  const { workspaceId = '' } = useParams()
  const { data: workspace, error, refetch } = useWorkspace(workspaceId)

  // Comes first, because someone can lose access to a workspace that was loaded before
  if (error instanceof ApiError && error.status === 404) {
    return (
      <PageLayout>
        <h1 className="text-2xl font-semibold">Workspace not found</h1>
        <p className="mt-2 text-muted-foreground">
          This workspace doesn't exist, or you're not a member of it.{' '}
          <Link to="/" className="text-foreground underline underline-offset-4">
            Go to your workspaces
          </Link>
        </p>
      </PageLayout>
    )
  }

  if (!workspace) {
    return (
      <PageLayout>
        <LoadStatus failed={error !== null} onRetry={() => void refetch()} />
      </PageLayout>
    )
  }

  // The key starts every screen afresh after switching, so nothing typed in one workspace ends up in another
  return (
    <CurrentWorkspaceContext key={workspace.id} value={workspace}>
      <Outlet />
    </CurrentWorkspaceContext>
  )
}
