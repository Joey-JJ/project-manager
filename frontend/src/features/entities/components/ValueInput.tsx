import type { Ref } from 'react'
import { ValueSelect } from '@/shared/forms/ValueSelect'
import type { Property } from '@/shared/model/useType'
import { getSelectableValues } from '@/shared/model/values'
import { Input } from '@/shared/ui/input'
import { Textarea } from '@/shared/ui/textarea'
import type { Member } from '@/shared/workspace/useMembers'

interface ValueInputProps {
  id?: string
  ref?: Ref<HTMLInputElement & HTMLTextAreaElement & HTMLButtonElement>
  'aria-invalid'?: boolean
  'aria-describedby'?: string
  property: Property
  members: Member[]
  /** The value as the API writes it. Empty for no value. */
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
}

/** The input that fits the property type. */
export function ValueInput({ property, members, onChange, ...inputProps }: ValueInputProps) {
  const selectableValues = getSelectableValues(property, members)
  if (selectableValues) {
    return (
      <ValueSelect
        values={selectableValues}
        emptyLabel="No value"
        onChange={onChange}
        {...inputProps}
      />
    )
  }

  switch (property.propertyType) {
    case 'longText':
      return <Textarea {...inputProps} onChange={(event) => onChange(event.target.value)} />
    case 'date':
      return (
        <Input
          type="date"
          // Without a maximum, browsers accept years of more than four digits
          max="9999-12-31"
          {...inputProps}
          onChange={(event) => onChange(event.target.value)}
        />
      )
    default:
      return (
        <Input
          autoComplete="off"
          // Not an input of type "number", because that hides what's wrong with "12,5"
          inputMode={property.propertyType === 'number' ? 'decimal' : undefined}
          {...inputProps}
          onChange={(event) => onChange(event.target.value)}
        />
      )
  }
}
