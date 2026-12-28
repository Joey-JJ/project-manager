import { readRelationship, type ReadableRelationship, type Side } from '@/shared/model/readRelationship'

interface RelationshipSentenceProps {
  relationship: ReadableRelationship
  /** The side to read it from. */
  side: Side
}

/** A relationship as a sentence in which the types stand out, such as "Phase requires Permit". */
export function RelationshipSentence({ relationship, side }: RelationshipSentenceProps) {
  const { from, name, to } = readRelationship(relationship, side)

  return (
    <>
      <span className="font-medium">{from}</span> {name} <span className="font-medium">{to}</span>
    </>
  )
}
