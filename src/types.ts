import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  /** Segmento da rota, ex: "/projetos" */
  path: string
  /** Rótulo exibido no menu */
  label: string
  /** Rótulo usado no breadcrumb da barra de título */
  breadcrumb: string
  icon: LucideIcon
}

/** O que um item da barra de menu faz; "go:/rota" navega para a seção */
export type MenuAction =
  | 'about'
  | 'terminal'
  | 'terminal-help'
  | 'resume'
  | 'email'
  | 'copy-email'
  | 'copy-linkedin'
  | 'toggle-theme'
  | `go:${string}`

export interface MenuItem {
  label: string
  action: MenuAction
}

/** Menu da barra superior (estilo macOS); `null` em `items` é um separador */
export interface MenuBarMenu {
  label: string
  items: (MenuItem | null)[]
}

export interface SocialLink {
  label: string
  href: string
  icon: LucideIcon
}

/** Linha da ficha na janela "Sobre o Diego" */
export interface AboutSpec {
  label: string
  value: string
}

export interface Stat {
  value: string
  label: string
}

export interface Service {
  title: string
  description: string
  icon: LucideIcon
}

export interface Highlight {
  text: string
  icon: LucideIcon
}

export interface Experience {
  role: string
  company: string
  location: string
  period: string
  bullets: string[]
  skills?: string[]
}

export interface Education {
  course: string
  institution: string
  period: string
  /** Destaques do curso: TCC, disciplinas que usa hoje, projetos feitos no curso */
  details?: string[]
  /** Onde o que foi aprendido aparece hoje (ex: "SGSST, SBTi Manager e HelpDesk") */
  appliedIn?: string
}

/** Curso livre ou certificação, na página Formação */
export interface Course {
  name: string
  /** Plataforma ou instituição (ex: Alura, Udemy, Microsoft) */
  provider: string
  year: string
  /** Carga horária, em horas */
  hours?: number
  /** Link público para conferir o certificado */
  certificateUrl?: string
  appliedIn?: string
}

export interface Project {
  name: string
  description: string
  tech: string[]
  /** Ausente quando o repositório é privado */
  repoUrl?: string
  /** Demo publicada, quando houver */
  liveUrl?: string
  isPrivate?: boolean
  /** Principais funcionalidades / o que foi construído — exibidas em lista no card */
  features?: string[]
  /** Exibe o projeto em "Projetos em destaque" na página inicial (use em até três) */
  featured?: boolean
  /** Em uso de verdade (na empresa, num cliente ou como produto no ar): conta em "sistemas em produção" */
  inProduction?: boolean
  icon: LucideIcon
  cover: ProjectCover
  /** Página própria em `/projetos/<slug>`, com o card ganhando o link "Estudo de caso" */
  caseStudy?: CaseStudy
}

/** Estudo de caso de um projeto: problema, solução, arquitetura e decisões */
export interface CaseStudy {
  slug: string
  /** Resumo abaixo do título */
  summary: string
  /** Fatos rápidos no topo (papel, status, ano…) */
  facts: { label: string; value: string }[]
  problem: string
  /** Comparação lado a lado: como era e como ficou */
  before: string[]
  after: string[]
  architecture: {
    /** Camadas da aplicação, da tela ao banco */
    layers: { name: string; detail: string }[]
    /** Como tudo isso é empacotado e publicado */
    deploy: string
    /** Grandes áreas do sistema e o que cada uma faz */
    modules: { name: string; items: string[] }[]
    /** O que só existe com os módulos juntos */
    highlight: { title: string; text: string }
  }
  decisions: { title: string; description: string }[]
  results: string[]
  /** Aviso no fim da página (ex: por que o código é privado) */
  note: string
}

/** Capa do card de projeto: uma janela estilo macOS sobre um fundo em degradê */
export interface ProjectCover {
  /** Print da tela (de `src/assets/projetos/`, 800px). Sem print, a janela mostra o ícone do projeto */
  image?: string
  /** O mesmo print com 400px, baixado no celular no lugar do de 800px */
  imageSmall?: string
  /** Cores do degradê de fundo, do canto superior esquerdo ao inferior direito */
  colors: [string, string]
}

export interface ProjectGroup {
  title: string
  hint?: string
  projects: Project[]
}

export interface StackGroup {
  title: string
  items: string[]
}

/** Etapa da carreira exibida como commit no `git log` do terminal */
export interface CareerCommit {
  hash: string
  /** Prefixo estilo conventional commits: "feat" para cargos, "docs" para formação */
  type: 'feat' | 'docs'
  message: string
  date: string
  /** Etapa atual — recebe "(HEAD -> main, tag: atual)" */
  head?: boolean
}

/** Linha do `help` do terminal */
export interface TerminalHelpEntry {
  command: string
  description: string
}

/** Ícone de tecnologia no Dock (estilo macOS) no rodapé da página */
export interface DockApp {
  name: string
  /** `d` de um path SVG em viewBox 24x24 (Simple Icons ou desenho próprio) */
  path: string
  /** Fundo do "ícone de app" */
  background: string
  /** Cor do logo */
  color: string
  /** Mostra a bolinha de "app aberto": tecnologias do dia a dia */
  running?: boolean
  /** Ícone clicável: abre uma janela do site (hoje, só o terminal) */
  opens?: 'terminal'
}

export interface Language {
  name: string
  level: string
  /** 0 a 100 — usado na barra de proficiência */
  proficiency: number
}

export interface ContactItem {
  label: string
  value: string
  href?: string
  icon: LucideIcon
}
