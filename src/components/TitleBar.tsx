import { socials } from '@/data/profile'

interface TitleBarProps {
  /** Trecho dinâmico do "caminho" exibido no centro da barra */
  breadcrumb: string
}

const dots = [
  { color: 'bg-[#ff5f57]', key: 'close' },
  { color: 'bg-[#febc2e]', key: 'minimize' },
  { color: 'bg-[#28c840]', key: 'maximize' },
]

export function TitleBar({ breadcrumb }: TitleBarProps) {
  return (
    <div className="flex h-[46px] flex-none items-center justify-between border-b border-line-strong bg-brand-soft px-4">
      <div className="flex gap-2" aria-hidden="true">
        {dots.map((dot) => (
          <span key={dot.key} className={`inline-block size-3 rounded-full ${dot.color}`} />
        ))}
      </div>

      <p className="text-sm font-medium text-muted">diego-flausino — {breadcrumb}</p>

      <div className="flex gap-3.5">
        {socials.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            title={`${label} — abre em nova aba`}
            aria-label={`${label} — abre em nova aba`}
            className="text-muted transition-colors hover:text-brand"
          >
            <Icon className="size-4" />
          </a>
        ))}
      </div>
    </div>
  )
}
