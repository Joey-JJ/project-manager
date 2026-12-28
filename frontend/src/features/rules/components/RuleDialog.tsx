import type { ReactElement } from 'react'
import type { components } from '@/shared/api/schema'
import { FormDialog } from '@/shared/forms/FormDialog'
import type { Relationship } from '@/shared/model/useRelationships'
import type { Rule } from '@/shared/model/useRules'
import type { CreateRuleRequest } from '../api/useCreateRule'
import { emptyRule, toFormValues, toRequest, type RuleFormValues } from '../ruleFormValues'
import { RuleFields } from './RuleFields'

interface RuleDialogProps {
  workspaceId: string
  types: components['schemas']['TypeListItem'][]
  relationships: Relationship[]
  /** The button that opens the dialog. */
  trigger: ReactElement
  title: string
  submitLabel: string
  /** The rule as it is now, when changing it. */
  rule?: Rule
  onSubmit: (request: CreateRuleRequest) => Promise<unknown>
}

/** Puts together a new rule, or changes one that exists. */
export function RuleDialog({
  workspaceId,
  types,
  relationships,
  rule,
  onSubmit,
  ...dialogProps
}: RuleDialogProps) {
  return (
    <FormDialog<RuleFormValues>
      {...dialogProps}
      defaultValues={rule ? toFormValues(rule) : emptyRule}
      onSubmit={(values) => onSubmit(toRequest(values))}
    >
      {(form) => (
        <RuleFields
          form={form}
          workspaceId={workspaceId}
          types={types}
          relationships={relationships}
        />
      )}
    </FormDialog>
  )
}
