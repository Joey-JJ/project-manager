import type { Property } from '@/shared/model/useType'
import { formatValue } from '@/shared/model/values'
import type { Member } from '@/shared/workspace/useMembers'
import type { Entity } from '../api/useEntities'

interface ValueListProps {
  properties: Property[]
  members: Member[]
  values: Entity['values']
}

/** Every property with its value, also when there is no value. */
export function ValueList({ properties, members, values }: ValueListProps) {
  return (
    <dl className="divide-y rounded-lg border">
      {properties.map((property) => (
        <div key={property.id} className="grid gap-1 px-4 py-3 sm:grid-cols-3 sm:gap-4">
          <dt className="text-sm text-muted-foreground wrap-anywhere">{property.name}</dt>
          <dd className="text-sm wrap-anywhere whitespace-pre-wrap sm:col-span-2">
            {property.id in values ? (
              formatValue(property, values[property.id], members)
            ) : (
              <span className="text-muted-foreground italic">No value</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
