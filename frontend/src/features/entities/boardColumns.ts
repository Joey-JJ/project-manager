import type { Property } from '@/shared/model/useType'
import type { Entity } from './api/useEntities'
import type { ValueUpdate } from './api/useUpdateValue'

export interface Column {
  id: string
  name: string
  /** What entities in this column have as their value. Empty for no value. */
  value: string
  entities: Entity[]
}

/** Entities as they'll be once these changes are saved. */
export function applyValueUpdates(entities: Entity[], updates: ValueUpdate[]) {
  return entities.map((entity) =>
    updates
      .filter(({ entityId }) => entityId === entity.id)
      .reduce(
        (updated, { propertyId, value }) => ({
          ...updated,
          values: { ...updated.values, [propertyId]: value },
        }),
        entity,
      ),
  )
}

/** A column for each option, in the modeller's order, after one for the entities with no value. */
export function getColumns(property: Property, entities: Entity[]): Column[] {
  const optionIds = new Set(property.options.map(({ id }) => id))

  return [
    {
      id: 'none',
      name: 'No value',
      value: '',
      // An option can be newer than the ones on this screen. Its entities stay visible here until
      // the options are loaded again.
      entities: entities.filter(({ values }) => !optionIds.has(values[property.id])),
    },
    ...property.options.map(({ id, name }) => ({
      id,
      name,
      value: id,
      entities: entities.filter(({ values }) => values[property.id] === id),
    })),
  ]
}
