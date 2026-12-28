import type { Ref } from 'react'
import type { components } from '@/shared/api/schema'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'

interface TypeSelectProps {
  id?: string
  ref?: Ref<HTMLButtonElement>
  'aria-invalid'?: boolean
  'aria-describedby'?: string
  types: components['schemas']['TypeListItem'][]
  /** The ID of the chosen type, or empty. */
  value: string
  onChange: (typeId: string) => void
}

export function TypeSelect({ types, value, onChange, ...triggerProps }: TypeSelectProps) {
  return (
    <Select
      items={types.map((type) => ({ value: type.id, label: type.name }))}
      value={value || null}
      onValueChange={(typeId) => {
        if (typeId) onChange(typeId)
      }}
    >
      <SelectTrigger className="w-full" {...triggerProps}>
        <SelectValue placeholder="Choose a type" />
      </SelectTrigger>
      <SelectContent>
        {types.map((type) => (
          <SelectItem key={type.id} value={type.id}>
            {type.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
