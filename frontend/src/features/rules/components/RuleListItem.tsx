import type { components } from '@/shared/api/schema'
import { ConfirmDialog } from '@/shared/components/ConfirmDialog'
import { RuleSentence } from '@/shared/components/RuleSentence'
import { readRule, toText } from '@/shared/model/readRule'
import type { Relationship } from '@/shared/model/useRelationships'
import type { Rule } from '@/shared/model/useRules'
import { Button } from '@/shared/ui/button'
import { useChangeRule } from '../api/useChangeRule'
import { useDeleteRule } from '../api/useDeleteRule'
import { RuleDialog } from './RuleDialog'

interface RuleListItemProps {
  workspaceId: string
  types: components['schemas']['TypeListItem'][]
  relationships: Relationship[]
  rule: Rule
}

export function RuleListItem({ workspaceId, types, relationships, rule }: RuleListItemProps) {
  const changeRule = useChangeRule(workspaceId, rule.id)
  const deleteRule = useDeleteRule(workspaceId, rule.id)
  const sentence = toText(readRule(rule, relationships))

  return (
    <li className="flex items-center gap-4 px-4 py-3">
      <p className="min-w-0 flex-1 wrap-anywhere">
        <RuleSentence rule={rule} relationships={relationships} />
      </p>
      <div className="flex shrink-0 gap-2">
        <RuleDialog
          workspaceId={workspaceId}
          types={types}
          relationships={relationships}
          trigger={
            <Button variant="outline" aria-label={`Change rule: ${sentence}`}>
              Change
            </Button>
          }
          title="Change rule"
          submitLabel="Change rule"
          rule={rule}
          onSubmit={changeRule.mutateAsync}
        />
        <ConfirmDialog
          trigger={
            <Button variant="outline" aria-label={`Delete rule: ${sentence}`}>
              Delete
            </Button>
          }
          title="Delete this rule?"
          confirmLabel="Delete rule"
          onConfirm={() => deleteRule.mutateAsync()}
        >
          “{sentence}” no longer counts, so its gaps disappear too. Your data stays as it is.
        </ConfirmDialog>
      </div>
    </li>
  )
}
