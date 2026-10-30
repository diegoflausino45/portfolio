import {
  BookOpen,
  Code,
  Database,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  MessageSquare,
  Network,
  Palette,
  Puzzle,
  Rocket,
  Server,
  Users,
  FolderKanban,
  FileText,
} from 'lucide-react'
import type { AboutSpec, Highlight, Language, Service, SocialLink, Stat } from '@/types'
import { experiences, monthsOfExperience } from './experience'
import { stackGroups } from './stack'

export const profile = {
  name: 'Diego Flausino',
  fullName: 'Diego Vinicius Consentino Flausino',
  role: 'Desenvolvedor Full Stack',
  shortRole: 'Dev Full Stack',
  location: 'Cafelândia, SP',
  email: 'diegocflausino@gmail.com',
  phone: '(14) 99775-4810',
  linkedin: 'https://www.linkedin.com/in/diego-flausino/',
  github: 'https://github.com/diegoflausino45',
  githubUser: 'diegoflausino45',
  resumeUrl: `${import.meta.env.BASE_URL}curriculo-diego-flausino.pdf`,
  available: true,
  availabilityLabel: 'Disponível para novas oportunidades',
  workPreference: 'Remoto ou presencial com mudança de cidade',
  contactNote: 'Prefiro contato por e-mail ou LinkedIn — costumo responder em até 1 dia útil.',
  greeting: 'Olá, eu sou o Diego 👋',
  headline:
    'Formado em Análise e Desenvolvimento de Sistemas, desenvolvo aplicações web com React, Next.js, TypeScript, Node.js, Express, Prisma e PostgreSQL — de interfaces responsivas a APIs REST completas. Baseado em Cafelândia, SP.',
  bio: [
    'Sou Desenvolvedor Full Stack formado em Análise e Desenvolvimento de Sistemas, com experiência no desenvolvimento de aplicações web utilizando React, Next.js, TypeScript, Node.js, Express, Prisma e PostgreSQL.',
    'Atuo na construção de interfaces responsivas, APIs REST, autenticação com JWT, integração com bancos de dados e desenvolvimento de sistemas CRUD.',
    'Minha experiência profissional em infraestrutura e suporte de TI fortaleceu habilidades de resolução de problemas, análise de requisitos, documentação técnica e compreensão da arquitetura de sistemas — contribuindo para uma visão completa do ciclo de desenvolvimento de software.',
  ],
  hobbies: 'Gosto de jogar xadrez, futebol, videogame e assistir a filmes nas horas vagas.',
} as const

/** Ficha da janela "Sobre o Diego" (estilo "Sobre este Mac"), aberta ao clicar no perfil */
export const aboutSpecs: AboutSpec[] = [
  { label: 'Cargo', value: `${experiences[0].role} · ${experiences[0].company}` },
  { label: 'Stack', value: 'React · TypeScript · Node.js · PostgreSQL' },
  { label: 'Infra', value: 'Windows Server · AD · Redes · PowerShell' },
  { label: 'Formação', value: 'ADS · FATEC Lins' },
  { label: 'Local', value: `${profile.location} · remoto ou mudança` },
]

export const socials: SocialLink[] = [
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'GitHub', href: profile.github, icon: Github },
]

/** Anos completos de experiência, calculados a partir dos períodos em experience.ts */
const yearsInIT = Math.floor(monthsOfExperience() / 12)

/** Tecnologias da página Stack, arredondadas para baixo de 5 em 5 (ex: 31 → "30+") */
const techCount = new Set(stackGroups.flatMap((group) => group.items)).size
const techRounded = Math.max(5, Math.floor(techCount / 5) * 5)

export const stats: Stat[] = [
  { value: `${yearsInIT}+`, label: yearsInIT === 1 ? 'ano em TI' : 'anos em TI' },
  { value: `${techRounded}+`, label: 'tecnologias' },
  { value: 'ADS', label: 'formado pela FATEC' },
]

export const services: Service[] = [
  {
    title: 'Front-end',
    description:
      'Interfaces responsivas e mobile-first com React, Next.js, TypeScript e Tailwind CSS.',
    icon: Palette,
  },
  {
    title: 'Back-end',
    description: 'APIs REST com Node.js, Express e Prisma ORM, com autenticação JWT.',
    icon: Server,
  },
  {
    title: 'Banco de dados',
    description: 'Modelagem e integração com PostgreSQL, MongoDB e MySQL.',
    icon: Database,
  },
  {
    title: 'Infraestrutura & Suporte',
    description:
      'Base sólida em redes, Windows Server e troubleshooting, vinda da minha experiência em TI.',
    icon: Network,
  },
]

export const highlights: Highlight[] = [
  { text: 'Atualmente: Analista de TI Pleno na Ultra Displays (Cafelândia/SP)', icon: Rocket },
  { text: 'Formado em Análise e Desenvolvimento de Sistemas — FATEC Lins', icon: GraduationCap },
  { text: 'Construindo projetos full-stack com React, Next.js e Node.js', icon: Code },
  { text: 'Inglês intermediário — leio documentação técnica com tranquilidade', icon: Globe },
]

export const softSkills: Highlight[] = [
  { text: 'Resolução de Problemas', icon: Puzzle },
  { text: 'Trabalho em Equipe', icon: Users },
  { text: 'Comunicação com clientes', icon: MessageSquare },
  { text: 'Organização e prioridades', icon: FolderKanban },
  { text: 'Documentação técnica', icon: FileText },
  { text: 'Aprendizado contínuo', icon: BookOpen },
]

export const languages: Language[] = [
  { name: 'Português', level: 'Nativo', proficiency: 100 },
  { name: 'Inglês', level: 'Intermediário', proficiency: 60 },
]
