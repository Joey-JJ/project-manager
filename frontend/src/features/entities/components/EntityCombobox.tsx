import { useState, type Ref } from 'react'
import { compareText } from '@/shared/lib/compareText'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/shared/ui/combobox'
import type { Entity } from '../api/useEntities'

// Enough to look through. Typing part of a name finds the others.
const maxShown = 50

interface EntityComboboxProps {
  id?: string
  ref?: Ref<HTMLInputElement>
  'aria-invalid'?: boolean
  'aria-describedby'?: string
  autoFocus?: boolean
  entities: Entity[]
  /** The ID of the chosen entity, or empty. */
  value: string
  onChange: (entityId: string) => void
  onBlur?: () => void
}

/** Finds an entity by its name. */
export function EntityCombobox({ entities, value, onChange, ...inputProps }: EntityComboboxProps) {
  // Kept here, because the combobox itself would empty the input together with the choice
  const [text, setText] = useState('')
  const items = entities
    .map(({ id, name }) => ({ value: id, label: name }))
    .toSorted((a, b) => compareText(a.label, b.label))

  return (
    <Combobox
      items={items}
      limit={maxShown}
      autoHighlight
      value={items.find((item) => item.value === value) ?? null}
      isItemEqualToValue={(a, b) => a.value === b.value}
      onValueChange={(item) => onChange(item?.value ?? '')}
      inputValue={text}
      onInputValueChange={(newText, { reason }) => {
        setText(newText)
        // Otherwise the earlier choice stays, while the input shows something else
        if (reason === 'input-change') onChange('')
      }}
    >
      <ComboboxInput placeholder="Search by name" {...inputProps} />
      <ComboboxContent>
        <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
        <ComboboxList>
          {(item: (typeof items)[number]) => (
            <ComboboxItem key={item.value} value={item}>
              <span className="truncate">{item.label}</span>
            </ComboboxItem>
          )}
        </ComboboxList>
        {items.length > maxShown && (
          <p className="border-t px-2.5 py-2 text-xs text-muted-foreground">
            Shows at most {maxShown} of {items.length}. Type part of a name to find the others.
          </p>
        )}
      </ComboboxContent>
    </Combobox>
  )
}
