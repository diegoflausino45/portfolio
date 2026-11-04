import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * Wrapper animado usado por todas as seções.
 * Respeita a preferência de "reduzir movimento" do sistema operacional.
 * A saída é bem curta: com `AnimatePresence mode="wait"` a próxima seção só
 * aparece depois que a anterior termina de sair.
 */
export function Panel({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: 'easeOut' } }}
      exit={reduceMotion ? undefined : { opacity: 0, transition: { duration: 0.08 } }}
    >
      {children}
    </motion.section>
  )
}
