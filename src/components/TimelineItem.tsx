import { Wrench } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Chip } from './ui'

interface RoleDetailsProps {
  bullets?: string[]
  skills?: string[]
}

/** Lista de atividades + chips de competências, compartilhada pelos itens da timeline */
function RoleDetails({ bullets, skills }: RoleDetailsProps) {
  return (
    <>
      {bullets && bullets.length > 0 && (
        <ul className="mb-3 list-disc space-y-1 pl-5">
          {bullets.map((bullet) => (
            <li key={bullet} className="text-sm text-body">
              {bullet}
            </li>
          ))}
        </ul>
      )}

      {skills && skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <Chip key={skill} variant="brand">
              {skill}
            </Chip>
          ))}
        </div>
      )}
    </>
  )
}

interface TimelineItemProps extends RoleDetailsProps {
  period: string
  title: string
  subtitle: string
  /** "Onde usei": onde o que foi aprendido aparece hoje */
  appliedIn?: string
}

export function TimelineItem({ period, title, subtitle, bullets, skills, appliedIn }: TimelineItemProps) {
  return (
    <article className="grid gap-6 border-b border-brand-soft py-5 last:border-b-0 md:grid-cols-[170px_1fr]">
      <p className="text-sm text-muted">{period}</p>

      <div>
        <h3 className="text-base font-bold text-ink">{title}</h3>
        <p className="mb-2 text-sm font-bold text-accent">{subtitle}</p>
        <RoleDetails bullets={bullets} skills={skills} />
        {appliedIn && (
          <p className="flex items-start gap-1.5 text-sm text-body">
            <Wrench className="mt-0.5 size-3.5 flex-none text-accent" aria-hidden="true" />
            <span>
              <span className="font-semibold text-ink-soft">Onde usei:</span> {appliedIn}
            </span>
          </p>
        )}
      </div>
    </article>
  )
}

interface CompanyTimelineItemProps {
  period: string
  company: string
  location: string
  /** Cargos na empresa, do mais recente para o mais antigo */
  roles: Array<RoleDetailsProps & { role: string; period: string }>
}

/**
 * Experiência em uma empresa, no estilo do LinkedIn: empresa à esquerda, abaixo da
 * data, e cargos à direita com um marcador. Com vários cargos (ex: promoção), cada
 * um ganha seu período e eles ficam ligados por uma linha vertical.
 */
export function CompanyTimelineItem({ period, company, location, roles }: CompanyTimelineItemProps) {
  const multiple = roles.length > 1

  return (
    <article className="grid gap-6 border-b border-brand-soft py-5 last:border-b-0 md:grid-cols-[170px_1fr]">
      <div>
        <p className="mb-2 text-sm text-muted">{period}</p>
        <h4 className="text-base font-bold text-ink">{company}</h4>
        <p className="text-sm font-bold text-accent">{location}</p>
      </div>

      <div>
        <ol>
          {roles.map((item, index) => (
            <li key={item.period} className="relative pb-5 pl-7 last:pb-0">
              <span
                className="absolute top-1 left-0 size-3 rounded-full border-2 border-brand bg-window"
                aria-hidden="true"
              />
              {index < roles.length - 1 && (
                <span
                  className="absolute top-5 -bottom-0.5 left-[5px] w-0.5 rounded-full bg-brand/25"
                  aria-hidden="true"
                />
              )}

              <h5 className={cn('text-base font-bold text-ink', !multiple && 'mb-2')}>
                {item.role}
              </h5>
              {multiple && <p className="mb-2 text-sm text-muted">{item.period}</p>}
              <RoleDetails bullets={item.bullets} skills={item.skills} />
            </li>
          ))}
        </ol>
      </div>
    </article>
  )
}
