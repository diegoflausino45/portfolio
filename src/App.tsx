import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ComponentType } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'

import { AboutDialog } from '@/components/AboutDialog'
import { Dock } from '@/components/Dock'
import { MenuBar } from '@/components/MenuBar'
import { TitleBar } from '@/components/TitleBar'
import { NavBar } from '@/components/NavBar'
import { navItems } from '@/data/navigation'
import { profile } from '@/data/profile'
import { copyText } from '@/lib/clipboard'
import { useTheme } from '@/lib/theme'
import type { MenuAction } from '@/types'

import { Inicio } from '@/sections/Inicio'

/** Componente baixado sob demanda, a partir do export nomeado `name` do módulo */
function lazyNamed<K extends string, P extends object>(load: () => Promise<Record<K, ComponentType<P>>>, name: K) {
  return lazy(() => load().then((module) => ({ default: module[name] })))
}

// Só a página inicial vai no pacote principal. As outras seções ficam em arquivos
// separados e são baixadas em segundo plano assim que o navegador fica ocioso
// (veja o efeito abaixo), para a troca de aba continuar instantânea.
const loadSobre = () => import('@/sections/Sobre')
const loadFormacao = () => import('@/sections/Formacao')
const loadExperiencia = () => import('@/sections/Experiencia')
const loadProjetos = () => import('@/sections/Projetos')
const loadEstudoDeCaso = () => import('@/sections/EstudoDeCaso')
const loadStack = () => import('@/sections/Stack')
const loadContato = () => import('@/sections/Contato')
const sectionLoaders = [loadProjetos, loadExperiencia, loadSobre, loadStack, loadFormacao, loadContato, loadEstudoDeCaso]

const Sobre = lazyNamed(loadSobre, 'Sobre')
const Formacao = lazyNamed(loadFormacao, 'Formacao')
const Experiencia = lazyNamed(loadExperiencia, 'Experiencia')
const Projetos = lazyNamed(loadProjetos, 'Projetos')
const EstudoDeCaso = lazyNamed(loadEstudoDeCaso, 'EstudoDeCaso')
const Stack = lazyNamed(loadStack, 'Stack')
const Contato = lazyNamed(loadContato, 'Contato')

