import type { ReactNode } from 'react'

interface LossCountProps {
  /** Which data is lost, such as "This also deletes every permit". */
  children: ReactNode
  count: number
}

/** A sentence that ends with a number, because the app can't make a plural of the name of a type. */
export function LossCount({ children, count }: LossCountProps) {
  return (
    <p>
      {children}: <span className="font-medium whitespace-nowrap text-foreground">{count} in total</span>.
    </p>
  )
}
