import { Coins, Dog, FileText, Link, Monitor } from 'lucide-react'
import type { ProjectGroup } from '@/types'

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
        icon: FileText,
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
