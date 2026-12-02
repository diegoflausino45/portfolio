import type { ReactNode } from 'react'

/**
 * Wrapper animado usado por todas as seções: a nova seção entra no lugar da
 * anterior na hora e só desliza alguns pixels (animação `panel-in` em index.css).
 * Sem fade nem animação de saída, porque a área de conteúdo ficava vazia entre uma
 * seção e outra (a tela "piscava"). A key das rotas em App.tsx remonta a seção a
 * cada troca, o que faz a animação rodar de novo; `motion-safe` respeita a
 * preferência de "reduzir movimento" do sistema operacional.
 */
export function Panel({ children }: { children: ReactNode }) {
  return <section className="motion-safe:animate-panel-in">{children}</section>
}
