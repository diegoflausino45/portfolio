import { useEffect, useRef, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import { Dock } from '@/components/Dock'
import { MenuBar } from '@/components/MenuBar'
import { TitleBar } from '@/components/TitleBar'
import { NavBar } from '@/components/NavBar'
import { Terminal } from '@/components/Terminal'
import { navItems } from '@/data/navigation'

import { Inicio } from '@/sections/Inicio'
import { Sobre } from '@/sections/Sobre'
import { Formacao } from '@/sections/Formacao'
import { Experiencia } from '@/sections/Experiencia'
import { Projetos } from '@/sections/Projetos'
import { Stack } from '@/sections/Stack'
import { Contato } from '@/sections/Contato'

export default function App() {
  const location = useLocation()
  const contentRef = useRef<HTMLElement>(null)
  const [terminalOpen, setTerminalOpen] = useState(false)

  // Cada troca de seção volta o scroll interno para o topo.
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 })
  }, [location.pathname])

  const breadcrumb =
    navItems.find((item) => item.path === location.pathname)?.breadcrumb ?? 'início'

  return (
    <div className="flex h-full flex-col">
      <MenuBar />

      {/* "Área de trabalho": centraliza a janela no espaço abaixo da barra de menu */}
      <div className="flex min-h-0 flex-1 items-center justify-center px-[3vw] py-[3vh]">
        <div className="flex h-[min(780px,100%)] w-[min(1220px,100%)] flex-col overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-window)]">
          <TitleBar breadcrumb={breadcrumb} />
          <NavBar />

          <main
            ref={contentRef}
            className="scrollbar-slim min-h-0 flex-1 overflow-y-auto px-6 py-10 md:px-13"
          >
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Inicio />} />
                <Route path="/sobre" element={<Sobre />} />
                <Route path="/formacao" element={<Formacao />} />
                <Route path="/experiencia" element={<Experiencia />} />
                <Route path="/projetos" element={<Projetos />} />
                <Route path="/stack" element={<Stack />} />
                <Route path="/contato" element={<Contato />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AnimatePresence>
          </main>
        </div>
      </div>

      <Dock onOpenTerminal={() => setTerminalOpen(true)} />
      <Terminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </div>
  )
}
