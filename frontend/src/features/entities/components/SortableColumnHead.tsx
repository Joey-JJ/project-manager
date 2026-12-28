import { ArrowDownIcon, ArrowUpIcon } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import { TableHead } from '@/shared/ui/table'
import type { ListView } from '../useListView'

interface SortableColumnHeadProps {
  label: string
  /** What the list view calls this column. */
  column: string
  view: ListView
  className?: string
}

export function SortableColumnHead({ label, column, view, className }: SortableColumnHeadProps) {
  const isSorted = view.sortedColumn === column
  const SortIcon = view.descending ? ArrowDownIcon : ArrowUpIcon

  return (
    <TableHead
      scope="col"
      aria-sort={isSorted ? (view.descending ? 'descending' : 'ascending') : undefined}
      className={cn('px-1', className)}
    >
      <Button variant="ghost" className="max-w-64" onClick={() => view.sortBy(column)}>
        <span className="truncate">{label}</span>
        {isSorted && <SortIcon />}
      </Button>
    </TableHead>
  )
}
