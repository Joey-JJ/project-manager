import type { Property } from '@/shared/model/useType'
import { formatValue, getSelectableValues } from '@/shared/model/values'
import type { Member } from '@/shared/workspace/useMembers'

/** A filter on entities that have no value for a property. */
export const noValueFilter = 'none'

const rangeSeparator = '..'

/** Reads a filter such as "10..20". Either side can be empty. */
export function parseRange(filter: string) {
  const [from = '', to = ''] = filter.split(rangeSeparator)
  return { from, to }
}

export function formatRange(from: string, to: string) {
  return from === '' && to === '' ? '' : `${from}${rangeSeparator}${to}`
}

export function containsText(text: string, filter: string) {
  return text.toLocaleLowerCase().includes(filter.trim().toLocaleLowerCase())
}

/**
 * Whether a value fits a filter that isn't empty. Every value fits a filter on an option that was deleted, because the
 * URL can still contain it.
 */
export function matchesFilter(
  property: Property,
  value: string | undefined,
  filter: string,
  members: Member[],
) {
  switch (property.propertyType) {
    case 'number': {
      const { from, to } = parseRange(filter)
      return (
        value !== undefined &&
        (from === '' || Number(value) >= Number(from)) &&
        (to === '' || Number(value) <= Number(to))
      )
    }
    case 'date': {
      // Dates are written from year to day, so they can be compared as text
      const { from, to } = parseRange(filter)
      return value !== undefined && (from === '' || value >= from) && (to === '' || value <= to)
    }
    case 'yesNo':
    case 'choice':
    case 'person':
      return filter === noValueFilter
        ? value === undefined
        : value === filter ||
            !getSelectableValues(property, members)?.some((selectable) => selectable.value === filter)
    default:
      return value !== undefined && containsText(formatValue(property, value, members), filter)
  }
}
