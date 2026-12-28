import { readRule, type ReadableRule } from '@/shared/model/readRule'
import type { Relationship } from '@/shared/model/useRelationships'

interface RuleSentenceProps {
  rule: ReadableRule
  /** All relationships in the workspace, to know when the sentence has to say which one it's about. */
  relationships: Relationship[]
}

/** A rule as a sentence in which the names from the workspace stand out. */
export function RuleSentence({ rule, relationships }: RuleSentenceProps) {
  return readRule(rule, relationships).map((part, index) => (
    <span key={index} className={part.isName ? 'font-medium' : undefined}>
      {part.text}
    </span>
  ))
}
