import { readRule, type ReadableRule } from '@/shared/model/readRule'
import type { Relationship } from '@/shared/model/useRelationships'
import { RuleParts } from './RuleParts'

interface RuleSentenceProps {
  rule: ReadableRule
  /** All relationships in the workspace, to know when the sentence has to say which one it's about. */
  relationships: Relationship[]
}

/** A rule as a sentence in which the names from the workspace stand out. */
export function RuleSentence({ rule, relationships }: RuleSentenceProps) {
  return <RuleParts parts={readRule(rule, relationships)} />
}
