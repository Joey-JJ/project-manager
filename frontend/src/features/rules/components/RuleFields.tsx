import { Controller, useWatch, type UseFormReturn } from 'react-hook-form'
import type { components } from '@/shared/api/schema'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { RuleSentence } from '@/shared/components/RuleSentence'
import { TypeSelect } from '@/shared/components/TypeSelect'
import { FieldLayout } from '@/shared/forms/FieldLayout'
import { getLinkedType, type ReadableRule } from '@/shared/model/readRule'
import type { Relationship } from '@/shared/model/useRelationships'
import { useType } from '@/shared/model/useType'
import { emptyRule, type RuleFormValues } from '../ruleFormValues'
import { ConditionFields } from './ConditionFields'
import { RequiredSelect } from './RequiredSelect'

interface RuleFieldsProps {
  form: UseFormReturn<RuleFormValues>
  workspaceId: string
  types: components['schemas']['TypeListItem'][]
  relationships: Relationship[]
}

/** The parts of a rule, in the order of the sentence. Each part decides what the next one can be. */
export function RuleFields({ form, workspaceId, types, relationships }: RuleFieldsProps) {
  const [typeId, propertyId, relationshipId, side, conditionPropertyId, conditionValue] = useWatch({
    control: form.control,
    name: [
      'typeId',
      'propertyId',
      'relationshipId',
      'side',
      'conditionPropertyId',
      'conditionValue',
    ],
  })
  const relationship = side !== '' && relationships.find(({ id }) => id === relationshipId)
  const type = useType(workspaceId, typeId)
  const linkedType = useType(
    workspaceId,
    relationship ? getLinkedType(relationship, side).typeId : '',
  )

  const hasNothingToRequire =
    type.data?.properties.length === 0 &&
    !relationships.some(({ source, target }) => [source.typeId, target.typeId].includes(typeId))

  const property = type.data?.properties.find(({ id }) => id === propertyId)
  const conditionProperty = linkedType.data?.properties.find(({ id }) => id === conditionPropertyId)
  const failed = [type, linkedType].find((query) => query.isError)

  const rule: ReadableRule | undefined =
    type.data && (property || relationship)
      ? {
          typeName: type.data.name,
          property: property ?? null,
          relationship: relationship ? { ...relationship, side } : null,
          condition:
            conditionProperty && conditionValue
              ? {
                  propertyId: conditionPropertyId,
                  propertyName: conditionProperty.name,
                  value: conditionValue,
                  optionName:
                    conditionProperty.options.find(({ id }) => id === conditionValue)?.name ?? null,
                }
              : null,
        }
      : undefined

  return (
    <>
      <Controller
        control={form.control}
        name="typeId"
        rules={{ required: 'Choose a type.' }}
        render={({ field, fieldState }) => (
          <FieldLayout label="Every" error={fieldState.error?.message}>
            {(layoutProps) => (
              <TypeSelect
                {...layoutProps}
                ref={field.ref}
                types={types}
                value={field.value}
                onChange={(newTypeId) => {
                  if (newTypeId !== typeId) form.reset({ ...emptyRule, typeId: newTypeId })
                }}
              />
            )}
          </FieldLayout>
        )}
      />
      {type.data && (
        <Controller
          control={form.control}
          name="propertyId"
          rules={{
            validate: (value, values) =>
              value !== '' || values.relationshipId !== '' || 'Choose a property or a relationship.',
          }}
          render={({ field, fieldState }) => (
            <FieldLayout
              label="must have"
              hint={
                hasNothingToRequire
                  ? `${type.data.name} has no properties or relationships yet. Add one first.`
                  : undefined
              }
              error={(fieldState.error ?? form.formState.errors.relationshipId)?.message}
            >
              {(layoutProps) => (
                <RequiredSelect
                  {...layoutProps}
                  ref={field.ref}
                  typeId={typeId}
                  properties={type.data.properties}
                  relationships={relationships}
                  value={{ propertyId, relationshipId, side }}
                  onChange={(required) => {
                    form.reset({ ...emptyRule, typeId, ...required })
                  }}
                />
              )}
            </FieldLayout>
          )}
        />
      )}
      {linkedType.data && <ConditionFields form={form} linkedType={linkedType.data} />}
      {failed && <LoadStatus failed onRetry={() => void failed.refetch()} />}
      {rule && (
        <p className="wrap-anywhere text-muted-foreground">
          Reads as: <RuleSentence rule={rule} relationships={relationships} />
        </p>
      )}
    </>
  )
}
