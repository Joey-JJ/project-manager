import { useDraggable } from '@dnd-kit/react'
import { GripVerticalIcon } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'
import type { Entity } from '../api/useEntities'

interface BoardCardProps {
  entity: Entity
  entityPath: string
}

/** Can be dragged with the mouse from anywhere, and with the keyboard from its button. */
export function BoardCard({ entity, entityPath }: BoardCardProps) {
  const { ref, handleRef, isDragging } = useDraggable({
    id: entity.id,
    data: { name: entity.name },
  })

  return (
    <li
      ref={ref}
      className={cn(
        'flex cursor-grab items-start gap-1 rounded-lg border bg-card p-2 text-sm text-card-foreground',
        isDragging && 'shadow-md',
      )}
    >
      <Button
        ref={handleRef}
        variant="ghost"
        size="icon-xs"
        className="cursor-grab text-muted-foreground"
        aria-label={`Move ${entity.name}`}
      >
        <GripVerticalIcon />
      </Button>
      <Link
        to={entityPath}
        // The browser would drag the URL instead of the card
        draggable={false}
        className="min-w-0 flex-1 rounded-sm py-0.5 font-medium wrap-anywhere underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {entity.name}
      </Link>
    </li>
  )
}
