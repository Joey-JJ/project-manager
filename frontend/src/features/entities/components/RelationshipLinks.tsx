import { useId } from 'react'
import { RelationshipSentence } from '@/shared/components/RelationshipSentence'
import { compareText } from '@/shared/lib/compareText'
import type { LinkDetails } from '../api/useLinks'
import { getOtherSide, toSentenceAboutEntity, type RelationshipSide } from '../relationshipSides'
import { CreateLinkDialog } from './CreateLinkDialog'
import { LinkListItem } from './LinkListItem'

interface RelationshipLinksProps {
  workspaceId: string
  entityId: string
  relationshipSide: RelationshipSide
  /** The links of the entity on this side of the relationship. */
  links: LinkDetails[]
}

/** Everything an entity is linked to by one relationship, seen from one of its sides. */
export function RelationshipLinks({
  workspaceId,
  entityId,
  relationshipSide,
  links,
}: RelationshipLinksProps) {
  const headingId = useId()
  const { relationship, side } = relationshipSide
  const otherSide = getOtherSide(side)
  const sorted = links.toSorted((a, b) =>
    compareText(a[otherSide].entityName, b[otherSide].entityName),
  )

  return (
    <section aria-labelledby={headingId} className="rounded-lg border">
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <h3 id={headingId} className="min-w-0 wrap-anywhere">
          <RelationshipSentence relationship={toSentenceAboutEntity(relationshipSide)} side={side} />
        </h3>
        <CreateLinkDialog
          workspaceId={workspaceId}
          entityId={entityId}
          relationshipSide={relationshipSide}
          linkedEntityIds={links.map((link) => link[otherSide].entityId)}
        />
      </div>
      {sorted.length > 0 ? (
        <ul className="divide-y border-t">
          {sorted.map((link) => (
            <LinkListItem
              key={link.id}
              workspaceId={workspaceId}
              linkId={link.id}
              typeId={relationship[otherSide].typeId}
              linkedEntity={link[otherSide]}
            />
          ))}
        </ul>
      ) : (
        <p className="border-t px-4 py-3 text-sm text-muted-foreground">Nothing linked yet.</p>
      )}
    </section>
  )
}
