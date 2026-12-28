import { getErrorMessage } from '@/shared/api/getErrorMessage'
import type { Option } from '@/shared/model/useType'
import { useReorderOptions } from '../api/useReorderOptions'
import { OptionListItem } from './OptionListItem'

interface OptionListProps {
  workspaceId: string
  typeId: string
  propertyId: string
  options: Option[]
}

export function OptionList({ workspaceId, typeId, propertyId, options }: OptionListProps) {
  const reorderOptions = useReorderOptions(workspaceId, typeId, propertyId)
  const { error, isPending } = reorderOptions

  const swap = (index: number, otherIndex: number) => {
    const optionIds = options.map((option) => option.id)
    optionIds[index] = options[otherIndex].id
    optionIds[otherIndex] = options[index].id
    reorderOptions.mutate({ optionIds })
  }

  return (
    <div className="flex flex-col gap-2">
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {getErrorMessage(error)}
        </p>
      )}
      <ol className="divide-y rounded-lg border">
        {options.map((option, index) => (
          <OptionListItem
            key={option.id}
            workspaceId={workspaceId}
            typeId={typeId}
            propertyId={propertyId}
            option={option}
            onMoveUp={isPending || index === 0 ? undefined : () => swap(index, index - 1)}
            onMoveDown={
              isPending || index === options.length - 1 ? undefined : () => swap(index, index + 1)
            }
          />
        ))}
      </ol>
    </div>
  )
}
