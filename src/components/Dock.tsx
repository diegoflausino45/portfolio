import { Fragment } from 'react'
import { dockGroups } from '@/data/stack'
import type { DockApp } from '@/types'

interface DockItemProps {
  app: DockApp
  onOpen: (target: NonNullable<DockApp['opens']>) => void
}

/**
 * Ícone de app no Dock. No hover ele cresce (e os vizinhos crescem um pouco),
 * mostrando o nome acima, como no macOS. O efeito respeita "reduzir movimento".
 * Apps com `opens` viram botão e abrem a janela correspondente (ex: terminal).
 */
function DockItem({ app, onOpen }: DockItemProps) {
  const { name, path, background, color, running, opens } = app
  const tileClass =
    'relative flex size-11.5 origin-bottom items-center justify-center rounded-[11px] shadow-[0_2px_4px_rgba(0,0,0,0.35)] transition-[scale,translate] duration-200 ease-out motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:scale-125 motion-safe:[li:has(+li:hover)_&]:scale-110 motion-safe:[li:hover+li_&]:scale-110'
  const tileContent = (
    <>
      <span className="absolute inset-0 rounded-[11px] bg-linear-to-b from-white/20 via-transparent to-transparent" />
      <svg viewBox="0 0 24 24" className="relative size-6" fill={color} aria-hidden="true">
        <path d={path} />
      </svg>
    </>
  )

  return (
    <li className="group relative flex flex-col items-center">
      <span className="pointer-events-none absolute -top-12 rounded-md bg-navy/85 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
        {name}
        {opens && <span className="text-white/60"> · abrir terminal</span>}
      </span>

      {opens ? (
        <button
          type="button"
          onClick={() => onOpen(opens)}
          aria-label={`${name} — abrir terminal`}
          className={`${tileClass} cursor-pointer`}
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
        className={`mt-1.5 size-1 rounded-full bg-white/90 ${running ? '' : 'invisible'}`}
        aria-hidden="true"
      />
    </li>
  )
}

/** Dock no rodapé da página com a stack, separada por grupos (some em telas pequenas). */
export function Dock({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  return (
    <div className="hidden flex-none justify-center pb-2.5 md:flex">
      <ul
        aria-label="Tecnologias que uso"
        className="flex items-end gap-2 rounded-[22px] border border-white/35 bg-white/20 px-3 pt-3 pb-1.5 backdrop-blur-md"
      >
        {dockGroups.map((group, index) => (
          <Fragment key={group[0].name}>
            {index > 0 && (
              <li role="separator" aria-hidden="true" className="mx-1 mb-3.5 h-10 w-px self-end bg-white/45" />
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
