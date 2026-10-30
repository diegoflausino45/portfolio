import {
  siDocker,
  siExpress,
  siFigma,
  siGit,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siTailwindcss,
  siTypescript,
} from 'simple-icons'
import type { DockApp, StackGroup } from '@/types'

/** Logos que não existem no Simple Icons, no mesmo viewBox 24x24 */
const WINDOWS_PATH = 'M1 1h10.5v10.5H1zM12.5 1H23v10.5H12.5zM1 12.5h10.5V23H1zM12.5 12.5H23V23H12.5z'
const POWERSHELL_PATH = 'M3.5 5.2l7.6 6.8-7.6 6.8-1.5-1.7 5.7-5.1-5.7-5.1zM11 17h11v2.2H11z'

/** Dock no rodapé: cada grupo é separado por uma linha, como no macOS */
export const dockGroups: DockApp[][] = [
  [
    { name: 'React', path: siReact.path, background: '#20232a', color: '#61DAFB', running: true },
    { name: 'Next.js', path: siNextdotjs.path, background: '#000000', color: '#ffffff' },
    { name: 'TypeScript', path: siTypescript.path, background: '#3178C6', color: '#ffffff', running: true },
    { name: 'JavaScript', path: siJavascript.path, background: '#F7DF1E', color: '#1f1f1f' },
    { name: 'Tailwind CSS', path: siTailwindcss.path, background: '#ffffff', color: '#06B6D4' },
  ],
  [
    { name: 'Node.js', path: siNodedotjs.path, background: '#303030', color: '#5FA04E', running: true },
    { name: 'Express', path: siExpress.path, background: '#ffffff', color: '#111111' },
    { name: 'Prisma', path: siPrisma.path, background: '#2D3748', color: '#ffffff' },
    { name: 'PostgreSQL', path: siPostgresql.path, background: '#336791', color: '#ffffff', running: true },
    { name: 'MongoDB', path: siMongodb.path, background: '#001E2B', color: '#00ED64' },
  ],
  [
    { name: 'Docker', path: siDocker.path, background: '#2496ED', color: '#ffffff' },
    { name: 'Git', path: siGit.path, background: '#F05032', color: '#ffffff' },
    { name: 'Figma', path: siFigma.path, background: '#1e1e1e', color: '#ffffff' },
  ],
  [
    { name: 'Windows Server', path: WINDOWS_PATH, background: '#0078D4', color: '#ffffff', running: true },
    { name: 'PowerShell', path: POWERSHELL_PATH, background: '#012456', color: '#ffffff', running: true, opens: 'terminal' },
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
    items: ['PostgreSQL', 'MongoDB', 'MySQL'],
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
