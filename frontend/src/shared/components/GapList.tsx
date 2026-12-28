import { CircleDashedIcon } from 'lucide-react'
import { readGap } from '@/shared/model/readRule'
import type { Relationship } from '@/shared/model/useRelationships'
import type { Rule } from '@/shared/model/useRules'
import { RuleParts } from './RuleParts'

interface GapListProps {
  /** The rules that the entity doesn't meet. */
  rules: Rule[]
  /** All relationships in the workspace, to know when a gap has to say which one it's about. */
  relationships: Relationship[]
}

/** The gaps of one entity, such as "Needs at least one Subcontractor". */
export function GapList({ rules, relationships }: GapListProps) {
  return (
    <ul className="flex flex-col gap-2">
      {rules.map((rule) => (
        <li key={rule.id} className="flex items-start gap-2 text-sm">
          <CircleDashedIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-gap-foreground" />
          <span className="min-w-0 wrap-anywhere">
            <RuleParts parts={readGap(rule, relationships)} />
          </span>
        </li>
      ))}
    </ul>
  )
}
