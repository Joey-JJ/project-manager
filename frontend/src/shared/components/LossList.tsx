import { Children, useId, type ReactNode } from 'react'

interface LossListProps {
  title: string
  /** One element for each thing that is lost. */
  children: ReactNode
}

/** Everything of one kind that is lost along with a part of the model. Shows nothing without any. */
export function LossList({ title, children }: LossListProps) {
  const titleId = useId()
  const losses = Children.toArray(children)
  if (losses.length === 0) return null

  return (
    <div>
      <p id={titleId} className="text-foreground">
        {title}:
      </p>
      <ul aria-labelledby={titleId} className="list-disc pl-5">
        {losses.map((loss, index) => (
          <li key={index}>{loss}</li>
        ))}
      </ul>
    </div>
  )
}
