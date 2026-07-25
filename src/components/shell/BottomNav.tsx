import { CalendarDays, House, ListTodo, Target, Timer } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '../utils'

const tabs = [
  { label: 'Home', to: '/', icon: House, matches: (path: string) => path === '/' || path === '/quick-bites' || path === '/preferences' || path === '/progress' },
  { label: 'Tasks', to: '/workspaces', icon: ListTodo, matches: (path: string) => path.startsWith('/workspaces') || path.startsWith('/tasks') },
  { label: 'Calendar', to: '/calendar', icon: CalendarDays, matches: (path: string) => path.startsWith('/calendar') },
  { label: 'Goals', to: '/goals', icon: Target, matches: (path: string) => path.startsWith('/goals') },
  { label: 'Focus', to: '/focus', icon: Timer, matches: (path: string) => path.startsWith('/focus') },
]

export function BottomNav() {
  const { pathname } = useLocation()

  return (
    <nav
      className="absolute inset-x-2 bottom-[calc(8px+env(safe-area-inset-bottom,0px))] z-40 rounded-[20px] border border-line bg-surface p-1.5 shadow-sm"
      aria-label="Primary navigation"
    >
      <ul className="grid grid-cols-5 gap-0.5">
        {tabs.map(({ label, to, icon: Icon, matches }) => {
          const active = matches(pathname)
          return (
            <li key={label}>
              <NavLink
                to={to}
                aria-label={label}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-[15px] px-1 text-nav-label transition-colors',
                  active ? 'bg-primary-tint text-primary' : 'text-ink-3 hover:bg-sunken hover:text-ink-2',
                )}
              >
                <Icon size={21} strokeWidth={active ? 2.5 : 2} className={active ? 'text-primary' : 'text-line'} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
