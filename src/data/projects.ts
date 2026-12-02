import { AppWindow, Croissant, HardHat, Headset, Leaf, Store, Wallet } from 'lucide-react'
import type { Project, ProjectGroup } from '@/types'
import { sgsstCaseStudy } from '@/data/caseStudies'

import financeiraCover from '@/assets/projetos/financeira.webp'
import financeiraCoverSmall from '@/assets/projetos/financeira-400.webp'
import menuzeiroCover from '@/assets/projetos/menuzeiro.webp'
import menuzeiroCoverSmall from '@/assets/projetos/menuzeiro-400.webp'
import padariaCover from '@/assets/projetos/padaria.webp'
import padariaCoverSmall from '@/assets/projetos/padaria-400.webp'
import portfolioCover from '@/assets/projetos/portfolio.webp'
import portfolioCoverSmall from '@/assets/projetos/portfolio-400.webp'
import sgsstCover from '@/assets/projetos/sgsst.webp'
import sgsstCoverSmall from '@/assets/projetos/sgsst-400.webp'

/** Descrição no topo da página de projetos */
export const projectsIntro =
  'Sistemas em produção (para clientes, para a empresa onde trabalho e como produto próprio) e projetos pessoais.'

/** Texto do card final que leva ao GitHub */
export const moreProjectsNote =
  'Veja o código do HelpDesk e deste portfólio e acompanhe o que estou construindo no meu GitHub.'

/*
 * Projetos privados: detalhe em `features` o que você construiu e em `tech` a stack
 * real. Quem avalia não consegue abrir o código, então a descrição é a única prova.
 * Ao deixar um repositório público, adicione `repoUrl` e tire `isPrivate`.
 *
 * Capas: salve o print em `src/assets/projetos/` (WebP, 800px de largura, mais uma cópia de 400px
 * com o sufixo -400), importe os dois aqui e passe em `cover.image` e `cover.imageSmall`.
 * Sem print, a capa mostra o ícone sobre o degradê.
 */
export const projectGroups: ProjectGroup[] = [
  {
    title: 'Em Produção',
    hint: '(cliente real e produto próprio)',
    projects: [
      {
        name: 'Padaria Delícias Artesanais',
        description:
          'Cardápio digital de um cliente real: a cliente monta o pedido no celular, paga com Pix e o pedido aparece na hora no painel da padaria.',
        tech: ['Next.js 15', 'React 19', 'TypeScript', 'Supabase', 'Tailwind CSS 4', 'Vercel'],
        features: [
          'Sacola com entrega ou retirada, Pix com QR code e encomenda de bolos',
          'Pedidos em tempo real no painel, com produtos, bairros e horários',
          'Gestão: financeiro com conferência do Pix, histórico, clientes e desempenho do cardápio',
          'Cardápio guardado na borda da Vercel e atualizado na hora a cada mudança',
        ],
        liveUrl: 'https://padaria-delicias.vercel.app',
        isPrivate: true,
        featured: true,
        inProduction: true,
        icon: Croissant,
        cover: { image: padariaCover, imageSmall: padariaCoverSmall, colors: ['#57534e', '#1c1917'] },
      },
      {
        name: 'Menuzeiro',
        description:
          'Meu SaaS: o sistema da padaria virou uma plataforma de cardápios online para negócios de comida, com assinatura e uma loja por endereço.',
        tech: ['Next.js 15', 'React 19', 'TypeScript', 'Supabase', 'Mercado Pago', 'Tailwind CSS 4'],
        features: [
          'Várias lojas no mesmo sistema, cada uma no próprio endereço e com cardápio adaptado ao segmento',
          'Assinatura pelo Mercado Pago (cartão recorrente ou Pix), com plano mensal ou anual',
          'Central para criar lojas, trocar planos e controlar mensalidades sem mexer no banco',
          'Contratação com prévia do cardápio ao vivo e painel de gestão com tutorial guiado',
        ],
        liveUrl: 'https://menuzeiro.vercel.app',
        isPrivate: true,
        featured: true,
        inProduction: true,
        icon: Store,
        cover: { image: menuzeiroCover, imageSmall: menuzeiroCoverSmall, colors: ['#fb923c', '#c2410c'] },
      },
    ],
  },
  {
    title: 'Sistemas Full Stack',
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
        inProduction: true,
        icon: HardHat,
        cover: { image: sgsstCover, imageSmall: sgsstCoverSmall, colors: ['#60a5fa', '#1d4ed8'] },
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
        description:
          'Sistema de chamados de TI com SLA em horas úteis, notificações e relatórios. Código aberto no GitHub.',
        tech: ['React 19', 'Node.js', 'Express 5', 'TypeScript', 'Prisma', 'PostgreSQL', 'Docker'],
        features: [
          'SLA por prioridade em horas úteis, reavaliado a cada 15 minutos por uma tarefa agendada',
          'Comentários, anexos, histórico de status e notificações no sistema',
          'Dashboard com indicadores e exportação em PDF e Excel',
        ],
        repoUrl: 'https://github.com/diegoflausino45/HelpDesk',
        icon: Headset,
        cover: { colors: ['#818cf8', '#4338ca'] },
      },
    ],
  },
  {
    title: 'Projetos Pessoais',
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
        repoUrl: 'https://github.com/diegoflausino45/GestaoFinanceira',
        icon: Wallet,
        cover: { image: financeiraCover, imageSmall: financeiraCoverSmall, colors: ['#34d399', '#0f766e'] },
      },
      {
        name: 'Este portfólio',
        description:
          'Site pessoal com cara de macOS: barra de menu, Dock e um terminal funcional, com o conteúdo separado da apresentação.',
        tech: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'Vite', 'Vercel Analytics'],
        features: [
          'Terminal com comandos, histórico e autocompletar',
          'Modo escuro, navegação por teclado e redução de movimento',
          'Conteúdo tipado em arquivos de dados',
        ],
        repoUrl: 'https://github.com/diegoflausino45/portfolio',
        icon: AppWindow,
        cover: { image: portfolioCover, imageSmall: portfolioCoverSmall, colors: ['#38bdf8', '#2563eb'] },
      },
    ],
  },
]

const allProjects = projectGroups.flatMap((group) => group.projects)

/** Projetos marcados com `featured`, exibidos na página inicial */
export const featuredProjects = allProjects.filter((project) => project.featured)

/** Projeto cujo estudo de caso tem este slug (página /projetos/<slug>) */
export function findProjectByCaseStudy(slug: string | undefined): Project | undefined {
  return allProjects.find((project) => project.caseStudy?.slug === slug)
}
