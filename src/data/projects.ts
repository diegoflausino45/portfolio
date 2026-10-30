import { AppWindow, Coins, Dog, FileText, Link, Monitor } from 'lucide-react'
import type { ProjectGroup } from '@/types'

/** Texto do card final que leva ao GitHub */
export const moreProjectsNote =
  'No meu GitHub também estão projetos de estudo e desafios de código.'

/*
 * Projetos privados: detalhe em `features` o que você construiu e em `tech` a stack
 * real (ex: ['Next.js', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'JWT']).
 * Quem avalia não consegue abrir o código, então a descrição é a única prova.
 */
export const projectGroups: ProjectGroup[] = [
  {
    title: 'Projetos Públicos',
    projects: [
      {
        name: 'CRUD Simples com React',
        description:
          'Aplicação para listar, cadastrar, editar e excluir itens de forma simples e intuitiva.',
        tech: ['React', 'UUID', 'CSS'],
        repoUrl: 'https://github.com/diegoflausino45/CRUD-Simples-com-React',
        liveUrl: 'https://crud-simples-com-react.vercel.app',
        icon: FileText,
      },
      {
        name: 'Este portfólio',
        description:
          'Site pessoal com interface de janela de aplicativo, navegação por abas e conteúdo separado da apresentação.',
        tech: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'Framer Motion', 'Vite'],
        features: [
          'Rotas com HashRouter para hospedagem estática',
          'Conteúdo tipado em arquivos de dados',
          'Acessibilidade: foco visível e redução de movimento',
        ],
        icon: AppWindow,
      },
    ],
  },
  {
    title: 'Sistemas Internos',
    hint: '(repositórios privados)',
    projects: [
      {
        name: 'Sistema de Gestão SBTI',
        description: 'Sistema interno de gestão para controle de processos e informações de TI.',
        tech: ['TypeScript'],
        isPrivate: true,
        featured: true,
        icon: Monitor,
      },
      {
        name: 'PetShop',
        description: 'Gestão para pet shops, com cadastro de clientes, pets e agendamentos.',
        tech: ['TypeScript'],
        isPrivate: true,
        icon: Dog,
      },
      {
        name: 'DevLink',
        description: 'Página de links personalizável para desenvolvedores, estilo Linktree.',
        tech: ['TypeScript'],
        isPrivate: true,
        icon: Link,
      },
      {
        name: 'CriptoApp',
        description: 'Acompanhamento de cotações de criptomoedas em tempo real.',
        tech: ['TypeScript'],
        isPrivate: true,
        icon: Coins,
      },
    ],
  },
]

/** Projeto marcado com `featured`, exibido na página inicial */
export const featuredProject = projectGroups
  .flatMap((group) => group.projects)
  .find((project) => project.featured)
