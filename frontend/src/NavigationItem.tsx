import type { ReactNode } from 'react'
import { NavLink } from 'react-router'
import { cn } from '@/shared/lib/utils'

interface NavigationItemProps {
  to: string
  /** Only highlight the item on exactly this page, and not on the pages below it. */
  end?: boolean
  children: ReactNode
}

/** An entry in the navigation of a workspace. */
export function NavigationItem({ to, end, children }: NavigationItemProps) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          'truncate rounded-lg px-2.5 py-1.5 text-sm outline-none hover:bg-sidebar-accent focus-visible:ring-3 focus-visible:ring-ring/50',
          isActive && 'bg-sidebar-accent font-medium',
        )
      }
    >
      {children}
    </NavLink>
  )
}
