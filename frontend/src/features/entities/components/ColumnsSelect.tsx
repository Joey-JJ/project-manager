import { useId } from 'react'
import type { Property } from '@/shared/model/useType'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'

interface ColumnsSelectProps {
  choiceProperties: Property[]
  /** The ID of the property that makes the columns now. */
  propertyId: string
  onChange: (propertyId: string) => void
}

/** Chooses which choice property makes the columns of a board. */
export function ColumnsSelect({ choiceProperties, propertyId, onChange }: ColumnsSelectProps) {
  const id = useId()
  const items = choiceProperties.map((property) => ({ value: property.id, label: property.name }))

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        Columns
      </label>
      <Select
        items={items}
        value={propertyId}
        onValueChange={(newId: string | null) => newId && onChange(newId)}
      >
        <SelectTrigger id={id} className="w-48">
          <SelectValue className="truncate" />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
