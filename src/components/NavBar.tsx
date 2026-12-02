import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navItems } from '@/data/navigation'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'
import { Avatar } from './Avatar'

/**
 * Perfil + abas. No celular vira uma linha só (só a foto e as abas, sem ícones) para
 * sobrar tela para o conteúdo; as abas rolam na horizontal, a ativa é trazida para a
 * vista e um esmaecido na borda direita indica que há mais abas.
 */
export function NavBar({ onOpenAbout }: { onOpenAbout: () => void }) {
  const navRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const [moreToRight, setMoreToRight] = useState(false)

  function updateFade() {
    const nav = navRef.current
    if (nav) setMoreToRight(nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 1)
  }

  useEffect(() => {
    navRef.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    updateFade()
  }, [pathname])

  useEffect(() => {
    window.addEventListener('resize', updateFade)
    return () => window.removeEventListener('resize', updateFade)
  }, [])

  return (
    <div className="flex flex-none items-center gap-2 border-b border-line bg-surface px-3 py-2 sm:flex-wrap sm:justify-between sm:gap-5 sm:px-6 sm:py-3">
      {/* Perfil: abre a janela "Sobre o Diego" */}
      <button
        type="button"
        onClick={onOpenAbout}
        aria-haspopup="dialog"
        title={`Sobre ${profile.name}`}
        className="-m-1 flex flex-none items-center gap-3 rounded-xl p-1 text-left transition-colors hover:bg-brand-soft sm:-m-1.5 sm:p-1.5"
      >
        <Avatar className="size-8 sm:size-10" alt="" />
        {/* No celular o nome some da tela, mas continua sendo o nome do botão para leitores de tela */}
        <span className="sr-only sm:not-sr-only sm:block">
          <span className="block text-sm font-bold text-ink">{profile.name}</span>
          <span className="block text-xs text-muted">{profile.shortRole}</span>
        </span>
      </button>

      <nav
        ref={navRef}
        onScroll={updateFade}
        aria-label="Seções do portfólio"
        className={cn(
          'scrollbar-slim flex min-w-0 flex-1 gap-1 overflow-x-auto sm:flex-none',
          moreToRight && '[mask-image:linear-gradient(to_right,black_80%,transparent)]',
        )}
      >
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2 rounded-[9px] px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors sm:px-4 sm:py-2.5',
                isActive ? 'bg-brand text-white' : 'text-body hover:bg-brand-soft',
              )
            }
          >
            <Icon className="hidden size-4 sm:block" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
