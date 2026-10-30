import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navItems } from '@/data/navigation'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'
import { AboutDialog } from './AboutDialog'
import { Avatar } from './Avatar'

export function NavBar() {
  const [aboutOpen, setAboutOpen] = useState(false)

  return (
    <div className="flex flex-none flex-wrap items-center justify-between gap-5 border-b border-line bg-surface px-6 py-3">
      {/* Perfil: abre a janela "Sobre o Diego" */}
      <button
        type="button"
        onClick={() => setAboutOpen(true)}
        aria-haspopup="dialog"
        title={`Sobre ${profile.name}`}
        className="-m-1.5 flex flex-none items-center gap-3 rounded-xl p-1.5 text-left transition-colors hover:bg-brand-soft"
      >
        <Avatar className="size-10" alt="" />
        <span>
          <span className="block text-sm font-bold text-ink">{profile.name}</span>
          <span className="hidden text-xs text-muted sm:block">{profile.shortRole}</span>
        </span>
      </button>
      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />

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
