import {
  Briefcase,
  FolderKanban,
  GraduationCap,
  Home,
  Mail,
  User,
  Wrench,
} from 'lucide-react'
import type { MenuBarMenu, NavItem } from '@/types'

/** Abas na ordem de interesse de quem avalia: projetos e experiência logo depois do início */
export const navItems: NavItem[] = [
  { path: '/', label: 'Início', breadcrumb: 'início', icon: Home },
  { path: '/projetos', label: 'Projetos', breadcrumb: 'projetos', icon: FolderKanban },
  { path: '/experiencia', label: 'Experiência', breadcrumb: 'experiência', icon: Briefcase },
  { path: '/sobre', label: 'Sobre', breadcrumb: 'sobre', icon: User },
  { path: '/stack', label: 'Stack', breadcrumb: 'stack', icon: Wrench },
  { path: '/formacao', label: 'Formação', breadcrumb: 'formação', icon: GraduationCap },
  { path: '/contato', label: 'Contato', breadcrumb: 'contato', icon: Mail },
]

/**
 * Menu do "app" (o nome em negrito na barra, como no macOS). É o único que aparece
 * no celular, então reúne os atalhos principais. "Modo escuro" mostra um ✓ quando ativo.
 */
export const appMenu: MenuBarMenu = {
  label: 'Diego',
  items: [
    { label: 'Sobre o Diego', action: 'about' },
    null,
    { label: 'Abrir terminal', action: 'terminal' },
    { label: 'Baixar currículo (PDF)', action: 'resume' },
    null,
    { label: 'Modo escuro', action: 'toggle-theme' },
  ],
}

/** Demais menus da barra (só a partir de telas médias) */
export const menuBarMenus: MenuBarMenu[] = [
  {
    label: 'Arquivo',
    items: [
      { label: 'Baixar currículo (PDF)', action: 'resume' },
      { label: 'Enviar e-mail…', action: 'email' },
      null,
      { label: 'Novo terminal', action: 'terminal' },
    ],
  },
  {
    label: 'Editar',
    items: [
      { label: 'Copiar e-mail', action: 'copy-email' },
      { label: 'Copiar link do LinkedIn', action: 'copy-linkedin' },
    ],
  },
  { label: 'Visualizar', items: [{ label: 'Modo escuro', action: 'toggle-theme' }] },
  { label: 'Ir', items: navItems.map(({ label, path }) => ({ label, action: `go:${path}` as const })) },
  {
    label: 'Janela',
    items: [
      { label: 'Terminal', action: 'terminal' },
      { label: 'Sobre o Diego', action: 'about' },
    ],
  },
  { label: 'Ajuda', items: [{ label: 'Comandos do terminal', action: 'terminal-help' }] },
]

/** Atalhos internos exibidos no fim da página inicial */
export const homeShortcuts = [
  { to: '/projetos', label: 'Ver projetos' },
  { to: '/experiencia', label: 'Ver experiência' },
  { to: '/contato', label: 'Falar comigo' },
]
