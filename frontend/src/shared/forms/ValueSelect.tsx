import type { Ref } from 'react'
import type { SelectableValue } from '@/shared/model/values'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'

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
      // An option can be deleted while it's still in a form or a URL
      value={values.some((selectable) => selectable.value === value) ? value : null}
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
