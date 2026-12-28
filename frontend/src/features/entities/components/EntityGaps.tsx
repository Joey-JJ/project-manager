import { CircleCheckIcon } from 'lucide-react'
import { GapList } from '@/shared/components/GapList'
import type { Relationship } from '@/shared/model/useRelationships'
import type { Rule } from '@/shared/model/useRules'

interface EntityGapsProps {
  /** The name of the type, as it's written inside a sentence. */
  typeName: string
  /** The rules that the entity doesn't meet. */
  unmetRules: Rule[]
  relationships: Relationship[]
}

/** What one entity still needs, or that it's complete. */
export function EntityGaps({ typeName, unmetRules, relationships }: EntityGapsProps) {
  return (
    <section aria-labelledby="gaps" className="flex flex-col gap-4">
      <h2 id="gaps" className="text-lg font-semibold">
        What's missing
      </h2>
      {unmetRules.length > 0 ? (
        <div className="rounded-lg bg-gap/50 px-4 py-3">
          <GapList rules={unmetRules} relationships={relationships} />
        </div>
      ) : (
        <p className="flex items-center gap-2 text-muted-foreground">
          <CircleCheckIcon aria-hidden className="size-4 shrink-0" />
          <span className="min-w-0 wrap-anywhere">Nothing, this {typeName} is complete.</span>
        </p>
      )}
    </section>
  )
}
