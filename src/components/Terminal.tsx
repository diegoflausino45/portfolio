import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Minus, Plus, X } from 'lucide-react'
import { complete, runCommand } from './terminalCommands'

interface TerminalProps {
  open: boolean
  onClose: () => void
  /** Comando para executar ao abrir (ex: "help", vindo do menu Ajuda) */
  command?: string
  onCommandRun?: () => void
}

/** Uma linha digitada (com o prompt) e/ou o que ela imprimiu */
interface Entry {
  id: number
  command?: string
  output?: ReactNode
}

/** Comandos executados ao abrir, para a janela já começar igual ao README do GitHub */
const BOOT_COMMANDS = ['git log --oneline --graph', 'cat agora.txt']

const loginFormat = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', hour: '2-digit', minute: '2-digit' })

function Prompt() {
  return (
    <span className="select-none">
      <span className="font-bold text-[#7ee787]">diego@macbook</span>{' '}
      <span className="text-[#79c0ff]">~</span> %{' '}
    </span>
  )
}

/**
 * Terminal estilo macOS que abre pelo ícone do PowerShell no Dock.
 * É um <dialog> modal (Esc fecha) com prompt de verdade: histórico (↑/↓),
 * autocompletar (Tab), Ctrl+L para limpar e Ctrl+C para cancelar a linha.
 */
export function Terminal({ open, onClose, command, onCommandRun }: TerminalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const nextId = useRef(0)
  const history = useRef<string[]>([])
  const historyIndex = useRef(0)
  const navigate = useNavigate()

  const [input, setInput] = useState('')
  const [entries, setEntries] = useState<Entry[]>(() => [
    { id: nextId.current++, output: <span className="text-[#8b949e]">Last login: {loginFormat.format(new Date())} on ttys000</span> },
    ...BOOT_COMMANDS.map((command) => ({ id: nextId.current++, command, output: runCommand(command).output })),
  ])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      // Em telas de toque, focar abriria o teclado virtual por cima do conteúdo;
      // lá o prompt é focado quando a pessoa toca na tela do terminal.
      if (!window.matchMedia('(pointer: coarse)').matches) inputRef.current?.focus()
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Comando pedido de fora (menu Ajuda): roda uma vez assim que a janela abre.
  // `onCommandRun` limpa o pedido no App, então o efeito não repete.
  useEffect(() => {
    if (open && command) {
      submit(command)
      onCommandRun?.()
    }
  }, [open, command])

  // Mantém a última linha à vista, como num terminal
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight })
  }, [entries, open])

  const print = (entry: Omit<Entry, 'id'>) => setEntries((prev) => [...prev, { id: nextId.current++, ...entry }])

  function submit(raw: string) {
    const result = runCommand(raw)
    if (raw.trim()) history.current.push(raw)
    historyIndex.current = history.current.length
    setInput('')

    if (result.clear) {
      setEntries([])
      return
    }
    print({ command: raw, output: result.output })
    if (result.navigateTo) {
      navigate(result.navigateTo)
      onClose()
    }
    if (result.exit) onClose()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const key = event.key.toLowerCase()

    if (key === 'enter') {
      submit(input)
    } else if (key === 'arrowup' || key === 'arrowdown') {
      event.preventDefault()
      const step = key === 'arrowup' ? -1 : 1
      const index = Math.min(Math.max(historyIndex.current + step, 0), history.current.length)
      historyIndex.current = index
      setInput(history.current[index] ?? '')
    } else if (key === 'tab') {
      event.preventDefault()
      const { value, options } = complete(input)
      setInput(value)
      if (options) print({ command: input, output: options.join('   ') })
    } else if (event.ctrlKey && key === 'l') {
      event.preventDefault()
      setEntries([])
    } else if (event.ctrlKey && key === 'c' && !window.getSelection()?.toString()) {
      event.preventDefault()
      print({ command: `${input}^C` })
      setInput('')
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Terminal"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="m-auto h-[min(560px,calc(100dvh-64px))] w-[min(900px,calc(100vw-32px))] flex-col overflow-hidden rounded-xl border border-black/60 bg-[#1e1e1e] p-0 shadow-[0_22px_70px_rgba(0,0,0,0.55)] backdrop:bg-navy/40 backdrop:backdrop-blur-[2px] open:flex motion-safe:animate-window-open"
    >
      {/* Barra de título escura do Terminal */}
      <div className="relative flex h-8 flex-none items-center border-b border-black/60 bg-[#2d2d2d] px-3.5">
        <div className="group flex gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar terminal"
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
        <p className="pointer-events-none absolute inset-x-0 text-center text-[12.5px] font-semibold text-[#a1a1a6]">
          diego — zsh — 100×24
        </p>
      </div>

      {/* Clicar em qualquer lugar da tela foca o prompt (sem atrapalhar seleção de texto) */}
      <div
        ref={bodyRef}
        onClick={() => !window.getSelection()?.toString() && inputRef.current?.focus()}
        className="flex-1 overflow-y-auto px-5 py-3 font-mono text-[13px] leading-[1.65] text-[#e6edf3] [scrollbar-color:#4b4b4b_transparent]"
      >
        <div role="log" aria-live="polite">
          {entries.map((entry) => (
            <div key={entry.id}>
              {entry.command !== undefined && (
                <div className="break-all">
                  <Prompt />
                  {entry.command}
                </div>
              )}
              {entry.output && <div className="mb-1 break-words whitespace-pre-wrap">{entry.output}</div>}
            </div>
          ))}
        </div>

        <div className="flex">
          <Prompt />
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Comando do terminal (digite help)"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            // 16px no celular: abaixo disso o Safari do iPhone dá zoom ao focar o campo
            className="min-w-0 flex-1 bg-transparent text-base text-[#e6edf3] caret-[#7ee787] outline-none md:text-[13px]"
          />
        </div>
      </div>
    </dialog>
  )
}
