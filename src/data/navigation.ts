import {
  Briefcase,
  FolderKanban,
  GraduationCap,
  Home,
  Mail,
  User,
  Wrench,
} from 'lucide-react'
import type { NavItem } from '@/types'

export const navItems: NavItem[] = [
  { path: '/', label: 'Início', breadcrumb: 'início', icon: Home },
  { path: '/sobre', label: 'Sobre', breadcrumb: 'sobre', icon: User },
  { path: '/formacao', label: 'Formação', breadcrumb: 'formação', icon: GraduationCap },
  { path: '/experiencia', label: 'Experiência', breadcrumb: 'experiência', icon: Briefcase },
  { path: '/projetos', label: 'Projetos', breadcrumb: 'projetos', icon: FolderKanban },
  { path: '/stack', label: 'Stack', breadcrumb: 'stack', icon: Wrench },
  { path: '/contato', label: 'Contato', breadcrumb: 'contato', icon: Mail },
]

/** Itens decorativos da barra de menu (estilo macOS) no topo da página */
export const menuBarItems = ['Arquivo', 'Editar', 'Visualizar', 'Ir', 'Janela', 'Ajuda']

/** Atalhos internos exibidos no fim da página inicial */
export const homeShortcuts = [
  { to: '/projetos', label: 'Ver projetos' },
  { to: '/experiencia', label: 'Ver experiência' },
  { to: '/contato', label: 'Falar comigo' },
]
