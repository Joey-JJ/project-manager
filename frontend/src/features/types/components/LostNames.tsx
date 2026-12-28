interface LostNamesProps {
  title: string
  names: string[]
}

/** The names of the smaller parts that are lost along with a part of the model. Shows nothing without any. */
export function LostNames({ title, names }: LostNamesProps) {
  return (
    names.length > 0 && (
      <p>
        <span className="text-foreground">{title}:</span> {names.join(', ')}
      </p>
    )
  )
}
