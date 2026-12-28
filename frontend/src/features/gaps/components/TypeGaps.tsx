import { useState } from 'react'
import { Link } from 'react-router'
import { GapList } from '@/shared/components/GapList'
import type { Relationship } from '@/shared/model/useRelationships'
import { Button } from '@/shared/ui/button'
import type { TypeWithGaps } from '../groupGaps'
import { toGapCountText } from '../toGapCountText'

// So a type with many gaps doesn't push the other types out of sight, and the page stays fast
const entitiesPerStep = 25

interface TypeGapsProps {
  workspaceId: string
  type: TypeWithGaps
  relationships: Relationship[]
}

/** The gaps of one type. Each entity is listed once with everything it needs, so they can be fixed in one go. */
export function TypeGaps({ workspaceId, type, relationships }: TypeGapsProps) {
  const [visibleCount, setVisibleCount] = useState(entitiesPerStep)
  const headingId = `type-${type.id}`
  const hiddenCount = type.entities.length - visibleCount

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id={headingId} className="min-w-0 text-lg font-semibold wrap-anywhere">
          {type.name}
        </h2>
        <p className="shrink-0 text-sm text-muted-foreground">{toGapCountText(type.gapCount)}</p>
      </div>
      <ul className="divide-y rounded-lg border">
        {type.entities.slice(0, visibleCount).map((entity) => (
          <li key={entity.id} className="grid gap-2 px-4 py-3 sm:grid-cols-5 sm:gap-4">
            <Link
              to={`/workspaces/${workspaceId}/types/${type.id}/entities/${entity.id}`}
              className="min-w-0 self-start justify-self-start rounded-sm text-sm font-medium wrap-anywhere underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 sm:col-span-2"
            >
              {entity.name}
            </Link>
            <div className="min-w-0 sm:col-span-3">
              <GapList rules={entity.rules} relationships={relationships} />
            </div>
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && (
        <Button
          variant="outline"
          className="self-start"
          aria-describedby={headingId}
          onClick={() => setVisibleCount(visibleCount + entitiesPerStep)}
        >
          Show more ({hiddenCount} left)
        </Button>
      )}
    </section>
  )
}
