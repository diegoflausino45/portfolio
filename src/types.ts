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

export interface SocialLink {
  label: string
  href: string
  icon: LucideIcon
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
  /** Exibe o projeto no card de destaque da página inicial (use em apenas um) */
  featured?: boolean
  icon: LucideIcon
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
