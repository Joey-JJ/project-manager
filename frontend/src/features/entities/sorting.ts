import type { Property } from '@/shared/model/useType'
import { formatValue, getSelectableValues, type Member } from '@/shared/model/values'
import type { Entity } from './api/useEntities'

type Compare<T> = (a: T, b: T) => number

/** Follows the user's language, and puts "Phase 2" before "Phase 10". */
export const { compare: compareText } = new Intl.Collator(undefined, { numeric: true })

const compareNames: Compare<Entity> = (a, b) => compareText(a.name, b.name)

function getValueComparer(property: Property, members: Member[]): Compare<string> {
  switch (property.propertyType) {
    case 'number':
      return (a, b) => Number(a) - Number(b)
    case 'date':
      // Written from year to day, so the order of the text is the order in time
      return compareText
    case 'yesNo':
    case 'choice': {
      // In the modeller's order, which usually means something
      const order = getSelectableValues(property, members)?.map(({ value }) => value) ?? []
      return (a, b) => order.indexOf(a) - order.indexOf(b)
    }
    default:
      return (a, b) =>
        compareText(formatValue(property, a, members), formatValue(property, b, members))
  }
}

/** Sorts by the values of a property, or by name without one. Entities with no value always come last. */
export function sortEntities(
  entities: Entity[],
  property: Property | undefined,
  descending: boolean,
  members: Member[],
) {
  const direction = descending ? -1 : 1
  if (!property) return entities.toSorted((a, b) => direction * compareNames(a, b))

  const compareValues = getValueComparer(property, members)

  return entities.toSorted((a, b) => {
    const valueA: string | undefined = a.values[property.id]
    const valueB: string | undefined = b.values[property.id]

    if (valueA === undefined || valueB === undefined) {
      return Number(valueA === undefined) - Number(valueB === undefined) || compareNames(a, b)
    }

    return direction * compareValues(valueA, valueB) || compareNames(a, b)
  })
}
