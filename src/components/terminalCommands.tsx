import type { ReactNode } from 'react'
import { contactItems } from '@/data/contact'
import { navItems } from '@/data/navigation'
import { aboutSpecs, profile } from '@/data/profile'
import { stackGroups } from '@/data/stack'
import { careerCommits, terminalHelp, terminalNow } from '@/data/terminal'

/** O que um comando devolve: texto para a tela e/ou um efeito na janela. */
export interface CommandResult {
  output?: ReactNode
  clear?: boolean
  exit?: boolean
  /** Rota para abrir no site (o terminal fecha em seguida) */
  navigateTo?: string
}

const COMMANDS = ['help', 'whoami', 'git', 'cat', 'ls', 'cd', 'open', 'stack', 'contato', 'curriculo', 'date', 'echo', 'clear', 'exit']
const ALIASES: Record<string, string> = {
  ajuda: 'help',
  carreira: 'git log',
  agora: 'cat agora.txt',
  limpar: 'clear',
  cls: 'clear',
  sair: 'exit',
}
const FILES = ['agora.txt', 'sobre.md', 'stack.txt', 'contato.txt', 'curriculo.pdf']

/** Seções do site como "pastas": "projetos", "experiencia"... ("inicio" é a home) */
const SECTIONS = navItems.map((item) => ({
  name: item.path === '/' ? 'inicio' : item.path.slice(1),
  path: item.path,
}))

/** Sem acento e minúsculo, para aceitar "experiência" ou "Experiencia". */
const normalize = (text: string) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

const link = 'text-[#79c0ff] underline underline-offset-2 hover:text-[#a5d6ff]'
const dim = 'text-[#8b949e]'
const error = 'text-[#ff7b72]'

/* ------------------------------------------------------------------ */
/* Saídas                                                              */
/* ------------------------------------------------------------------ */
function gitLog() {
  return careerCommits.map((commit) => (
    <div key={commit.hash} className="flex justify-between gap-6">
      <span>
        <span className="text-[#d29922]">* {commit.hash}</span>
        {commit.head && (
          <>
            <span className="text-[#d29922]"> (</span>
            <span className="font-bold text-[#39c5cf]">HEAD -&gt; </span>
            <span className="font-bold text-[#3fb950]">main</span>
            <span className="text-[#d29922]">, </span>
            <span className="font-bold text-[#e3b341]">tag: atual</span>
            <span className="text-[#d29922]">)</span>
          </>
        )}
        <span className="text-[#d2a8ff]"> {commit.type}:</span> {commit.message}
      </span>
      <span className={`flex-none ${dim}`}>{commit.date}</span>
    </div>
  ))
}

function now() {
  return terminalNow.map((item) => (
    <div key={item}>
      <span className="text-[#3fb950]">→</span> {item}
    </div>
  ))
}

function whoami() {
  return (
    <>
      <div className="font-bold">
        {profile.name} <span className={`font-normal ${dim}`}>— {profile.role}</span>
      </div>
      {aboutSpecs.map(({ label, value }) => (
        <div key={label}>
          <span className="inline-block w-24 text-[#d2a8ff]">{label}</span>
          {value}
        </div>
      ))}
    </>
  )
}

function help() {
  return (
    <>
      <div className={dim}>Comandos disponíveis:</div>
      {terminalHelp.map(({ command, description }) => (
        <div key={command}>
          <span className="inline-block w-36 text-[#7ee787]">{command}</span>
          <span className={dim}>{description}</span>
        </div>
      ))}
    </>
  )
}

function ls() {
  return (
    <div className="flex flex-wrap gap-x-6">
      {SECTIONS.filter((s) => s.name !== 'inicio').map((s) => (
        <span key={s.name} className="font-bold text-[#79c0ff]">
          {s.name}/
        </span>
      ))}
      {FILES.map((file) => (
        <span key={file}>{file}</span>
      ))}
    </div>
  )
}

function stack() {
  return stackGroups.map(({ title, items }) => (
    <div key={title}>
      <span className="text-[#d2a8ff]">{title}:</span> {items.join(' · ')}
    </div>
  ))
}

function contato() {
  return contactItems.map(({ label, value, href }) => (
    <div key={label}>
      <span className="inline-block w-28 text-[#d2a8ff]">{label}</span>
      {href ? (
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer noopener" className={link}>
          {value}
        </a>
      ) : (
        value
      )}
    </div>
  ))
}

function curriculo() {
  return (
    <div>
      <a href={profile.resumeUrl} download className={link}>
        curriculo-diego-flausino.pdf
      </a>{' '}
      <span className={dim}>← clique para baixar</span>
    </div>
  )
}

