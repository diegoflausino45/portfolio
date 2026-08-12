import { Panel } from '@/components/Panel'
import { SectionHeader } from '@/components/ui'
import { TimelineItem } from '@/components/TimelineItem'
import { experiences } from '@/data/experience'

export function Experiencia() {
  return (
    <Panel>
      <SectionHeader eyebrow="Minha trajetória" title="Experiência Profissional" />

      {experiences.map((item) => (
        <TimelineItem
          key={`${item.company}-${item.period}`}
          period={item.period}
          title={item.role}
          subtitle={`${item.company} — ${item.location}`}
          bullets={item.bullets}
          skills={item.skills}
        />
      ))}
    </Panel>
  )
}
