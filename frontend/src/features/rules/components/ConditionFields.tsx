import { Controller, useWatch, type UseFormReturn } from 'react-hook-form'
import type { components } from '@/shared/api/schema'
import { ValueSelect } from '@/shared/forms/ValueSelect'
import { FieldLayout } from '@/shared/forms/FieldLayout'
import type { Property } from '@/shared/model/useType'
import { getSelectableValues } from '@/shared/model/values'
import type { RuleFormValues } from '../ruleFormValues'

interface ConditionFieldsProps {
  form: UseFormReturn<RuleFormValues>
  /** The type of the linked entities, which the condition is about. */
  linkedType: components['schemas']['GetTypeResponse']
}

// These have a few fixed values that belong to the model
const canBeCompared = ({ propertyType }: Property) =>
  propertyType === 'choice' || propertyType === 'yesNo'

/** The optional condition of a rule about a relationship: one property, and the value it must have. */
export function ConditionFields({ form, linkedType }: ConditionFieldsProps) {
  const propertyId = useWatch({ control: form.control, name: 'conditionPropertyId' })
  const properties = linkedType.properties.filter(canBeCompared)
  const property = properties.find(({ id }) => id === propertyId)
  const hasNoOptions = property?.propertyType === 'choice' && property.options.length === 0

  return (
    <>
      <Controller
        control={form.control}
        name="conditionPropertyId"
        render={({ field, fieldState }) => (
          <FieldLayout
            label="where (optional)"
            hint={
              properties.length === 0
                ? `A condition needs a choice or yes/no property, and ${linkedType.name} doesn't have one.`
                : undefined
            }
            error={fieldState.error?.message}
          >
            {(layoutProps) => (
              <ValueSelect
                {...layoutProps}
                ref={field.ref}
                values={properties.map(({ id, name }) => ({ value: id, label: name }))}
                emptyLabel="No condition"
                value={field.value}
                onChange={(newPropertyId) => {
                  form.setValue('conditionValue', '')
                  form.clearErrors('conditionValue')
                  field.onChange(newPropertyId)
                }}
              />
            )}
          </FieldLayout>
        )}
      />
      {property && (
        <Controller
          key={property.id}
          control={form.control}
          name="conditionValue"
          rules={{
            validate: (value, values) =>
              value !== '' || values.conditionPropertyId === '' || 'Choose a value.',
          }}
          render={({ field, fieldState }) => (
            <FieldLayout
              label="is"
              hint={hasNoOptions ? `${property.name} has no options yet.` : undefined}
              error={fieldState.error?.message}
            >
              {(layoutProps) => (
                <ValueSelect
                  {...layoutProps}
                  ref={field.ref}
                  // Only a person property needs the members, and a condition can't be about one
                  values={getSelectableValues(property, []) ?? []}
                  emptyLabel="Choose a value"
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            </FieldLayout>
          )}
        />
      )}
    </>
  )
}
