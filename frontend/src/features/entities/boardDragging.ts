import { Accessibility, PointerActivationConstraints } from '@dnd-kit/dom'
import {
  KeyboardSensor,
  PointerSensor,
  type DragDropManager,
  type DragEndEvent,
  type DragMoveEvent,
  type DragOverEvent,
  type DragStartEvent,
} from '@dnd-kit/react'

export const sensors = [
  PointerSensor.configure({
    // The whole card, instead of only its button
    activatorElements: (source) => [source.element],
    activationConstraints: ({ pointerType }) =>
      pointerType === 'touch'
        ? // Otherwise a finger can't scroll the board
          [new PointerActivationConstraints.Delay({ value: 250, tolerance: 5 })]
        : // Otherwise a click on the link in a card starts dragging it
          [new PointerActivationConstraints.Distance({ value: 5 })],
    // Also from the link, which takes up most of the card
    preventActivation: () => false,
  }),
  KeyboardSensor,
]

function getNames({ source, target }: DragOverEvent['operation']) {
  return { card: String(source?.data.name), column: target && String(target.data.name) }
}

/** What a screen reader says while someone drags a card. */
export const accessibility = Accessibility.configure({
  screenReaderInstructions: {
    draggable:
      'Press space to pick up the card. Move it to another column with the left and right arrow keys, and press space again to drop it. Press escape to cancel.',
  },
  announcements: {
    dragstart: ({ operation }: DragStartEvent) => `Picked up ${getNames(operation).card}.`,
    dragover: ({ operation }: DragOverEvent) => {
      const { card, column } = getNames(operation)
      return column ? `${card} is over ${column}.` : undefined
    },
    dragend: ({ operation, canceled }: DragEndEvent) => {
      const { card, column } = getNames(operation)
      return canceled || !column
        ? `${card} is back where it was.`
        : `Dropped ${card} in ${column}.`
    },
  },
})

/** Moves a card by a whole column when someone presses an arrow key, instead of by a few pixels. */
export function moveByColumn(
  event: DragMoveEvent,
  { registry, actions, collisionObserver }: DragDropManager,
  columnIds: string[],
) {
  if (!(event.nativeEvent instanceof KeyboardEvent)) return
  event.preventDefault()

  const { target, shape } = event.operation
  const direction = Math.sign(event.by?.x ?? 0)
  const columnId = columnIds[columnIds.indexOf(String(target?.id)) + direction]
  const element = direction !== 0 && registry.droppables.get(columnId)?.element
  if (!element || !shape) return

  element.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  const { left, width } = element.getBoundingClientRect()
  // The arrow keys decide which column the card is over, and not its position. The library turns
  // this on again for the next drag.
  collisionObserver.disable()
  void actions.setDropTarget(columnId)
  actions.move({
    by: { x: left + width / 2 - shape.current.center.x, y: 0 },
    // Otherwise the library scrolls the board some more instead of moving the card
    propagate: false,
  })
}
