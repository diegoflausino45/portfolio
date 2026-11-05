import { AppWindow, GraduationCap, HardHat, Headset, Leaf, Wallet } from 'lucide-react'
import type { Project, ProjectGroup } from '@/types'
import { sgsstCaseStudy } from '@/data/caseStudies'

import aulasCover from '@/assets/projetos/aulas.webp'
import financeiraCover from '@/assets/projetos/financeira.webp'
import portfolioCover from '@/assets/projetos/portfolio.webp'
import sgsstCover from '@/assets/projetos/sgsst.webp'

/** Descrição no topo da página de projetos */
export const projectsIntro =
  'Sistemas completos que desenvolvi, de ponta a ponta, e projetos pessoais publicados com demo online.'

/** Texto do card final que leva ao GitHub */
export const moreProjectsNote =
  'No meu GitHub também estão projetos de estudo e desafios de código.'

/*
 * Projetos privados: detalhe em `features` o que você construiu e em `tech` a stack
 * real. Quem avalia não consegue abrir o código, então a descrição é a única prova.
 * Ao deixar um repositório público, adicione `repoUrl` para o card ganhar o link.
 *
 * Capas: salve o print em `src/assets/projetos/` (WebP, ~800px de largura), importe-o
 * aqui e passe em `cover.image`. Sem print, a capa mostra o ícone sobre o degradê.
 */
export const projectGroups: ProjectGroup[] = [
  {
    title: 'Sistemas Full Stack',
    hint: '(repositórios privados)',
    projects: [
      {
        name: 'SGSST — Segurança e Saúde do Trabalho',
        description:
          'Sistema em uso na empresa que unificou o controle de EPI e a Análise Preliminar de Risco (APR) em um só login, banco e deploy.',
        tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'SQL Server', 'Docker'],
        features: [
          'EPI, APR, treinamentos, exames (NR-07) e ocorrências em um só sistema',
          'Documentos com selo de integridade (SHA-256) e trilha de auditoria',
          'Eventos do eSocial e PGR, PCMSO, LTCAT e PPP em PDF',
          'Permissões por perfil (PCM, SESMT, admin) e deploy com Docker',
        ],
        isPrivate: true,
        featured: true,
        icon: HardHat,
        cover: { image: sgsstCover, colors: ['#fbbf24', '#ea580c'] },
        caseStudy: sgsstCaseStudy,
      },
      {
        name: 'SBTi Manager — Inventário de Emissões',
        description:
          'Inventário de gases de efeito estufa da empresa, com o motor de cálculo reproduzindo a Ferramenta GHG Protocol oficial (FGV).',
        tech: ['React 19', 'TypeScript', 'Node.js', 'Express', 'SQL Server', 'Vitest', 'Docker'],
        features: [
          'Cálculo por gás nos escopos 1, 2 e 3, com fatores extraídos da planilha oficial',
          'Testes automatizados que conferem os resultados com a planilha oficial',
          'Importação de planilha, metas de redução, dashboard e relatórios',
        ],
        isPrivate: true,
        icon: Leaf,
        cover: { colors: ['#4ade80', '#15803d'] },
      },
      {
        name: 'HelpDesk',
        description: 'Sistema de chamados de TI, do registro ao atendimento, com prazos de SLA e relatórios.',
        tech: ['React', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'JWT', 'Docker'],
        features: [
          'Chamados com SLA, comentários, anexos e histórico de alterações',
          'Central de notificações e tarefas agendadas',
          'Relatórios com gráficos e exportação em PDF e Excel',
        ],
        isPrivate: true,
        icon: Headset,
        cover: { colors: ['#818cf8', '#4338ca'] },
      },
    ],
  },
  {
    title: 'Projetos Publicados',
    hint: '(com demo online)',
    projects: [
      {
        name: 'Gestão Financeira',
        description:
          'Controle de finanças pessoais: receitas, despesas, contas, cartões, orçamentos e empréstimos, com dashboard de evolução mensal.',
        tech: ['React 19', 'TypeScript', 'Supabase', 'Tailwind CSS 4', 'Recharts'],
        features: [
          'Fatura de cartão por ciclo, compras parceladas e empréstimos (Price e SAC)',
          'Orçamentos por categoria, lançamentos fixos e exportação CSV',
          'Dados isolados por conta com row-level security',
        ],
        liveUrl: 'https://gestao-financeira-two-kappa.vercel.app',
        icon: Wallet,
        cover: { image: financeiraCover, colors: ['#34d399', '#0f766e'] },
      },
      {
        name: 'Gestor de Aulas',
        description:
          'Sistema para quem dá aulas particulares organizar agenda, alunos, horas trabalhadas e ganhos do mês.',
        tech: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Recharts'],
        features: [
          'Agenda de aulas e cadastro de alunos',
          'Pagamentos recebidos e pendentes, com resumo mensal',
          'Cada conta enxerga só os próprios dados (RLS)',
        ],
        liveUrl: 'https://gestor-aulas.vercel.app',
        icon: GraduationCap,
        cover: { image: aulasCover, colors: ['#c084fc', '#db2777'] },
      },
      {
        name: 'Este portfólio',
        description:
          'Site pessoal com cara de macOS: barra de menu, Dock e um terminal funcional, com o conteúdo separado da apresentação.',
        tech: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'Framer Motion', 'Vite'],
        features: [
          'Terminal com comandos, histórico e autocompletar',
          'Modo escuro, navegação por teclado e redução de movimento',
          'Conteúdo tipado em arquivos de dados',
        ],
        icon: AppWindow,
        cover: { image: portfolioCover, colors: ['#38bdf8', '#2563eb'] },
      },
    ],
  },
]

const allProjects = projectGroups.flatMap((group) => group.projects)

/** Projeto marcado com `featured`, exibido na página inicial */
export const featuredProject = allProjects.find((project) => project.featured)

/** Projeto cujo estudo de caso tem este slug (página /projetos/<slug>) */
export function findProjectByCaseStudy(slug: string | undefined): Project | undefined {
  return allProjects.find((project) => project.caseStudy?.slug === slug)
}
