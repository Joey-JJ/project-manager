import { useSearchParams } from 'react-router'
import type { Property } from '@/shared/model/useType'

/** Stands for the built-in name, next to the IDs of the properties. */
export const nameColumn = 'name'

const sortParameter = 'sort'
const orderParameter = 'order'

/**
 * How a list of entities is filtered and sorted. It's kept in the URL, under the name or a property's ID.
 *
 * @param properties The properties of the type, or undefined while they're loading.
 */
export function useListView(properties: Property[] = []) {
  const [parameters, setParameters] = useSearchParams()
  const requestedColumn = parameters.get(sortParameter) ?? nameColumn
  // Back to the usual order when the property in the URL was deleted
  const sortedColumn = properties.some(({ id }) => id === requestedColumn)
    ? requestedColumn
    : nameColumn
  const descending =
    requestedColumn === sortedColumn && parameters.get(orderParameter) === 'desc'

  const change = (update: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(parameters)
    update(next)
    setParameters(next, {
      // The back button leaves the list, instead of undoing every letter
      replace: true,
      // Otherwise the inputs that show a filter fall behind while someone types
      flushSync: true,
    })
  }

  return {
    sortedColumn,
    descending,

    /** Sorts by a column, or turns the order around if it's already sorted by that one. */
    sortBy: (column: string) =>
      change((next) => {
        next.set(sortParameter, column)
        next.set(orderParameter, column === sortedColumn && !descending ? 'desc' : 'asc')
      }),

    /** Empty when someone added the filter without filling it in, and null without a filter. */
    getFilter: (column: string) => parameters.get(column),

    setFilter: (column: string, filter: string) => change((next) => next.set(column, filter)),

    removeFilter: (column: string) => change((next) => next.delete(column)),

    clearFilters: (columns: string[]) =>
      change((next) => columns.forEach((column) => next.delete(column))),
  }
}

export type ListView = ReturnType<typeof useListView>
