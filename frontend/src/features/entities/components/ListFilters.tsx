import { PlusIcon } from 'lucide-react'
import { FormField } from '@/shared/forms/FormField'
import type { Property } from '@/shared/model/useType'
import { Button } from '@/shared/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu'
import type { Member } from '@/shared/workspace/useMembers'
import { nameColumn, type ListView } from '../useListView'
import { PropertyFilter } from './PropertyFilter'

interface ListFiltersProps {
  properties: Property[]
  members: Member[]
  view: ListView
}

/** Always has a filter on the name. Those on properties are added when needed, because a type can have many. */
export function ListFilters({ properties, members, view }: ListFiltersProps) {
  const unfiltered = properties.filter(({ id }) => view.getFilter(id) === null)

  return (
    <search aria-label="Filters" className="flex flex-wrap items-end gap-4">
      <div className="w-64">
        <FormField
          label="Name"
          placeholder="Contains…"
          autoComplete="off"
          value={view.getFilter(nameColumn) ?? ''}
          onChange={(event) => view.setFilter(nameColumn, event.target.value)}
        />
      </div>
      {properties.map((property) => {
        const filter = view.getFilter(property.id)

        return (
          filter !== null && (
            <PropertyFilter
              key={property.id}
              property={property}
              members={members}
              filter={filter}
              onChange={(newFilter) => view.setFilter(property.id, newFilter)}
              onRemove={() => view.removeFilter(property.id)}
            />
          )
        )
      })}
      {unfiltered.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            <PlusIcon />
            Add filter
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-64">
            {unfiltered.map((property) => (
              <DropdownMenuItem key={property.id} onClick={() => view.setFilter(property.id, '')}>
                <span className="truncate">{property.name}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </search>
  )
}
