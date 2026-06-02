import { NavLink } from 'react-router-dom'
import {
  CalendarDays,
  Columns3,
  Compass,
  LayoutDashboard,
} from 'lucide-react'

import { cn } from '@/lib/utils'

const navItems = [
  { to: '/board', label: 'Board', icon: Columns3 },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
] as const

export function Sidebar() {
  return (
    <aside className="flex h-full w-60 shrink-0 flex-col bg-slate-900 text-slate-100">
      <div className="flex items-center gap-2 border-b border-slate-800 px-5 py-5">
        <Compass className="size-5 text-slate-300" />
        <span className="text-lg font-semibold tracking-tight">Compath</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100',
              )
            }
          >
            <Icon className="size-4 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-800 px-5 py-4 text-xs text-slate-500">
        MVP v0.1
      </div>
    </aside>
  )
}
