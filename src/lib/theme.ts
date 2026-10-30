import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

/** Chave no localStorage — a mesma lida pelo script inline do index.html */
const STORAGE_KEY = 'theme'

function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null // modo privado / armazenamento bloqueado
  }
}

/**
 * Tema claro/escuro: começa pela escolha salva (ou pela preferência do sistema)
 * e aplica a classe `.dark` no <html>. A escolha só é salva quando a pessoa troca.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(
    () => readStoredTheme() ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // sem armazenamento: o tema vale só até recarregar
      }
      return next
    })
  }, [])

  return { theme, toggleTheme }
}
