import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * Wrapper animado usado por todas as seções: a nova seção entra no lugar da
 * anterior na hora e só desliza alguns pixels. Sem fade nem animação de saída,
 * porque a área de conteúdo ficava vazia entre uma seção e outra (a tela "piscava").
 * Respeita a preferência de "reduzir movimento" do sistema operacional.
 */
export function Panel({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      initial={reduceMotion ? false : { y: 8 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  )
}