// O terminal só é baixado na primeira vez que alguém o abre
const Terminal = lazyNamed(() => import('@/components/Terminal'), 'Terminal')

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const contentRef = useRef<HTMLElement>(null)
  const { theme, toggleTheme } = useTheme()

  const [aboutOpen, setAboutOpen] = useState(false)
  const [terminal, setTerminal] = useState({ loaded: false, open: false, command: undefined as string | undefined })
  const [notice, setNotice] = useState<string | null>(null)

  // Baixa as outras seções em segundo plano depois que a página inicial já apareceu
  useEffect(() => {
    const prefetch = () => sectionLoaders.forEach((load) => void load())
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(prefetch, { timeout: 3000 })
      return () => cancelIdleCallback(id)
    }
    const id = setTimeout(prefetch, 1500)
    return () => clearTimeout(id)
  }, [])

  // Cada troca de seção volta o scroll interno para o topo — antes de pintar,
  // para a seção nova não aparecer por um quadro na posição de scroll da anterior.
  useLayoutEffect(() => {
    contentRef.current?.scrollTo({ top: 0 })
  }, [location.pathname])

  // Aviso (ex: "E-mail copiado") some sozinho
  useEffect(() => {
    if (!notice) return
    const id = setTimeout(() => setNotice(null), 2500)
    return () => clearTimeout(id)
  }, [notice])

  // Em subpáginas (ex: /projetos/sgsst) o resto do caminho entra no breadcrumb: "projetos / sgsst"
  const section = navItems.find(
    ({ path }) => location.pathname === path || location.pathname.startsWith(`${path}/`),
  )
  const subpage = section ? location.pathname.slice(section.path.length + 1) : ''
  const breadcrumb = section ? [section.breadcrumb, subpage].filter(Boolean).join(' / ') : 'início'

  const openTerminal = (command?: string) => setTerminal({ loaded: true, open: true, command })

  function copy(text: string, what: string) {
    copyText(text)
      .then(() => setNotice(`${what} copiado`))
      .catch(() => setNotice('Não foi possível copiar'))
  }

  /** Ações dos menus da barra superior */
  function handleMenuAction(action: MenuAction) {
    if (action.startsWith('go:')) {
      navigate(action.slice(3))
      return
    }
    switch (action) {
      case 'about':
        setAboutOpen(true)
        break
      case 'terminal':
        openTerminal()
        break
      case 'terminal-help':
        openTerminal('help')
        break
      case 'resume': {
        const link = document.createElement('a')
        link.href = profile.resumeUrl
        link.download = ''
        link.click()
        break
      }
      case 'email':
        window.location.href = `mailto:${profile.email}`
        break
      case 'copy-email':
        copy(profile.email, 'E-mail')
        break
      case 'copy-linkedin':
        copy(profile.linkedin, 'Link do LinkedIn')
        break
      case 'toggle-theme':
        toggleTheme()
        break
    }
  }

  return (
    <div className="flex h-full flex-col">
      <MenuBar theme={theme} onToggleTheme={toggleTheme} onAction={handleMenuAction} />

      {/* "Área de trabalho": centraliza a janela no espaço abaixo da barra de menu */}
      <div className="flex min-h-0 flex-1 items-center justify-center p-2 sm:px-[3vw] sm:py-[3vh]">
        <div className="flex h-[min(780px,100%)] w-[min(1220px,100%)] flex-col overflow-hidden rounded-2xl bg-window shadow-[var(--shadow-window)]">
          <TitleBar breadcrumb={breadcrumb} />
          <NavBar onOpenAbout={() => setAboutOpen(true)} />

          <main
            ref={contentRef}
            className="scrollbar-slim min-h-0 flex-1 overflow-y-auto px-6 py-10 md:px-13"
          >
            {/* A key remonta a seção a cada troca, para a animação de entrada do Panel rodar */}
            <Suspense fallback={null}>
              <Routes key={location.pathname}>
                <Route path="/" element={<Inicio />} />
                <Route path="/sobre" element={<Sobre />} />
                <Route path="/formacao" element={<Formacao />} />
                <Route path="/experiencia" element={<Experiencia />} />
                <Route path="/projetos" element={<Projetos />} />
                <Route path="/projetos/:slug" element={<EstudoDeCaso />} />
                <Route path="/stack" element={<Stack />} />
                <Route path="/contato" element={<Contato />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </div>

      <Dock onOpenTerminal={() => openTerminal()} />

      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
      {terminal.loaded && (
        <Suspense fallback={null}>
          <Terminal
            open={terminal.open}
            command={terminal.command}
            onCommandRun={() => setTerminal((current) => ({ ...current, command: undefined }))}
            onClose={() => setTerminal((current) => ({ ...current, open: false }))}
          />
        </Suspense>
      )}

      {/* Visitas (Vercel Web Analytics, sem cookies). Com HashRouter a seção fica depois do "#",
          então cada troca é informada à mão; só envia dados no site publicado na Vercel. */}
      <Analytics route={location.pathname} path={location.pathname} />

      {/* Notificação estilo macOS no canto (anunciada por leitores de tela) */}
      <div role="status" aria-live="polite" className="pointer-events-none fixed top-9 right-3 z-50">
        {notice && (
          <p className="rounded-xl border border-black/10 bg-white/95 px-4 py-2.5 text-sm font-medium text-[#1d1d1f] shadow-xl motion-safe:animate-window-open dark:border-white/10 dark:bg-[#2a2b30]/95 dark:text-[#f5f5f7]">
            {notice}
          </p>
        )}
      </div>
    </div>
  )
}
