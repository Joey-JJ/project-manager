import { useDroppable } from '@dnd-kit/react'
import { useId, type ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'
import type { Column } from '../boardColumns'

interface BoardColumnProps {
  column: Column
  /** The cards. */
  children: ReactNode
}

export function BoardColumn({ column, children }: BoardColumnProps) {
  const { ref, isDropTarget } = useDroppable({ id: column.id, data: { name: column.name } })
  const headingId = useId()

  return (
    <section
      ref={ref}
      aria-labelledby={headingId}
      className={cn(
        'flex min-h-48 w-64 shrink-0 flex-col gap-2 rounded-lg border p-2',
        column.value === '' ? 'border-dashed' : 'bg-muted/50',
        isDropTarget && 'ring-2 ring-ring',
      )}
    >
      <div className="flex items-baseline justify-between gap-2 px-1 text-sm">
        <h2
          id={headingId}
          className={cn(
            'min-w-0 font-medium wrap-anywhere',
            column.value === '' && 'text-muted-foreground',
          )}
        >
          {column.name}
        </h2>
        <span className="text-muted-foreground">{column.entities.length}</span>
      </div>
      <ul className="flex flex-col gap-2">{children}</ul>
    </section>
  )
}
