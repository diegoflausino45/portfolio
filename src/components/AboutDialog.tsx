import { Fragment, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Minus, Plus, X } from 'lucide-react'
import { aboutSpecs, profile } from '@/data/profile'
import { Avatar } from './Avatar'

interface AboutDialogProps {
  open: boolean
  onClose: () => void
}

/**
 * Janela "Sobre o Diego", no estilo do "Sobre este Mac".
 * Usa o <dialog> nativo em modo modal: prende o foco, fecha com Esc e deixa o
 * resto da página inerte. Também fecha pela bolinha vermelha ou clicando fora.
 */
export function AboutDialog({ open, onClose }: AboutDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function openAboutPage() {
    navigate('/sobre')
    onClose()
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="about-title"
      onClose={onClose}
      // Clique no fundo escurecido: o alvo é o próprio <dialog>, não o conteúdo
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="m-auto max-h-[calc(100dvh-32px)] w-[min(620px,calc(100vw-32px))] overflow-y-auto rounded-xl border border-black/10 bg-[#f5f5f7] dark:border-white/10 dark:bg-[#2c2c2e] p-0 shadow-[0_22px_70px_rgba(0,0,0,0.5)] backdrop:bg-navy/40 backdrop:backdrop-blur-[2px] motion-safe:animate-window-open"
    >
      <div className="px-8 pt-4 pb-7">
        {/* Bolinhas da janela: os símbolos aparecem no hover, como no macOS */}
        <div className="group flex gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="flex size-3 items-center justify-center rounded-full border border-[#e0443e] bg-[#ff5f57]"
          >
            <X className="size-2 stroke-[3.5] text-black/55 opacity-0 group-hover:opacity-100" aria-hidden="true" />
          </button>
          <span className="flex size-3 items-center justify-center rounded-full border border-[#dea123] bg-[#febc2e]" aria-hidden="true">
            <Minus className="size-2 stroke-[3.5] text-black/55 opacity-0 group-hover:opacity-100" />
          </span>
          <span className="flex size-3 items-center justify-center rounded-full border border-[#1aab29] bg-[#28c840]" aria-hidden="true">
            <Plus className="size-2 stroke-[3.5] text-black/55 opacity-0 group-hover:opacity-100" />
          </span>
        </div>

        <div className="mt-4 flex flex-col items-center text-center">
          <Avatar className="size-31 ring-1 ring-black/10" sizes="124px" />

          <h2 id="about-title" className="mt-5 text-[27px] leading-tight font-bold text-[#1d1d1f] dark:text-[#f5f5f7]">
            {profile.name}
          </h2>
          <p className="mt-1 text-[13px] text-[#6e6e73] dark:text-[#98989d]">{profile.role}</p>

          <dl className="mt-6 grid grid-cols-2 gap-x-3 gap-y-2 text-[13px]">
            {aboutSpecs.map(({ label, value }) => (
              <Fragment key={label}>
                <dt className="text-right font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">{label}</dt>
                <dd className="text-left text-[#6e6e73] dark:text-[#98989d]">{value}</dd>
              </Fragment>
            ))}
          </dl>

          <button
            type="button"
            onClick={openAboutPage}
            className="mt-7 rounded-[7px] border border-black/15 bg-white dark:border-white/15 dark:bg-[#3a3a3c] px-4 py-1 text-[13px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7] shadow-sm transition-colors hover:bg-[#fafafa] active:bg-[#ececec] dark:hover:bg-[#48484a] dark:active:bg-[#545456]"
          >
            Mais informações…
          </button>
        </div>
      </div>
    </dialog>
  )
}
