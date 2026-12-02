import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
// Roboto servida pelo próprio site (antes vinha do Google Fonts e travava o primeiro desenho).
// Só o alfabeto latino, que cobre o português: os arquivos "todos os alfabetos" (400.css…)
// trazem cirílico, grego etc., e os menores acabam embutidos no CSS.
import '@fontsource/roboto/latin-400.css'
import '@fontsource/roboto/latin-500.css'
import '@fontsource/roboto/latin-700.css'
import '@fontsource/roboto/latin-900.css'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* HashRouter mantém deep-links (#/projetos) funcionando em hospedagem estática */}
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
