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
import { projectGroups } from './projects'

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
  contactNote: 'Respondo por e-mail, LinkedIn ou WhatsApp, normalmente em até 1 dia útil.',
  whatsappMessage: 'Olá, Diego! Vi seu portfólio e gostaria de conversar.',
  greeting: 'Olá, eu sou o Diego 👋',
  headline:
    'Desenvolvo sistemas web de ponta a ponta, do banco ao deploy, com React, Next.js, TypeScript, Node.js e PostgreSQL. Hoje eles rodam na empresa onde trabalho, num cliente real e no Menuzeiro, meu SaaS de cardápios online. Baseado em Cafelândia, SP.',
  bio: [
    'Sou Desenvolvedor Full Stack formado em Análise e Desenvolvimento de Sistemas pela FATEC Lins. Hoje sou Analista de TI Pleno na Ultra Displays, onde desenvolvo os sistemas internos da empresa, como o SGSST, que reúne o controle de EPI, a Análise Preliminar de Risco e a Segurança do Trabalho em uma só plataforma.',
    'Fora da empresa, criei o sistema de pedidos da Padaria Delícias Artesanais, um cliente real, e o transformei no Menuzeiro: uma plataforma de cardápios online com pedidos, Pix, assinatura e painel de gestão para negócios de comida.',
    'Trabalho com React, Next.js, TypeScript, Node.js, Express, Prisma, PostgreSQL, SQL Server e Supabase, e cuido do ciclo inteiro: modelagem do banco, API, interface, testes e deploy com Docker e Vercel.',
    'Antes do desenvolvimento, passei por infraestrutura e suporte de TI (redes, Windows Server e atendimento). Essa base me ajuda a entender como os sistemas rodam de verdade e a conversar com quem usa.',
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

/** Projetos marcados com `inProduction` em projects.ts */
const inProduction = projectGroups.flatMap((group) => group.projects).filter((project) => project.inProduction).length

export const stats: Stat[] = [
  { value: `${inProduction}`, label: 'sistemas em produção' },
  { value: `${yearsInIT}+`, label: yearsInIT === 1 ? 'ano em TI' : 'anos em TI' },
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
    description: 'APIs REST com Node.js, Express e Prisma, autenticação JWT e validação com Zod.',
    icon: Server,
  },
  {
    title: 'Banco de dados',
    description: 'Modelagem e integração com PostgreSQL, SQL Server e Supabase.',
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
  { text: 'Atualmente: Analista de TI Pleno na Ultra Displays, desenvolvendo os sistemas internos', icon: Rocket },
  { text: 'Formado em Análise e Desenvolvimento de Sistemas — FATEC Lins', icon: GraduationCap },
  { text: 'Criador do Menuzeiro, plataforma de cardápios online com pedidos e Pix', icon: Code },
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
