import type { Ref } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'
import type { Choice } from '../values'

interface ChoiceSelectProps {
  id?: string
  ref?: Ref<HTMLButtonElement>
  'aria-label'?: string
  'aria-invalid'?: boolean
  'aria-describedby'?: string
  choices: Choice[]
  /** What it says when nothing is chosen. Choosing this undoes an earlier choice. */
  emptyLabel: string
  /** Empty when nothing is chosen. */
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
}

export function ChoiceSelect({
  choices,
  emptyLabel,
  value,
  onChange,
  ...triggerProps
}: ChoiceSelectProps) {
  const items = [{ value: null, label: emptyLabel }, ...choices]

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
