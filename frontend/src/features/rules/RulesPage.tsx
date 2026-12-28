import { Link } from 'react-router'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { useRelationships } from '@/shared/model/useRelationships'
import { useRules } from '@/shared/model/useRules'
import { useTypes } from '@/shared/model/useTypes'
import { Button } from '@/shared/ui/button'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { useCreateRule } from './api/useCreateRule'
import { RuleDialog } from './components/RuleDialog'
import { RuleListItem } from './components/RuleListItem'

export function RulesPage() {
  const { id: workspaceId } = useCurrentWorkspace()
  const types = useTypes(workspaceId)
  const relationships = useRelationships(workspaceId)
  const rules = useRules(workspaceId)
  const createRule = useCreateRule(workspaceId)
  const queries = [types, relationships, rules]
  const hasTypes = types.data && types.data.types.length > 0

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Rules</h1>
          <p className="mt-2 text-muted-foreground">
            What complete information looks like. Rules show what's missing, and never stop anyone
            from saving.
          </p>
        </div>
        {hasTypes && relationships.data && (
          <RuleDialog
            workspaceId={workspaceId}
            types={types.data.types}
            relationships={relationships.data.relationships}
            trigger={<Button size="lg">New rule</Button>}
            title="New rule"
            submitLabel="Create rule"
            onSubmit={createRule.mutateAsync}
          />
        )}
      </div>
      {types.data && relationships.data && rules.data ? (
        <>
          {!hasTypes && (
            <p className="text-muted-foreground">
              A rule is about a type, but there are no types yet.{' '}
              <Link
                to={`/workspaces/${workspaceId}/settings/types`}
                className="text-foreground underline underline-offset-4"
              >
                Define the first one
              </Link>
            </p>
          )}
          {hasTypes && rules.data.rules.length === 0 && (
            <p className="text-muted-foreground">
              There are no rules yet. Create one for each thing that shouldn't be missing.
            </p>
          )}
          {rules.data.rules.length > 0 && (
            <ul className="divide-y rounded-lg border">
              {rules.data.rules.map((rule) => (
                <RuleListItem
                  key={rule.id}
                  workspaceId={workspaceId}
                  types={types.data.types}
                  relationships={relationships.data.relationships}
                  rule={rule}
                />
              ))}
            </ul>
          )}
        </>
      ) : (
        <LoadStatus
          failed={queries.some((query) => query.isError)}
          onRetry={() => {
            for (const query of queries) if (query.isError) void query.refetch()
          }}
        />
      )}
    </div>
  )
}
