import { Chip } from './ui'

interface TimelineItemProps {
  period: string
  title: string
  subtitle: string
  bullets?: string[]
  skills?: string[]
}

export function TimelineItem({ period, title, subtitle, bullets, skills }: TimelineItemProps) {
  return (
    <article className="grid gap-6 border-b border-brand-soft py-5 last:border-b-0 md:grid-cols-[170px_1fr]">
      <p className="text-sm text-muted">{period}</p>

      <div>
        <h4 className="text-base font-bold text-ink">{title}</h4>
        <p className="mb-2 text-sm font-bold text-brand">{subtitle}</p>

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
      </div>
    </article>
  )
}
