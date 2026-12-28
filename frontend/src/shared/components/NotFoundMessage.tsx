import { UpLink } from './UpLink'

interface NotFoundMessageProps {
  /** What doesn't exist, such as "type". */
  what: string
  /** The page with all types. */
  typesPath: string
}

export function NotFoundMessage({ what, typesPath }: NotFoundMessageProps) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Can't find this {what}</h1>
      <p className="text-muted-foreground">
        This {what} doesn't exist in this workspace. Maybe it was deleted.
      </p>
      <UpLink to={typesPath}>All types</UpLink>
    </div>
  )
}
