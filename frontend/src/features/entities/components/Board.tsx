import { DragDropProvider, type DragEndEvent } from '@dnd-kit/react'
import { useState } from 'react'
import { getErrorMessage } from '@/shared/api/getErrorMessage'
import type { Property } from '@/shared/model/useType'
import type { Entity } from '../api/useEntities'
import { usePendingValueUpdates } from '../api/usePendingValueUpdates'
import { useUpdateValue } from '../api/useUpdateValue'
import { applyValueUpdates, getColumns } from '../boardColumns'
import { accessibility, moveByColumn, sensors } from '../boardDragging'
import { BoardCard } from './BoardCard'
import { BoardColumn } from './BoardColumn'

interface BoardProps {
  workspaceId: string
  typeId: string
  /** The choice property that makes the columns. */
  property: Property
  entities: Entity[]
}

export function Board({ workspaceId, typeId, property, entities }: BoardProps) {
  const updateValue = useUpdateValue(workspaceId, typeId)
  const pendingUpdates = usePendingValueUpdates(workspaceId, typeId)
  const [errorMessage, setErrorMessage] = useState<string>()
  const columns = getColumns(property, applyValueUpdates(entities, pendingUpdates))

  const moveCard = async (entity: Entity, column: { name: string; value: string }) => {
    setErrorMessage(undefined)
    try {
      await updateValue.mutateAsync({
        entityId: entity.id,
        propertyId: property.id,
        value: column.value,
      })
    } catch (error) {
      setErrorMessage(
        `Couldn't move ${entity.name} to ${column.name}. ${getErrorMessage(error as Error)}`,
      )
    }
  }

  const handleDragEnd = ({ operation, canceled }: DragEndEvent) => {
    const { source, target } = operation
    if (canceled) return

    const from = columns.find(({ entities }) => entities.some(({ id }) => id === source?.id))
    const to = columns.find(({ id }) => id === target?.id)
    const entity = from?.entities.find(({ id }) => id === source?.id)
    if (!entity || !to || from === to) return

    void moveCard(entity, to)
  }

  return (
    <div className="flex flex-col gap-4">
      {errorMessage && (
        <p
          role="alert"
          // Stays in sight when someone has scrolled down a long board
          className="sticky top-2 z-10 rounded-lg border bg-background px-3 py-2 text-sm text-destructive"
        >
          {errorMessage}
        </p>
      )}
      <DragDropProvider
        sensors={sensors}
        plugins={(defaults) => [...defaults, accessibility]}
        onDragMove={(event, manager) =>
          moveByColumn(
            event,
            manager,
            columns.map(({ id }) => id),
          )
        }
        onDragEnd={handleDragEnd}
      >
        <div className="-m-1 flex gap-4 overflow-x-auto p-1">
          {columns.map((column) => (
            <BoardColumn key={column.id} column={column}>
              {column.entities.map((entity) => (
                <BoardCard
                  key={entity.id}
                  entity={entity}
                  entityPath={`/workspaces/${workspaceId}/types/${typeId}/entities/${entity.id}`}
                />
              ))}
            </BoardColumn>
          ))}
        </div>
      </DragDropProvider>
    </div>
  )
}
