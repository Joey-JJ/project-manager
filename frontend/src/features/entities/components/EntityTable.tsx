import { Link } from 'react-router'
import type { Property } from '@/shared/model/useType'
import { formatValue } from '@/shared/model/values'
import { Table, TableBody, TableCell, TableHeader, TableRow } from '@/shared/ui/table'
import type { Member } from '@/shared/workspace/useMembers'
import type { Entity } from '../api/useEntities'
import { nameColumn, type ListView } from '../useListView'
import { SortableColumnHead } from './SortableColumnHead'

interface EntityTableProps {
  /** What the table contains. */
  label: string
  entities: Entity[]
  properties: Property[]
  members: Member[]
  view: ListView
}

/** Has a column for every property. The name stays in sight when they don't all fit. */
export function EntityTable({ label, entities, properties, members, view }: EntityTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border">
      <Table aria-label={label}>
        <TableHeader>
          <TableRow>
            <SortableColumnHead
              label="Name"
              column={nameColumn}
              view={view}
              className="sticky left-0 bg-background"
            />
            {properties.map((property) => (
              <SortableColumnHead
                key={property.id}
                label={property.name}
                column={property.id}
                view={view}
              />
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {entities.map((entity) => (
            <TableRow key={entity.id}>
              <TableCell className="sticky left-0 max-w-64 truncate bg-background px-3.5 font-medium">
                <Link
                  to={`entities/${entity.id}`}
                  className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {entity.name}
                </Link>
              </TableCell>
              {properties.map((property) => (
                <TableCell key={property.id} className="max-w-64 truncate px-3.5">
                  {property.id in entity.values &&
                    formatValue(property, entity.values[property.id], members)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
