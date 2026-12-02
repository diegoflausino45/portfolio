import type { CareerCommit, TerminalHelpEntry } from '@/types'
import { education, experiences, monthIndex } from './experience'

/** Hash curto e estável (FNV-1a) só para decorar os "commits" da carreira. */
function shortHash(text: string): string {
  let hash = 2166136261
  for (const char of text) {
    hash ^= char.codePointAt(0)!
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(16).padStart(8, '0').slice(0, 7)
}

/**
 * Carreira como `git log`, gerada a partir de experience.ts: cargos entram pela data
 * de início ("feat"), formações pelo ano de conclusão ("docs"). Mais recente primeiro.
 */
export const careerCommits: CareerCommit[] = [
  ...experiences.map((job) => {
    const start = job.period.split('–')[0].trim()
    return { order: monthIndex(start), type: 'feat' as const, message: `${job.role} @ ${job.company}`, date: start }
  }),
  ...education.map((course) => {
    const end = course.period.split('–')[1].trim()
    return { order: Number(end) * 12 + 11, type: 'docs' as const, message: `${course.course} · ${course.institution}`, date: end }
  }),
]
  .sort((a, b) => b.order - a.order)
  .map(({ type, message, date }, index) => ({
    hash: shortHash(message),
    type,
    message,
    date,
    head: index === 0,
  }))

/** Saída de `cat agora.txt` */
export const terminalNow = [
  'desenvolvendo o SGSST, o sistema de Segurança do Trabalho da Ultra Displays',
  'evoluindo o Menuzeiro: novas lojas, assinaturas e adicionais no cardápio',
  'estudando arquitetura de APIs, testes e deploy',
]

/** Saída de `help` */
export const terminalHelp: TerminalHelpEntry[] = [
  { command: 'help', description: 'mostra esta lista' },
  { command: 'whoami', description: 'quem sou eu, em uma ficha' },
  { command: 'git log', description: 'minha carreira, commit a commit' },
  { command: 'cat agora.txt', description: 'no que estou trabalhando agora' },
  { command: 'ls', description: 'lista as seções e arquivos' },
  { command: 'cd <seção>', description: 'abre uma seção do site (ex: cd projetos)' },
  { command: 'stack', description: 'todas as tecnologias que uso' },
  { command: 'contato', description: 'e-mail, LinkedIn e GitHub' },
  { command: 'curriculo', description: 'baixa meu currículo em PDF' },
  { command: 'clear', description: 'limpa a tela (ou Ctrl+L)' },
  { command: 'exit', description: 'fecha o terminal (ou Esc)' },
]
