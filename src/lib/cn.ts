/**
 * Concatena classes condicionais sem dependência externa.
 * Uso: cn('base', isActive && 'ativa', undefined)
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
