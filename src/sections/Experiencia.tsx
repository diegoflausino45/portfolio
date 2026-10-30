import { Panel } from '@/components/Panel'
import { SectionHeader } from '@/components/ui'
import { CompanyTimelineItem } from '@/components/TimelineItem'
import { experiences } from '@/data/experience'
import type { Experience } from '@/types'

/** Junta cargos consecutivos na mesma empresa (ex: Jr. → Pleno) em um único grupo. */
function groupByCompany(items: Experience[]): Experience[][] {
  const groups: Experience[][] = []
  for (const item of items) {
    const last = groups.at(-1)
    if (last && last[0].company === item.company) last.push(item)
    else groups.push([item])
  }
  return groups
}

/** Período total do grupo: início do cargo mais antigo até o fim do mais recente. */
function groupPeriod(roles: Experience[]): string {
  const start = roles[roles.length - 1].period.split('–')[0].trim()
  const end = roles[0].period.split('–')[1].trim()
  return `${start} – ${end}`
}

export function Experiencia() {
  return (
    <Panel>
      <SectionHeader eyebrow="Minha trajetória" title="Experiência Profissional" />

      {groupByCompany(experiences).map((roles) => (
        <CompanyTimelineItem
          key={`${roles[0].company}-${roles[0].period}`}
          period={groupPeriod(roles)}
          company={roles[0].company}
          location={roles[0].location}
          roles={roles}
        />
      ))}
    </Panel>
  )
}
