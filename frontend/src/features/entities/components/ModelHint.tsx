import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/shared/lib/utils'
import { buttonVariants } from '@/shared/ui/button'
import { useCurrentWorkspace } from '@/shared/workspace/useCurrentWorkspace'

interface ModelHintProps {
  /** What the model lacks. */
  children: ReactNode
  settingsPath: string
  settingsLabel: string
}

/** Says what the model lacks, and leads a modeller to the settings to add it. */
export function ModelHint({ children, settingsPath, settingsLabel }: ModelHintProps) {
  const { role } = useCurrentWorkspace()

  return (
    <div className="flex flex-col items-start gap-4">
      <p className="text-muted-foreground">
        {children} {role !== 'modeller' && 'A modeller can add this in the settings.'}
      </p>
      {role === 'modeller' && (
        <Link to={settingsPath} className={cn(buttonVariants({ variant: 'outline' }))}>
          {settingsLabel}
        </Link>
      )}
    </div>
  )
}
