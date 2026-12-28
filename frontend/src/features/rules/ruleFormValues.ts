import type { Side } from '@/shared/model/readRelationship'
import type { Rule } from '@/shared/model/useRules'
import type { CreateRuleRequest } from './api/useCreateRule'

/** The parts of a rule while it's being put together. Everything that isn't chosen is empty. */
export interface RuleFormValues {
  typeId: string
  propertyId: string
  relationshipId: string
  side: Side | ''
  conditionPropertyId: string
  conditionValue: string
}

export const emptyRule: RuleFormValues = {
  typeId: '',
  propertyId: '',
  relationshipId: '',
  side: '',
  conditionPropertyId: '',
  conditionValue: '',
}

export function toFormValues({ typeId, property, relationship, condition }: Rule): RuleFormValues {
  return {
    typeId,
    propertyId: property?.id ?? '',
    relationshipId: relationship?.id ?? '',
    side: relationship?.side ?? '',
    conditionPropertyId: condition?.propertyId ?? '',
    conditionValue: condition?.value ?? '',
  }
}

/** The type isn't sent, because it follows from the property or the side of the relationship. */
export function toRequest(values: RuleFormValues): CreateRuleRequest {
  return {
    propertyId: values.propertyId || null,
    relationshipId: values.relationshipId || null,
    side: values.side || null,
    conditionPropertyId: values.conditionPropertyId || null,
    conditionValue: values.conditionValue || null,
  }
}
