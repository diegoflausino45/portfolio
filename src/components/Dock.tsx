import { Fragment, useEffect, useState } from 'react'
import { dockGroups } from '@/data/stack'
import type { DockApp } from '@/types'
import { cn } from '@/lib/cn'

const HINT_KEY = 'terminal-hint-seen'

/**
 * Dica "Experimente o terminal" na primeira visita: aparece após 1,5s, some em
 * ~7s (ou ao abrir o terminal) e não volta mais neste navegador.
 */
function useFirstVisitHint() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (localStorage.getItem(HINT_KEY)) return
    } catch {
      // sem armazenamento: mostra a dica nesta visita mesmo assim
    }
    const show = setTimeout(() => {
      setVisible(true)
      try {
        localStorage.setItem(HINT_KEY, '1')
      } catch {
        // idem
      }
    }, 1500)
    const hide = setTimeout(() => setVisible(false), 8500)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [])

  return [visible, () => setVisible(false)] as const
}

interface DockItemProps {
  app: DockApp
  onOpen: (target: NonNullable<DockApp['opens']>) => void
  showHint: boolean
}

/**
 * Ícone de app no Dock. Com mouse, ele cresce no hover (e os vizinhos crescem um
 * pouco), mostrando o nome acima, como no macOS; o efeito respeita "reduzir
 * movimento". Apps com `opens` viram botão e abrem a janela correspondente.
 * No celular só aparecem os apps "em uso" (`running`), em tamanho menor.
 */
function DockItem({ app, onOpen, showHint }: DockItemProps) {
  const { name, path, background, color, running, opens } = app
  const tileClass = cn(
    'relative flex size-9.5 origin-bottom items-center justify-center rounded-[9px] shadow-[0_2px_4px_rgba(0,0,0,0.35)] md:size-11.5 md:rounded-[11px]',
    // Crescimento só onde existe hover de verdade (no toque ele ficaria "preso")
    'transition-[scale,translate] duration-200 ease-out motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:scale-125',
    'motion-safe:can-hover:[li:has(+li:hover)_&]:scale-110 motion-safe:can-hover:[li:hover+li_&]:scale-110',
  )
  const tileContent = (
    <>
      <span className="absolute inset-0 rounded-[inherit] bg-linear-to-b from-white/20 via-transparent to-transparent" />
      <svg viewBox="0 0 24 24" className="relative size-5 md:size-6" fill={color} aria-hidden="true">
        <path d={path} />
      </svg>
    </>
  )

  return (
    <li className={cn('group relative flex-col items-center', running ? 'flex' : 'hidden md:flex')}>
      <span className="pointer-events-none absolute -top-12 rounded-md bg-navy/85 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-has-focus-visible:opacity-100">
        {name}
        {opens && <span className="text-white/60"> · abrir terminal</span>}
      </span>

      {/* Dica da primeira visita, alinhada à direita (o ícone fica na ponta do Dock) */}
      {opens && showHint && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-full z-10 mb-3 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white shadow-lg motion-safe:animate-window-open"
        >
          Experimente o terminal <span className="font-mono">›_</span>
          <span className="absolute -bottom-1 right-[15px] size-2 rotate-45 bg-brand md:right-[19px]" />
        </span>
      )}

      {opens ? (
        <button
          type="button"
          onClick={() => onOpen(opens)}
          aria-label={`${name} — abrir terminal`}
          className={cn(tileClass, 'cursor-pointer')}
          style={{ background }}
        >
          {tileContent}
        </button>
      ) : (
        <div className={tileClass} style={{ background }}>
          {tileContent}
        </div>
      )}

      <span
        className={cn('mt-1 size-1 rounded-full bg-white/90 md:mt-1.5', !running && 'invisible')}
        aria-hidden="true"
      />
    </li>
  )
}

/** Dock no rodapé da página com a stack, separada por grupos. */
export function Dock({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const [hintVisible, hideHint] = useFirstVisitHint()

  function open() {
    hideHint()
    onOpenTerminal()
  }

  return (
    <div className="flex flex-none justify-center pb-2 md:pb-2.5">
      <ul
        aria-label="Tecnologias que uso"
        className="flex items-end gap-1.5 rounded-[18px] border border-white/35 bg-white/20 px-2.5 pt-2.5 pb-1 backdrop-blur-md md:gap-2 md:rounded-[22px] md:px-3 md:pt-3 md:pb-1.5"
      >
        {dockGroups.map((group, index) => (
          <Fragment key={group[0].name}>
            {index > 0 && (
              <li
                role="separator"
                aria-hidden="true"
                className={cn(
                  'mx-1 mb-3 h-8 w-px self-end bg-white/45 md:mb-3.5 md:h-10',
                  // No celular, grupos sem app "em uso" somem — e o separador junto
                  group.some((app) => app.running) ? 'block' : 'hidden md:block',
                )}
              />
            )}
            {group.map((app) => (
              <DockItem key={app.name} app={app} onOpen={open} showHint={hintVisible} />
            ))}
          </Fragment>
        ))}
      </ul>
    </div>
  )
}
