import { useState, type ReactElement, type ReactNode } from 'react'
import { getErrorMessage } from '@/shared/api/getErrorMessage'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/shared/ui/alert-dialog'

interface ConfirmDialogProps {
  /** The button that opens the dialog. */
  trigger: ReactElement
  title: string
  /** What will be lost. */
  children: ReactNode
  confirmLabel: string
  /** False as long as it isn't clear yet what will be lost. */
  canConfirm?: boolean
  onOpenChange?: (isOpen: boolean) => void
  /** The dialog closes when this succeeds, and shows the error when it fails. */
  onConfirm: () => Promise<unknown>
}

/** Asks for confirmation before something is deleted. */
export function ConfirmDialog({
  trigger,
  title,
  children,
  confirmLabel,
  canConfirm = true,
  onOpenChange,
  onConfirm,
}: ConfirmDialogProps) {
  const [open, setOpen] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<Error>()

  const changeOpen = (isOpen: boolean) => {
    setOpen(isOpen)
    onOpenChange?.(isOpen)
  }

  const confirm = async () => {
    setIsPending(true)
    setError(undefined)
    try {
      await onConfirm()
      changeOpen(false)
    } catch (failure) {
      setError(failure as Error)
    } finally {
      setIsPending(false)
    }
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(isOpen) => {
        changeOpen(isOpen)
        setError(undefined)
      }}
    >
      <AlertDialogTrigger render={trigger} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="wrap-anywhere">{title}</AlertDialogTitle>
          {/* Not a paragraph, because it can contain lists */}
          <AlertDialogDescription render={<div />} className="wrap-anywhere">
            {children}
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {getErrorMessage(error)}
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel size="lg">Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            size="lg"
            disabled={isPending || !canConfirm}
            onClick={() => void confirm()}
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
