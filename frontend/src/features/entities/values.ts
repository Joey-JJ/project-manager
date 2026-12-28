import type { components } from '@/shared/api/schema'
import type { Property } from '@/shared/model/useType'

export type Member = components['schemas']['MemberListItem']

/** A value that someone selects from a list, instead of typing it. */
export interface SelectableValue {
  value: string
  label: string
}

const numberFormat = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 10,
  // Without a separator in numbers of four digits, because they can be a year
  useGrouping: 'min2',
})

// A date has no time zone, so it's read and shown in the same one
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' })

/** The values a property can have, in order, if its property type has a limited number of them. */
export function getSelectableValues(
  property: Property,
  members: Member[],
): SelectableValue[] | undefined {
  switch (property.propertyType) {
    case 'yesNo':
      return [
        { value: 'no', label: 'No' },
        { value: 'yes', label: 'Yes' },
      ]
    case 'choice':
      return property.options.map((option) => ({ value: option.id, label: option.name }))
    case 'person':
      return members.map((member) => ({ value: member.userId, label: member.fullName }))
    default:
      return undefined
  }
}

/** A value from the API as people read it. */
export function formatValue(property: Property, value: string, members: Member[]) {
  switch (property.propertyType) {
    case 'number':
      // The API always sends a number here. As a text it keeps all its digits.
      return numberFormat.format(value as Intl.StringNumericLiteral)
    case 'date':
      return dateFormat.format(new Date(value))
    case 'yesNo':
    case 'choice':
    case 'person':
      // An option or member can be newer than the model on this screen, until that's loaded again
      return (
        getSelectableValues(property, members)?.find((selectable) => selectable.value === value)
          ?.label ?? ''
      )
    default:
      return value
  }
}
