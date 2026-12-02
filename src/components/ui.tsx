import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

/* ------------------------------------------------------------------ */
/* Cabeçalho de seção                                                  */
/* ------------------------------------------------------------------ */
interface SectionHeaderProps {
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <header className="mb-6">
      <p className="mb-2 text-sm font-bold tracking-wide text-accent uppercase">{eyebrow}</p>
      <h2 className="text-3xl font-black text-ink">{title}</h2>
      {description && <p className="mt-3 max-w-2xl text-body">{description}</p>}
    </header>
  )
}

/* ------------------------------------------------------------------ */
/* Subtítulo dentro de uma seção                                       */
/* ------------------------------------------------------------------ */
/** Nível do título: h3 nas seções (abaixo do h2 do SectionHeader); h2 na página inicial, que só tem o h1 */
export function SubTitle({ children, as: Tag = 'h3' }: { children: ReactNode; as?: 'h2' | 'h3' }) {
  return <Tag className="mt-8 mb-4 text-base font-bold text-ink first:mt-0">{children}</Tag>
}

/* ------------------------------------------------------------------ */
/* Card de superfície reutilizável                                     */
/* ------------------------------------------------------------------ */
interface CardProps {
  children: ReactNode
  className?: string
  /** Aplica elevação/translação no hover */
  interactive?: boolean
}

export function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl bg-surface p-5 transition-all duration-150',
        interactive && 'hover:shadow-[var(--shadow-card)] motion-safe:hover:-translate-y-[3px]',
        className,
      )}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Chip / tag                                                          */
/* ------------------------------------------------------------------ */
interface ChipProps {
  children: ReactNode
  variant?: 'default' | 'brand'
}

export function Chip({ children, variant = 'default' }: ChipProps) {
  return (
    <span
      className={cn(
        'rounded-full',
        variant === 'brand'
          ? 'bg-brand-soft px-2.5 py-1 text-xs font-semibold text-accent'
          : 'bg-surface px-4 py-2 text-sm font-medium text-ink-soft',
      )}
    >
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Botão / link de ação                                                */
/* ------------------------------------------------------------------ */
interface ActionLinkProps {
  href: string
  children: ReactNode
  icon?: LucideIcon
  variant?: 'primary' | 'secondary'
  download?: boolean
  external?: boolean
}

export function ActionLink({
  href,
  children,
  icon: Icon,
  variant = 'primary',
  download = false,
  external = false,
}: ActionLinkProps) {
  return (
    <a
      href={href}
      download={download || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all duration-150 motion-safe:hover:-translate-y-0.5',
        variant === 'primary'
          ? 'bg-brand text-white hover:shadow-[var(--shadow-cta)] hover:brightness-105'
          : 'bg-brand-soft text-accent hover:bg-brand-soft-hover',
      )}
    >
      {Icon && <Icon className="size-4" />}
      {children}
    </a>
  )
}
