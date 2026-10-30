import { Fragment } from 'react'
import { dockGroups } from '@/data/stack'
import type { DockApp } from '@/types'
import { cn } from '@/lib/cn'

interface DockItemProps {
  app: DockApp
  onOpen: (target: NonNullable<DockApp['opens']>) => void
}

/**
 * Ícone de app no Dock. Com mouse, ele cresce no hover (e os vizinhos crescem um
 * pouco), mostrando o nome acima, como no macOS; o efeito respeita "reduzir
 * movimento". Apps com `opens` viram botão e abrem a janela correspondente.
 * No celular só aparecem os apps "em uso" (`running`), em tamanho menor.
 */
function DockItem({ app, onOpen }: DockItemProps) {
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
              <DockItem key={app.name} app={app} onOpen={onOpenTerminal} />
            ))}
          </Fragment>
        ))}
      </ul>
    </div>
  )
}
