import { ArrowDownIcon, ArrowUpIcon } from 'lucide-react'
import type { Option, Property } from '@/shared/model/useType'
import { Button } from '@/shared/ui/button'
import { useRenameOption } from '../api/useRenameOption'
import { DeleteOptionDialog } from './DeleteOptionDialog'
import { NameDialog } from './NameDialog'

interface OptionListItemProps {
  workspaceId: string
  typeId: string
  typeName: string
  property: Property
  option: Option
  /** Left out when the option can't move in that direction now. */
  onMoveUp?: () => void
  onMoveDown?: () => void
}

export function OptionListItem({
  workspaceId,
  typeId,
  typeName,
  property,
  option,
  onMoveUp,
  onMoveDown,
}: OptionListItemProps) {
  const renameOption = useRenameOption(workspaceId, typeId, property.id, option.id)

  return (
    <li className="flex items-center gap-4 px-4 py-2">
      <span className="min-w-0 flex-1 truncate font-medium">{option.name}</span>
      <div className="flex shrink-0 gap-2">
        {/* Stay focusable, so someone with a keyboard can keep moving the same option */}
        <Button
          variant="outline"
          size="icon"
          className="aria-disabled:opacity-50"
          aria-label={`Move ${option.name} up`}
          disabled={!onMoveUp}
          focusableWhenDisabled
          onClick={onMoveUp}
        >
          <ArrowUpIcon />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="aria-disabled:opacity-50"
          aria-label={`Move ${option.name} down`}
          disabled={!onMoveDown}
          focusableWhenDisabled
          onClick={onMoveDown}
        >
          <ArrowDownIcon />
        </Button>
        <NameDialog
          trigger={
            <Button variant="outline" aria-label={`Rename ${option.name}`}>
              Rename
            </Button>
          }
          title={`Rename ${option.name}`}
          submitLabel="Rename"
          name={option.name}
          onSubmit={renameOption.mutateAsync}
        />
        <DeleteOptionDialog
          workspaceId={workspaceId}
          typeId={typeId}
          typeName={typeName}
          property={property}
          option={option}
        />
      </div>
    </li>
  )
}
