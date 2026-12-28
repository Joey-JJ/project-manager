import { Link, useParams } from 'react-router'
import { ApiError } from '@/shared/api/ApiError'
import { LoadStatus } from '@/shared/components/LoadStatus'
import { NotFoundMessage } from '@/shared/components/NotFoundMessage'
import { UpLink } from '@/shared/components/UpLink'
import { cn } from '@/shared/lib/utils'
import { typeNameInSentence } from '@/shared/model/typeNameInSentence'
import { useRelationships } from '@/shared/model/useRelationships'
import { useRules } from '@/shared/model/useRules'
import { useType } from '@/shared/model/useType'
import { buttonVariants } from '@/shared/ui/button'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'
import { useMembers } from '@/shared/workspace/useMembers'
import { useEntity } from './api/useEntity'
import { useEntityGaps } from './api/useEntityGaps'
import { useLinks } from './api/useLinks'
import { DeleteEntityDialog } from './components/DeleteEntityDialog'
import { EntityGaps } from './components/EntityGaps'
import { RelationshipLinks } from './components/RelationshipLinks'
import { ValueList } from './components/ValueList'
import { getLinksOnSide, getRelationshipSides } from './relationshipSides'

/** One entity with its gaps and values, and what it's linked to on both sides of every relationship. */
export function EntityPage() {
  const { id: workspaceId } = useCurrentWorkspace()
  const { typeId = '', entityId = '' } = useParams()
  const typeQuery = useType(workspaceId, typeId)
  const membersQuery = useMembers(workspaceId)
  const entityQuery = useEntity(workspaceId, typeId, entityId)
  const relationshipsQuery = useRelationships(workspaceId)
  const linksQuery = useLinks(workspaceId, entityId)
  const rulesQuery = useRules(workspaceId)
  const gapsQuery = useEntityGaps(workspaceId, entityId)
  const homePath = `/workspaces/${workspaceId}`

  if (typeQuery.error instanceof ApiError && typeQuery.error.status === 404)
    return <NotFoundMessage what="type" typesPath={homePath} />

  const typeName = typeQuery.data && typeNameInSentence(typeQuery.data.name)

  if (typeName && entityQuery.error instanceof ApiError && entityQuery.error.status === 404)
    return <NotFoundMessage what={typeName} typesPath={homePath} />

  if (
    !typeQuery.data ||
    !typeName ||
    !membersQuery.data ||
    !entityQuery.data ||
    !relationshipsQuery.data ||
    !linksQuery.data ||
    !rulesQuery.data ||
    !gapsQuery.data
  ) {
    const queries = [
      typeQuery,
      membersQuery,
      entityQuery,
      relationshipsQuery,
      linksQuery,
      rulesQuery,
      gapsQuery,
    ]
    return (
      <LoadStatus
        failed={queries.some((query) => query.isError)}
        onRetry={() => queries.forEach((query) => void query.refetch())}
      />
    )
  }

  const type = typeQuery.data
  const entity = entityQuery.data
  const { links } = linksQuery.data
  const { relationships } = relationshipsQuery.data
  const relationshipSides = getRelationshipSides(relationships, type.id)
  const rules = rulesQuery.data.rules.filter((rule) => rule.typeId === type.id)
  const { gaps } = gapsQuery.data
  const unmetRules = rules.filter((rule) => gaps.some((gap) => gap.ruleId === rule.id))
  // Without rules, nothing says what complete means for this type
  const isComplete = rules.length > 0 && gaps.length === 0

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-6">
        <UpLink to={`${homePath}/types/${type.id}`}>{type.name}</UpLink>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="min-w-0 text-2xl font-semibold wrap-anywhere">{entity.name}</h1>
          <div className="flex gap-2">
            <Link to="edit" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}>
              Edit {typeName}
            </Link>
            <DeleteEntityDialog
              workspaceId={workspaceId}
              typeId={type.id}
              typeName={typeName}
              entity={entity}
            />
          </div>
        </div>
      </div>
      {(unmetRules.length > 0 || isComplete) && (
        <EntityGaps typeName={typeName} unmetRules={unmetRules} relationships={relationships} />
      )}
      <section aria-labelledby="properties" className="flex flex-col gap-4">
        <h2 id="properties" className="text-lg font-semibold">
          Properties
        </h2>
        {type.properties.length === 0 ? (
          <p className="text-muted-foreground">This type has no properties yet.</p>
        ) : (
          <ValueList
            properties={type.properties}
            members={membersQuery.data.members}
            values={entity.values}
          />
        )}
      </section>
      <section aria-labelledby="links" className="flex flex-col gap-4">
        <h2 id="links" className="text-lg font-semibold">
          Links
        </h2>
        {relationshipSides.length === 0 && (
          <p className="text-muted-foreground">
            This type has no relationships yet, so there's nothing to link.
          </p>
        )}
        {relationshipSides.map((relationshipSide) => (
          <RelationshipLinks
            key={`${relationshipSide.relationship.id}-${relationshipSide.side}`}
            workspaceId={workspaceId}
            entityId={entity.id}
            relationshipSide={relationshipSide}
            links={getLinksOnSide(links, entity.id, relationshipSide)}
          />
        ))}
      </section>
    </div>
  )
}
