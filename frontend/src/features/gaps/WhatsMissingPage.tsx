import { CircleCheckIcon } from 'lucide-react'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { ModelHint } from '@/shared/components/ModelHint'
import { useRelationships } from '@/shared/model/useRelationships'
import { useRules } from '@/shared/model/useRules'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { useGaps } from './api/useGaps'
import { TypeGaps } from './components/TypeGaps'
import { groupGaps } from './groupGaps'

/** Every gap in the workspace, grouped by type. */
export function WhatsMissingPage() {
  const { id: workspaceId } = useCurrentWorkspace()
  const gaps = useGaps(workspaceId)
  const rules = useRules(workspaceId)
  const relationships = useRelationships(workspaceId)
  const queries = [gaps, rules, relationships]
  const types = gaps.data && rules.data && groupGaps(gaps.data.gaps, rules.data.rules)

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold">What's missing</h1>
        <p className="mt-2 text-muted-foreground">
          Everything that still needs attention, according to the rules of this workspace.
        </p>
      </div>
      {gaps.data && types && rules.data && relationships.data ? (
        <>
          {rules.data.rules.length === 0 && (
            <ModelHint
              settingsPath={`/workspaces/${workspaceId}/settings/rules`}
              settingsLabel="Add a rule"
            >
              A rule says what information shouldn't be missing, and this workspace doesn't have one
              yet.
            </ModelHint>
          )}
          {rules.data.rules.length > 0 && gaps.data.gaps.length === 0 && (
            <div className="flex items-start gap-3 rounded-lg border px-4 py-6">
              <CircleCheckIcon aria-hidden className="mt-0.5 size-5 shrink-0" />
              <div>
                <p className="font-medium">Nothing is missing</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Everything in this workspace is complete.
                </p>
              </div>
            </div>
          )}
          {types.map((type) => (
            <TypeGaps
              key={type.id}
              workspaceId={workspaceId}
              type={type}
              relationships={relationships.data.relationships}
            />
          ))}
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
