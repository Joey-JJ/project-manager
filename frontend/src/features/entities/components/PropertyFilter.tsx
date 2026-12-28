import { XIcon } from 'lucide-react'
import { useId } from 'react'
import { ValueSelect } from '@/shared/forms/ValueSelect'
import type { Property } from '@/shared/model/useType'
import { getSelectableValues } from '@/shared/model/values'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import type { Member } from '@/shared/workspace/useMembers'
import { noValueFilter } from '../filters'
import { RangeFilter } from './RangeFilter'

interface PropertyFilterProps {
  property: Property
  members: Member[]
  filter: string
  onChange: (filter: string) => void
  onRemove: () => void
}

/** A filter that fits the property type. */
export function PropertyFilter(props: PropertyFilterProps) {
  const { property, onRemove } = props
  const labelId = useId()

  return (
    <div role="group" aria-labelledby={labelId} className="flex max-w-full flex-col gap-1">
      <span id={labelId} className="max-w-64 truncate text-sm font-medium">
        {property.name}
      </span>
      <div className="flex items-center gap-1">
        <FilterInput {...props} />
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Remove the filter on ${property.name}`}
          onClick={onRemove}
        >
          <XIcon />
        </Button>
      </div>
    </div>
  )
}

function FilterInput({ property, members, filter, onChange }: PropertyFilterProps) {
  const selectableValues = getSelectableValues(property, members)
  if (selectableValues) {
    return (
      <div className="w-48">
        <ValueSelect
          aria-label={property.name}
          values={[...selectableValues, { value: noValueFilter, label: 'No value' }]}
          emptyLabel="Any"
          value={filter}
          onChange={onChange}
        />
      </div>
    )
  }

  switch (property.propertyType) {
    case 'number':
      return (
        <RangeFilter
          label={property.name}
          type="number"
          step="any"
          filter={filter}
          onChange={onChange}
        />
      )
    case 'date':
      return (
        <RangeFilter
          label={property.name}
          type="date"
          max="9999-12-31"
          filter={filter}
          onChange={onChange}
        />
      )
    default:
      return (
        <Input
          aria-label={property.name}
          placeholder="Contains…"
          className="w-48"
          value={filter}
          onChange={(event) => onChange(event.target.value)}
        />
      )
  }
}
