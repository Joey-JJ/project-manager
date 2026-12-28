import { compareText } from '@/shared/lib/compareText'
import type { Rule } from '@/shared/model/useRules'
import type { Gap } from './api/useGaps'

export interface EntityWithGaps {
  id: string
  name: string
  /** The rules it doesn't meet, so there's one for each gap. */
  rules: Rule[]
}

export interface TypeWithGaps {
  id: string
  name: string
  gapCount: number
  entities: EntityWithGaps[]
}

/** Puts the gaps together per type and then per entity, with the entities sorted by name. */
export function groupGaps(gaps: Gap[], rules: Rule[]): TypeWithGaps[] {
  const rulesById = new Map(rules.map((rule) => [rule.id, rule]))
  const types = new Map<string, TypeWithGaps>()
  const entities = new Map<string, EntityWithGaps>()

  for (const { ruleId, entityId, entityName } of gaps) {
    const rule = rulesById.get(ruleId)
    // The rule can be newer or older than the gaps on this screen, until both are loaded again
    if (!rule) continue

    let type = types.get(rule.typeId)
    if (!type) {
      type = { id: rule.typeId, name: rule.typeName, gapCount: 0, entities: [] }
      types.set(type.id, type)
    }

    let entity = entities.get(entityId)
    if (!entity) {
      entity = { id: entityId, name: entityName, rules: [] }
      entities.set(entity.id, entity)
      type.entities.push(entity)
    }

    entity.rules.push(rule)
    type.gapCount += 1
  }

  for (const type of types.values()) type.entities.sort((a, b) => compareText(a.name, b.name))
  return [...types.values()]
}
