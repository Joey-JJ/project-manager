import { XIcon } from 'lucide-react'
import { Link } from 'react-router'
import { getErrorMessage } from '@/shared/api/getErrorMessage'
import { Button } from '@/shared/ui/button'
import { useDeleteLink } from '../api/useDeleteLink'
import type { LinkDetails } from '../api/useLinks'

interface LinkListItemProps {
  workspaceId: string
  linkId: string
  /** The type of the linked entity. */
  typeId: string
  linkedEntity: LinkDetails['source']
}

/** Leads to the linked entity, and removes the link. */
export function LinkListItem({ workspaceId, linkId, typeId, linkedEntity }: LinkListItemProps) {
  const deleteLink = useDeleteLink(workspaceId, linkId)
  const { entityId, entityName } = linkedEntity

  return (
    <li className="px-4 py-2">
      <div className="flex items-center justify-between gap-4">
        <Link
          to={`/workspaces/${workspaceId}/types/${typeId}/entities/${entityId}`}
          className="min-w-0 rounded-sm font-medium wrap-anywhere underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {entityName}
        </Link>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Remove the link to ${entityName}`}
          disabled={deleteLink.isPending}
          onClick={() => deleteLink.mutate()}
        >
          <XIcon />
        </Button>
      </div>
      {deleteLink.error && (
        <p role="alert" className="text-sm text-destructive">
          {getErrorMessage(deleteLink.error)}
        </p>
      )}
    </li>
  )
}
