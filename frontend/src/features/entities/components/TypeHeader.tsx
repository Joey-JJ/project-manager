import { Link, NavLink } from 'react-router'
import { cn } from '@/shared/lib/utils'
import { typeNameInSentence } from '@/shared/model/typeNameInSentence'
import { buttonVariants } from '@/shared/ui/button'

interface TypeHeaderProps {
  name: string
  /** The page with the list of this type. The other pages are below it. */
  typePath: string
}

/** The top of every page that shows the entities of a type, with links to switch between those pages. */
export function TypeHeader({ name, typePath }: TypeHeaderProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-4">
        <h1 className="min-w-0 text-2xl font-semibold wrap-anywhere">{name}</h1>
        <Link to={`${typePath}/entities/new`} className={cn(buttonVariants({ size: 'lg' }))}>
          New {typeNameInSentence(name)}
        </Link>
      </div>
      <nav aria-label="View" className="flex gap-1 self-start rounded-lg bg-muted p-1">
        <ViewLink to={typePath}>List</ViewLink>
        <ViewLink to={`${typePath}/board`}>Board</ViewLink>
      </nav>
    </div>
  )
}

function ViewLink({ to, children }: { to: string; children: string }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        cn(
          'rounded-md px-2.5 py-1 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
          isActive ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground',
        )
      }
    >
      {children}
    </NavLink>
  )
}
