import type { components } from '@/shared/api/schema'

export type PropertyType = components['schemas']['PropertyType']

/** How each property type is shown, in the order a modeller can choose from. */
export const propertyTypes: Record<PropertyType, { label: string; description: string }> = {
  text: { label: 'Text', description: 'A single line of text.' },
  longText: { label: 'Long text', description: 'Text that can have several lines.' },
  number: { label: 'Number', description: 'A whole or decimal number.' },
  date: { label: 'Date', description: 'A day, without a time.' },
  yesNo: { label: 'Yes/no', description: 'Either yes or no.' },
  choice: { label: 'Choice', description: 'One of the options you define in the next step.' },
  person: { label: 'Person', description: 'A member of this workspace.' },
}
