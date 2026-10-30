import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { BatteryFull, Check, Moon, Sun, Wifi } from 'lucide-react'
import { appMenu, menuBarMenus } from '@/data/navigation'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'
import type { Theme } from '@/lib/theme'
import type { MenuAction, MenuBarMenu } from '@/types'

const weekday = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' })
const time = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' })

/** Relógio da barra de menu, no formato do macOS: "qui. 09:41". */
function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000)
    return () => clearInterval(id)
  }, [])

  return (
    <time dateTime={now.toISOString()} className="font-medium tabular-nums">
      {weekday.format(now)} {time.format(now)}
    </time>
  )
}

/** Menu aberto e se foi aberto pelo teclado (aí o foco vai para o primeiro item) */
type OpenMenu = { index: number; viaKeyboard: boolean } | null

interface MenuProps {
  menu: MenuBarMenu
  open: boolean
  focusOnOpen: boolean
  className?: string
  isChecked: (action: MenuAction) => boolean | undefined
  onToggle: (viaKeyboard: boolean) => void
  onHover: () => void
  onMove: (direction: 1 | -1) => void
  onClose: () => void
  onSelect: (action: MenuAction) => void
}

function Menu({ menu, open, focusOnOpen, className, isChecked, onToggle, onHover, onMove, onClose, onSelect }: MenuProps) {
  const id = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const menuItems = () => [...(listRef.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? [])]

  useEffect(() => {
    if (open && focusOnOpen) menuItems()[0]?.focus()
  }, [open, focusOnOpen])

  function handleButtonKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onToggle(true)
    }
  }

  function handleListKeyDown(event: KeyboardEvent) {
    const items = menuItems()
    const current = items.indexOf(document.activeElement as HTMLElement)

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      items[(current + step + items.length) % items.length]?.focus()
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      onMove(event.key === 'ArrowRight' ? 1 : -1)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      buttonRef.current?.focus()
    } else if (event.key === 'Tab') {
      onClose()
    }
  }

  return (
    <div className={cn('relative', className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => onToggle(false)}
        onMouseEnter={onHover}
        onKeyDown={handleButtonKeyDown}
        className={cn(
          'rounded-[5px] px-2 leading-6 transition-colors',
          menu === appMenu && 'font-bold',
          open ? 'bg-white/25' : 'can-hover:hover:bg-white/10',
        )}
      >
        {menu.label}
      </button>

      {open && (
        <ul
          ref={listRef}
          id={id}
          role="menu"
          aria-label={menu.label}
          onKeyDown={handleListKeyDown}
          className="absolute top-full left-0 z-50 mt-1 min-w-56 rounded-lg border border-black/10 bg-white/95 p-1 text-[13px] text-[#1d1d1f] shadow-[0_10px_30px_rgba(0,0,0,0.3)] motion-safe:animate-window-open dark:border-white/10 dark:bg-[#2a2b30]/95 dark:text-[#f5f5f7]"
        >
          {menu.items.map((item, index) => {
            if (!item) {
              return <li key={`sep-${index}`} role="separator" className="mx-2 my-1 h-px bg-black/10 dark:bg-white/15" />
            }
            const checked = isChecked(item.action)
            return (
              <li key={item.label} role="none">
                <button
                  type="button"
                  role={checked === undefined ? 'menuitem' : 'menuitemcheckbox'}
                  aria-checked={checked}
                  tabIndex={-1}
                  onClick={() => onSelect(item.action)}
                  className="flex w-full items-center gap-1.5 rounded-[5px] px-2 py-1 text-left outline-none hover:bg-brand hover:text-white focus:bg-brand focus:text-white"
                >
                  <span className="w-4 flex-none" aria-hidden="true">
                    {checked && <Check className="size-3.5" />}
                  </span>
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

interface MenuBarProps {
  theme: Theme
  onToggleTheme: () => void
  onAction: (action: MenuAction) => void
}

/**
 * Barra de menu no topo da página, imitando a do macOS. Os menus funcionam
 * (teclado: Enter/↓ abre, ↑↓ navega, ←→ troca de menu, Esc fecha); no celular só
 * aparece o menu "Diego". À direita: disponibilidade, modo escuro e relógio.
 */
export function MenuBar({ theme, onToggleTheme, onAction }: MenuBarProps) {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null)
  const barRef = useRef<HTMLElement>(null)
  const menus = [appMenu, ...menuBarMenus]

  // Clique fora da barra fecha o menu aberto
  useEffect(() => {
    if (!openMenu) return
    const handlePointerDown = (event: PointerEvent) => {
      if (!barRef.current?.contains(event.target as Node)) setOpenMenu(null)
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [openMenu])

  // No celular só o menu "Diego" está visível, então ←→ não troca de menu
  const visibleCount = () => (matchMedia('(min-width: 768px)').matches ? menus.length : 1)

  return (
    <header
      ref={barRef}
      className="relative z-40 flex h-7 flex-none items-center justify-between gap-4 bg-navy/35 px-2 text-[13px] text-white backdrop-blur-md md:px-2.5"
    >
      <nav aria-label="Barra de menu" className="flex items-center">
        {menus.map((menu, index) => (
          <Menu
            key={menu.label}
            menu={menu}
            className={index > 0 ? 'hidden md:block' : undefined}
            open={openMenu?.index === index}
            focusOnOpen={openMenu?.index === index && openMenu.viaKeyboard}
            isChecked={(action) => (action === 'toggle-theme' ? theme === 'dark' : undefined)}
            onToggle={(viaKeyboard) =>
              setOpenMenu((current) => (current?.index === index && !viaKeyboard ? null : { index, viaKeyboard }))
            }
            onHover={() => openMenu && openMenu.index !== index && setOpenMenu({ index, viaKeyboard: false })}
            onMove={(direction) => {
              const count = visibleCount()
              setOpenMenu({ index: (index + direction + count) % count, viaKeyboard: true })
            }}
            onClose={() => setOpenMenu(null)}
            onSelect={(action) => {
              setOpenMenu(null)
              onAction(action)
            }}
          />
        ))}
      </nav>

      <div className="flex items-center gap-3 pr-2 md:gap-4">
        {profile.available && (
          <span className="flex items-center gap-2 font-semibold">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-green-400 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-green-400" />
            </span>
            disponível
          </span>
        )}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
          title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
          className="rounded-[5px] p-0.5 transition-colors can-hover:hover:bg-white/15"
        >
          {theme === 'dark' ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
        </button>
        <Wifi className="hidden size-4 sm:block" aria-hidden="true" />
        <BatteryFull className="hidden size-5 sm:block" aria-hidden="true" />
        <Clock />
      </div>
    </header>
  )
}
