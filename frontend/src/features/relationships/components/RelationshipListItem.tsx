import { RelationshipSentence } from '@/shared/components/RelationshipSentence'
import type { Relationship } from '@/shared/model/useRelationships'
import { DeleteRelationshipDialog } from './DeleteRelationshipDialog'
import { RenameRelationshipDialog } from './RenameRelationshipDialog'

interface RelationshipListItemProps {
  workspaceId: string
  relationship: Relationship
}

export function RelationshipListItem({ workspaceId, relationship }: RelationshipListItemProps) {
  return (
    <li className="flex items-center gap-4 px-4 py-3">
      <div className="min-w-0 flex-1 wrap-anywhere">
        <p>
          <RelationshipSentence relationship={relationship} side="source" />
        </p>
        <p className="text-sm text-muted-foreground">
          {relationship.inverseName ? (
            <RelationshipSentence relationship={relationship} side="target" />
          ) : (
            'No inverse name'
          )}
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <RenameRelationshipDialog workspaceId={workspaceId} relationship={relationship} />
        <DeleteRelationshipDialog workspaceId={workspaceId} relationship={relationship} />
      </div>
    </li>
  )
}
