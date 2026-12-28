import type { ReactElement, ReactNode } from 'react'
import { getErrorMessage } from '@/shared/api/getErrorMessage'
import type { LossesQuery } from '@/shared/model/useLosses'
import { ConfirmDialog } from './ConfirmDialog'
import { LossList } from './LossList'
import { RuleSentence } from './RuleSentence'

interface DeleteModelPartDialogProps {
  /** The button that opens the dialog. */
  trigger: ReactElement
  /** What kind of part it is. */
  part: 'type' | 'property' | 'option' | 'relationship'
  name: string
  losses: LossesQuery
  /** Which data is lost. Leave this out when there is none. */
  children?: ReactNode
  /** Shown when neither data nor rules are lost. */
  nothingLost: string
  onOpenChange: (isOpen: boolean) => void
  onConfirm: () => Promise<unknown>
}

/** Shows exactly what is lost along with a part of the model, before a modeller confirms deleting it. */
export function DeleteModelPartDialog({
  trigger,
  part,
  name,
  losses,
  children,
  nothingLost,
  onOpenChange,
  onConfirm,
}: DeleteModelPartDialogProps) {
  const { data, error, isFetching, isSuccess } = losses
  const isLoaded = isSuccess && !isFetching

  return (
    <ConfirmDialog
      trigger={trigger}
      title={`Delete ${name}?`}
      confirmLabel={`Delete ${part}`}
      canConfirm={isLoaded}
      onOpenChange={onOpenChange}
      onConfirm={onConfirm}
    >
      {isLoaded ? (
        <div className="flex flex-col gap-3">
          <div className="flex max-h-96 flex-col gap-3 overflow-y-auto">
            {children}
            <LossList title="Rules that are deleted too">
              {data.rules.map((rule) => (
                <RuleSentence key={rule.id} rule={rule} relationships={data.relationships} />
              ))}
            </LossList>
            {!children && data.rules.length === 0 && <p>{nothingLost} Nothing else is lost.</p>}
          </div>
          <p>You can't undo this.</p>
        </div>
      ) : (
        <p role={error && !isFetching ? 'alert' : 'status'}>
          {error && !isFetching ? getErrorMessage(error) : 'Checking what will be lost…'}
        </p>
      )}
    </ConfirmDialog>
  )
}