function cat(file: string | undefined): CommandResult {
  switch (normalize(file ?? '')) {
    case 'agora.txt':
      return { output: now() }
    case 'sobre.md':
      return { output: profile.bio.map((paragraph) => <p key={paragraph} className="mb-2 last:mb-0">{paragraph}</p>) }
    case 'stack.txt':
      return { output: stack() }
    case 'contato.txt':
      return { output: contato() }
    case 'curriculo.pdf':
      return { output: <><span className={dim}>arquivo binário — tente: </span>curriculo</> }
    case '':
      return { output: <span className={error}>cat: informe um arquivo (ex: cat agora.txt)</span> }
    default:
      return { output: <span className={error}>cat: {file}: arquivo não encontrado</span> }
  }
}

/** `cd` e `open`: navega para uma seção do site ou abre o currículo. */
function open(command: string, target: string | undefined): CommandResult {
  const name = normalize(target ?? '').replace(/\/$/, '')
  if (['', '~', '..', '/', 'inicio'].includes(name)) return { navigateTo: '/' }
  if (name === 'curriculo' || name === 'curriculo.pdf') return { output: curriculo() }

  const section = SECTIONS.find((s) => s.name === name)
  if (section) return { navigateTo: section.path }
  return { output: <span className={error}>{command}: pasta não encontrada: {target} <span className={dim}>(veja com ls)</span></span> }
}

function git(args: string[]): CommandResult {
  if (args[0] === 'log') return { output: gitLog() }
  if (args[0] === 'status') {
    return {
      output: (
        <>
          <div>On branch main</div>
          <div>Your branch is up to date with &apos;origin/carreira&apos;.</div>
          <div className="mt-2 text-[#3fb950]">nada para commitar — disponível para novas oportunidades ✓</div>
        </>
      ),
    }
  }
  return { output: <span className={error}>git: &apos;{args[0] ?? ''}&apos; não é um comando git. Tente: git log</span> }
}

/* ------------------------------------------------------------------ */
/* Execução                                                            */
/* ------------------------------------------------------------------ */
export function runCommand(raw: string): CommandResult {
  const trimmed = raw.trim()
  if (!trimmed) return {}

  const [first, ...rest] = trimmed.split(/\s+/)
  const alias = ALIASES[normalize(first)]
  const [command, ...args] = alias ? [...alias.split(' '), ...rest] : [normalize(first), ...rest]

  switch (command) {
    case 'help':
      return { output: help() }
    case 'whoami':
      return { output: whoami() }
    case 'git':
      return git(args)
    case 'cat':
      return cat(args[0])
    case 'ls':
      return { output: ls() }
    case 'cd':
    case 'open':
      return open(command, args[0])
    case 'stack':
      return { output: stack() }
    case 'contato':
      return { output: contato() }
    case 'curriculo':
      return { output: curriculo() }
    case 'date':
      return { output: new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full', timeStyle: 'short' }).format(new Date()) }
    case 'echo':
      return { output: args.join(' ') }
    case 'clear':
      return { clear: true }
    case 'exit':
      return { exit: true }
    case 'sudo':
      return {
        output: (
          <>
            <span className={error}>diego não está no arquivo sudoers. Este incidente será reportado.</span>{' '}
            <span className={dim}>Mas dá pra resolver por </span>
            <a href={`mailto:${profile.email}`} className={link}>e-mail</a> 😄
          </>
        ),
      }
    default:
      return {
        output: (
          <>
            <span className={error}>zsh: comando não encontrado: {first}</span>{' '}
            <span className={dim}>— digite help</span>
          </>
        ),
      }
  }
}

/**
 * Autocompletar do Tab: completa o comando ou o argumento (arquivo/seção).
 * Com várias opções, devolve a lista para mostrar na tela.
 */
export function complete(input: string): { value: string; options?: string[] } {
  const parts = input.split(' ')
  const isCommand = parts.length === 1
  const word = normalize(parts[parts.length - 1])
  const pool = isCommand
    ? [...COMMANDS, ...Object.keys(ALIASES)]
    : parts[0] === 'cat'
      ? FILES
      : parts[0] === 'git'
        ? ['log', 'status']
        : [...SECTIONS.map((s) => s.name), 'curriculo.pdf']

  const matches = pool.filter((option) => option.startsWith(word))
  if (matches.length === 1) {
    parts[parts.length - 1] = matches[0]
    return { value: parts.join(' ') + (isCommand ? ' ' : '') }
  }
  return { value: input, options: matches.length > 1 ? matches : undefined }
}
