import type { ReadableRelationship, Side } from '@/shared/model/readRelationship'
import { typeNameInSentence } from '@/shared/model/typeNameInSentence'
import type { Relationship } from '@/shared/model/useRelationships'
import type { LinkDetails } from './api/useLinks'

/** A relationship, with the side on which an entity of a certain type can be linked. */
export interface RelationshipSide {
  relationship: Relationship
  side: Side
}

/** Where entities of a type can be linked. A relationship between the type and itself is in here for both sides. */
export function getRelationshipSides(
  relationships: Relationship[],
  typeId: string,
): RelationshipSide[] {
  return relationships.flatMap((relationship) =>
    (['source', 'target'] as const)
      .filter((side) => relationship[side].typeId === typeId)
      .map((side) => ({ relationship, side })),
  )
}

export function getOtherSide(side: Side): Side {
  return side === 'source' ? 'target' : 'source'
}

/** The links of an entity that are based on this relationship, and have the entity on this side. */
export function getLinksOnSide(
  links: LinkDetails[],
  entityId: string,
  { relationship, side }: RelationshipSide,
) {
  return links.filter(
    (link) => link.relationshipId === relationship.id && link[side].entityId === entityId,
  )
}

/**
 * Makes the sentence of a relationship about one entity, such as "This phase requires Permit" or "Phase requires this
 * permit". That tells both sides apart, also when they have the same type.
 */
export function toSentenceAboutEntity({ relationship, side }: RelationshipSide): ReadableRelationship {
  const startsSentence = side === 'source' || relationship.inverseName !== null
  const typeName = `${startsSentence ? 'This' : 'this'} ${typeNameInSentence(relationship[side].typeName)}`

  return { ...relationship, [side]: { typeName } }
}
