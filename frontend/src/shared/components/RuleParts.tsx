import type { RulePart } from '@/shared/model/readRule'

/** The pieces of a sentence about a rule, in which the names from the workspace stand out. */
export function RuleParts({ parts }: { parts: RulePart[] }) {
  return parts.map((part, index) => (
    <span key={index} className={part.isName ? 'font-medium' : undefined}>
      {part.text}
    </span>
  ))
}
