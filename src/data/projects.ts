import { AppWindow, Beef, Croissant, HardHat, Headset, Leaf, Store, Wallet } from 'lucide-react'
import type { Project, ProjectGroup } from '@/types'
import { sgsstCaseStudy } from '@/data/caseStudies'

import brasaBurgerCover from '@/assets/projetos/brasa-burger.webp'
import financeiraCover from '@/assets/projetos/financeira.webp'
import menuzeiroCover from '@/assets/projetos/menuzeiro.webp'
import padariaCover from '@/assets/projetos/padaria.webp'
import portfolioCover from '@/assets/projetos/portfolio.webp'
import sgsstCover from '@/assets/projetos/sgsst.webp'

/** Descrição no topo da página de projetos */
export const projectsIntro =
  'Sistemas em produção (para clientes, para a empresa onde trabalho e como produto próprio) e projetos pessoais.'

/** Texto do card final que leva ao GitHub */
export const moreProjectsNote =
  'Veja o código do HelpDesk e acompanhe o que estou construindo no meu GitHub.'

/*
 * Projetos privados: detalhe em `features` o que você construiu e em `tech` a stack
 * real. Quem avalia não consegue abrir o código, então a descrição é a única prova.
 * Ao deixar um repositório público, adicione `repoUrl` e tire `isPrivate`.
 *
 * Capas: salve o print em `src/assets/projetos/` (WebP, ~800px de largura), importe-o
 * aqui e passe em `cover.image`. Sem print, a capa mostra o ícone sobre o degradê.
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
        icon: Croissant,
        cover: { image: padariaCover, colors: ['#fcd34d', '#b45309'] },
      },
      {
        name: 'Menuzeiro',
        description:
          'Meu produto: o sistema da padaria virou uma plataforma de cardápios online para negócios de comida, com uma loja por subdomínio.',
        tech: ['Next.js 15', 'React 19', 'TypeScript', 'Supabase', 'Tailwind CSS 4'],
        features: [
          'Várias lojas no mesmo sistema, cada uma no próprio endereço',
          'Planos e contratação com prévia do cardápio ao vivo',
          'Painel de gestão com loja de demonstração e tutorial guiado',
        ],
        liveUrl: 'https://menuzeiro.vercel.app',
        isPrivate: true,
        icon: Store,
        cover: { image: menuzeiroCover, colors: ['#fb923c', '#c2410c'] },
      },
      {
        name: 'Brasa Burger — demonstração',
        description:
          'Cardápio de uma hamburgueria fictícia feito no Menuzeiro, aberto para testar: dá para fazer um pedido completo, do produto ao Pix.',
        tech: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS 4'],
        features: [
          'Busca, categorias, produto com observação e sacola',
          'Entrega ou retirada, dados do cliente e tela de pedido enviado com QR code Pix',
          'Tudo roda no navegador: nenhum pedido é salvo ou enviado',
          'No computador, o cardápio aparece num celular com QR code para abrir no seu',
        ],
        liveUrl: 'https://menuzeiro.vercel.app/demo/brasa-burger',
        isPrivate: true,
        icon: Beef,
        cover: { image: brasaBurgerCover, colors: ['#fbbf24', '#b91c1c'] },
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
        icon: Wallet,
        cover: { image: financeiraCover, colors: ['#34d399', '#0f766e'] },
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
