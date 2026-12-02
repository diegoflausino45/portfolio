import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  // Base relativa: o build funciona tanto na raiz do domínio quanto em subpasta
  // (ex: usuario.github.io/portfolio/), já que o HashRouter não depende do caminho.
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    // Por padrão o Vite embute arquivos < 4 KB em base64 no JS/CSS. Para fotos e capas
    // pequenas isso só engorda o pacote principal (e elas já têm srcset), então só o
    // SVG do papel de parede continua embutido.
    assetsInlineLimit: (filePath) => filePath.endsWith('.svg'),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
