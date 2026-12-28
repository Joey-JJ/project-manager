import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'
import { propertyTypes, type PropertyType } from '../propertyTypes'

const items = (Object.keys(propertyTypes) as PropertyType[]).map((propertyType) => ({
  value: propertyType,
  label: propertyTypes[propertyType].label,
}))

interface PropertyTypeSelectProps {
  id?: string
  'aria-invalid'?: boolean
  'aria-describedby'?: string
  value: PropertyType
  onChange: (propertyType: PropertyType) => void
}

export function PropertyTypeSelect({ value, onChange, ...triggerProps }: PropertyTypeSelectProps) {
  return (
    <Select
      items={items}
      value={value}
      onValueChange={(propertyType) => {
        if (propertyType) onChange(propertyType)
      }}
    >
      <SelectTrigger className="w-full" {...triggerProps}>
        <SelectValue />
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
