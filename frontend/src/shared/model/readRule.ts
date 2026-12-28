import type { components } from '@/shared/api/schema'
import type { Side } from '@/shared/model/readRelationship'
import type { Relationship } from '@/shared/model/useRelationships'

// The API's type allows null, although a rule about a relationship always has a side
type RuleSide = Side | null
type ConnectedRelationship = Omit<components['schemas']['RequiredRelationship'], 'side'>

/** What a rule needs to be read as a sentence, so one that is still being put together works too. */
export type ReadableRule = Pick<
  components['schemas']['RuleDetails'],
  'typeName' | 'property' | 'relationship' | 'condition'
>

/** A piece of the sentence, which is either a name from the workspace or the words in between. */
export interface RulePart {
  text: string
  isName: boolean
}

const name = (text: string): RulePart => ({ text, isName: true })
const words = (text: string): RulePart => ({ text, isName: false })

/** The type on the other side of the relationship, which the linked entities belong to. */
export function getLinkedType(relationship: ConnectedRelationship, side: RuleSide) {
  return side === 'source' ? relationship.target : relationship.source
}

/**
 * Whether the names of the types don't say enough, because the relationship has the same type on both sides or isn't
 * the only one between its types.
 */
function isAmbiguous(relationship: ConnectedRelationship, relationships: Relationship[]) {
  const { id, source, target } = relationship

  return (
    source.typeId === target.typeId ||
    relationships.some(
      (other) =>
        other.id !== id &&
        [other.source.typeId, other.target.typeId].includes(source.typeId) &&
        [other.source.typeId, other.target.typeId].includes(target.typeId),
    )
  )
}

/** The links a rule requires, such as "at least one Permit", or "at least one Permit that it requires" if needed. */
export function readRequiredLink(
  relationship: ConnectedRelationship,
  side: RuleSide,
  relationships: Relationship[],
): RulePart[] {
  const link = [words('at least one '), name(getLinkedType(relationship, side).typeName)]
  if (!isAmbiguous(relationship, relationships)) return link

  // Never the inverse name, because two relationships between the same types can have the same one
  const { name: relationshipName } = relationship
  return [
    ...link,
    words(side === 'source' ? ` that it ${relationshipName}` : ` that ${relationshipName} it`),
  ]
}

/** What a rule requires, such as "at least one Permit where Status is Approved". */
function readRequirement(rule: ReadableRule, relationships: Relationship[]): RulePart[] {
  const { property, relationship, condition } = rule
  const parts: RulePart[] = []

  if (property) parts.push(name(property.name))
  if (relationship) parts.push(...readRequiredLink(relationship, relationship.side, relationships))
  if (condition) {
    const value = condition.optionName ?? (condition.value === 'yes' ? 'Yes' : 'No')
    parts.push(words(' where '), name(condition.propertyName), words(' is '), name(value))
  }

  return parts
}

/** A rule as a sentence, such as "Every Phase must have at least one Permit where Status is Approved". */
export function readRule(rule: ReadableRule, relationships: Relationship[]): RulePart[] {
  return [
    words('Every '),
    name(rule.typeName),
    words(' must have '),
    ...readRequirement(rule, relationships),
  ]
}

/**
 * What an entity still needs to meet a rule, such as "Needs a value for Expiry date" or "Needs at least one Permit
 * where Status is Approved".
 */
export function readGap(rule: ReadableRule, relationships: Relationship[]): RulePart[] {
  // Without "a value for", a property such as "Site visit needed" doesn't read well
  const needs = rule.property ? 'Needs a value for ' : 'Needs '
  return [words(needs), ...readRequirement(rule, relationships)]
}

/** The same sentence as plain text, for labels and titles. */
export function toText(parts: RulePart[]) {
  return parts.map((part) => part.text).join('')
}
