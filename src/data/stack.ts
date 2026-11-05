import { iconPaths } from '@/data/iconPaths'
import type { DockApp, StackGroup } from '@/types'

/** Dock no rodapé: cada grupo é separado por uma linha, como no macOS */
export const dockGroups: DockApp[][] = [
  [
    { name: 'React', path: iconPaths.react, background: '#20232a', color: '#61DAFB', running: true },
    { name: 'Next.js', path: iconPaths.nextjs, background: '#000000', color: '#ffffff' },
    { name: 'TypeScript', path: iconPaths.typescript, background: '#3178C6', color: '#ffffff', running: true },
    { name: 'JavaScript', path: iconPaths.javascript, background: '#F7DF1E', color: '#1f1f1f' },
    { name: 'Tailwind CSS', path: iconPaths.tailwindcss, background: '#ffffff', color: '#06B6D4' },
  ],
  [
    { name: 'Node.js', path: iconPaths.nodejs, background: '#303030', color: '#5FA04E', running: true },
    { name: 'Express', path: iconPaths.express, background: '#ffffff', color: '#111111' },
    { name: 'Prisma', path: iconPaths.prisma, background: '#2D3748', color: '#ffffff' },
    { name: 'PostgreSQL', path: iconPaths.postgresql, background: '#336791', color: '#ffffff', running: true },
    { name: 'MongoDB', path: iconPaths.mongodb, background: '#001E2B', color: '#00ED64' },
  ],
  [
    { name: 'Docker', path: iconPaths.docker, background: '#2496ED', color: '#ffffff' },
    { name: 'Git', path: iconPaths.git, background: '#F05032', color: '#ffffff' },
    { name: 'Figma', path: iconPaths.figma, background: '#1e1e1e', color: '#ffffff' },
  ],
  [
    { name: 'Windows Server', path: iconPaths.windows, background: '#0078D4', color: '#ffffff', running: true },
    { name: 'PowerShell', path: iconPaths.powershell, background: '#012456', color: '#ffffff', running: true, opens: 'terminal' },
  ],
]

export const stackGroups: StackGroup[] = [
  {
    title: 'Linguagens',
    items: ['JavaScript', 'TypeScript', 'PHP'],
  },
  {
    title: 'Front-end',
    items: [
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
      'CSS Modules',
      'React',
      'Next.js',
      'Context API',
      'Redux',
      'React Query',
      'React Router',
      'Mobile First',
    ],
  },
  {
    title: 'Back-end',
    items: ['Node.js', 'Express', 'Prisma ORM', 'APIs REST'],
  },
  {
    title: 'Banco de dados',
    items: ['PostgreSQL', 'SQL Server', 'MySQL', 'MongoDB', 'Supabase'],
  },
  {
    title: 'Ferramentas & Integrações',
    items: [
      'Git',
      'GitHub',
      'Figma',
      'Axios',
      'TanStack Query',
      'Docker',
      'Vercel',
      'JWT',
      'Fetch API',
    ],
  },
]
