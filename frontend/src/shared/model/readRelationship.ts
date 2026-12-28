import type { components } from '@/shared/api/schema'

export type Side = NonNullable<components['schemas']['Side']>

/** What a relationship needs to be read as a sentence, so one that is still being filled in works too. */
export interface ReadableRelationship {
  name: string
  inverseName: string | null
  source: { typeName: string }
  target: { typeName: string }
}

/**
 * How a relationship reads from one of its sides: "Phase requires Permit" from the source, and "Permit is required by
 * Phase" from the target. Without an inverse name, the target's side shows the original sentence.
 */
export function readRelationship(relationship: ReadableRelationship, side: Side) {
  const { name, inverseName, source, target } = relationship

  return side === 'target' && inverseName
    ? { from: target.typeName, name: inverseName, to: source.typeName }
    : { from: source.typeName, name, to: target.typeName }
}

/** The same sentence as plain text, for labels and titles. */
export function toRelationshipText(relationship: ReadableRelationship, side: Side) {
  const { from, name, to } = readRelationship(relationship, side)
  return `${from} ${name} ${to}`
}
