import type { Ref } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'
import type { SelectableValue } from '../values'

interface ValueSelectProps {
  id?: string
  ref?: Ref<HTMLButtonElement>
  'aria-label'?: string
  'aria-invalid'?: boolean
  'aria-describedby'?: string
  values: SelectableValue[]
  /** What it says when nothing is chosen. Choosing it goes back to nothing. */
  emptyLabel: string
  /** Empty when nothing is chosen. */
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
}

export function ValueSelect({
  values,
  emptyLabel,
  value,
  onChange,
  ...triggerProps
}: ValueSelectProps) {
  const items = [{ value: null, label: emptyLabel }, ...values]

  return (
    <Select
      items={items}
      value={value || null}
      onValueChange={(newValue: string | null) => onChange(newValue ?? '')}
    >
      <SelectTrigger className="w-full" {...triggerProps}>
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
  )
}
