import type { Ref } from 'react'
import { readRequiredLink, toText } from '@/shared/model/readRule'
import type { Relationship } from '@/shared/model/useRelationships'
import type { Property } from '@/shared/model/useType'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'
import type { RuleFormValues } from '../ruleFormValues'

/** What a rule can require: a property, or a link on one side of a relationship. */
type Required = Pick<RuleFormValues, 'propertyId' | 'relationshipId' | 'side'>

interface RequiredSelectProps {
  id?: string
  ref?: Ref<HTMLButtonElement>
  'aria-invalid'?: boolean
  'aria-describedby'?: string
  typeId: string
  /** The properties of the type. */
  properties: Property[]
  /** All relationships in the workspace. */
  relationships: Relationship[]
  value: Required
  onChange: (required: Required) => void
}

const toKey = ({ propertyId, relationshipId, side }: Required) =>
  propertyId || (relationshipId && `${relationshipId} ${side}`)

export function RequiredSelect({
  typeId,
  properties,
  relationships,
  value,
  onChange,
  ...triggerProps
}: RequiredSelectProps) {
  const toItem = (required: Required, label: string) => ({
    value: toKey(required),
    label,
    required,
  })

  const groups = [
    {
      label: 'Properties',
      items: properties.map(({ id, name }) =>
        toItem({ propertyId: id, relationshipId: '', side: '' }, name),
      ),
    },
    {
      label: 'Relationships',
      // A relationship between the type and itself is in here twice, once for each side
      items: (['source', 'target'] as const).flatMap((side) =>
        relationships
          .filter((relationship) => relationship[side].typeId === typeId)
          .map((relationship) =>
            toItem(
              { propertyId: '', relationshipId: relationship.id, side },
              toText(readRequiredLink(relationship, side, relationships)),
            ),
          ),
      ),
    },
  ].filter((group) => group.items.length > 0)
  const items = groups.flatMap((group) => group.items)

  return (
    <Select
      items={items}
      value={toKey(value) || null}
      onValueChange={(key) => {
        const item = items.find((candidate) => candidate.value === key)
        if (item) onChange(item.required)
      }}
    >
      <SelectTrigger className="w-full" {...triggerProps}>
        <SelectValue className="truncate" placeholder="Choose a property or a relationship" />
      </SelectTrigger>
      <SelectContent>
        {groups.map((group) => (
          <SelectGroup key={group.label}>
            <SelectLabel>{group.label}</SelectLabel>
            {group.items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  )
}
