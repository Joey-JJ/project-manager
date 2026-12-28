import type { components } from '@/shared/api/schema'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'

export type MemberRole = components['schemas']['MemberRole']

const roles: { value: MemberRole; label: string }[] = [
  { value: 'contributor', label: 'Contributor' },
  { value: 'modeller', label: 'Modeller' },
]

interface RoleSelectProps {
  id?: string
  'aria-label'?: string
  value: MemberRole
  disabled?: boolean
  onChange: (role: MemberRole) => void
}

export function RoleSelect({ value, disabled, onChange, ...triggerProps }: RoleSelectProps) {
  return (
    <Select
      items={roles}
      value={value}
      disabled={disabled}
      onValueChange={(role) => {
        if (role) onChange(role)
      }}
    >
      <SelectTrigger className="w-36" {...triggerProps}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {roles.map((role) => (
          <SelectItem key={role.value} value={role.value}>
            {role.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
