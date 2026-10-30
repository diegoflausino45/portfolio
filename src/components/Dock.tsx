import { Fragment } from 'react'
import { dockGroups } from '@/data/stack'
import type { DockApp } from '@/types'

/**
 * Ícone de app no Dock. No hover ele cresce (e os vizinhos crescem um pouco),
 * mostrando o nome acima, como no macOS. O efeito respeita "reduzir movimento".
 */
function DockItem({ name, path, background, color, running }: DockApp) {
  return (
    <li className="group relative flex flex-col items-center">
      <span className="pointer-events-none absolute -top-12 rounded-md bg-navy/85 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
        {name}
      </span>

      <div
        className="relative flex size-11.5 origin-bottom items-center justify-center rounded-[11px] shadow-[0_2px_4px_rgba(0,0,0,0.35)] transition-[scale,translate] duration-200 ease-out motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:scale-125 motion-safe:[li:has(+li:hover)_&]:scale-110 motion-safe:[li:hover+li_&]:scale-110"
        style={{ background }}
      >
        <span className="absolute inset-0 rounded-[11px] bg-linear-to-b from-white/20 via-transparent to-transparent" />
        <svg viewBox="0 0 24 24" className="relative size-6" fill={color} aria-hidden="true">
          <path d={path} />
        </svg>
      </div>

      <span
        className={`mt-1.5 size-1 rounded-full bg-white/90 ${running ? '' : 'invisible'}`}
        aria-hidden="true"
      />
    </li>
  )
}

/** Dock no rodapé da página com a stack, separada por grupos (some em telas pequenas). */
export function Dock() {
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
              <DockItem key={app.name} {...app} />
            ))}
          </Fragment>
        ))}
      </ul>
    </div>
  )
}
