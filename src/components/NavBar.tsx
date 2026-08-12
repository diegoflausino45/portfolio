import { NavLink } from 'react-router-dom'
import { navItems } from '@/data/navigation'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'

export function NavBar() {
  return (
    <div className="flex flex-none flex-wrap items-center justify-between gap-5 border-b border-line bg-surface px-6 py-3">
      <div className="flex flex-none items-center gap-3">
        <div className="avatar-gradient flex size-10 items-center justify-center rounded-full text-sm font-black text-white">
          {profile.initials}
        </div>
        <div>
          <p className="text-sm font-bold text-ink">{profile.name}</p>
          <p className="hidden text-xs text-muted sm:block">{profile.shortRole}</p>
        </div>
      </div>

      <nav aria-label="Seções do portfólio" className="scrollbar-slim flex gap-1 overflow-x-auto">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2 rounded-[9px] px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors',
                isActive ? 'bg-brand text-white' : 'text-body hover:bg-brand-soft',
              )
            }
          >
            <Icon className="size-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
