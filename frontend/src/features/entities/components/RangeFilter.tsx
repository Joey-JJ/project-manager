import type { ComponentProps } from 'react'
import { Input } from '@/shared/ui/input'
import { formatRange, parseRange } from '../filters'

interface RangeFilterProps extends Pick<ComponentProps<'input'>, 'type' | 'step' | 'max'> {
  label: string
  filter: string
  onChange: (filter: string) => void
}

/** Everything from one number or date to another, including those two. */
export function RangeFilter({ label, filter, onChange, ...inputProps }: RangeFilterProps) {
  const { from, to } = parseRange(filter)

  return (
    <div className="flex items-center gap-2">
      <Input
        {...inputProps}
        aria-label={`${label} from`}
        value={from}
        onChange={(event) => onChange(formatRange(event.target.value, to))}
      />
      <span className="text-sm text-muted-foreground">to</span>
      <Input
        {...inputProps}
        aria-label={`${label} to`}
        value={to}
        onChange={(event) => onChange(formatRange(from, event.target.value))}
      />
    </div>
  )
}
