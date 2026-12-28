import { useRef } from 'react'
import { useController, type Control } from 'react-hook-form'
import { FieldLayout } from '@/shared/forms/FieldLayout'
import type { Property } from '@/shared/model/useType'
import type { Member } from '@/shared/workspace/useMembers'
import type { EntityFormValues } from '../entityFormValues'
import { ValueInput } from './ValueInput'

const numberPattern = /^[+-]?(\d+\.?\d*|\.\d+)$/

interface ValueFieldProps {
  control: Control<EntityFormValues>
  property: Property
  members: Member[]
}

/** The field for one property on the form of an entity. */
export function ValueField({ control, property, members }: ValueFieldProps) {
  const input = useRef<HTMLInputElement>(null)

  const { field, fieldState } = useController({
    control,
    name: `values.${property.id}`,
    rules: {
      validate: (value: string | undefined) => {
        if (property.propertyType === 'number' && value?.trim() && !numberPattern.test(value.trim()))
          return 'Enter a number, such as 1250.5.'

        // A date that's only partly filled in looks empty to us, but not to whoever is typing it
        if (property.propertyType === 'date' && input.current?.validity.badInput)
          return 'Enter a full date.'

        return true
      },
    },
  })

  return (
    <FieldLayout label={property.name} error={fieldState.error?.message}>
      {(layoutProps) => (
        <ValueInput
          {...layoutProps}
          ref={(element) => {
            field.ref(element)
            input.current = element
          }}
          property={property}
          members={members}
          // Not there yet for a property that was added while the form is open
          value={field.value ?? ''}
          onChange={field.onChange}
          onBlur={field.onBlur}
        />
      )}
    </FieldLayout>
  )
}
