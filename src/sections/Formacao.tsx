import { Panel } from '@/components/Panel'
import { SectionHeader } from '@/components/ui'
import { TimelineItem } from '@/components/TimelineItem'
import { education } from '@/data/experience'

export function Formacao() {
  return (
    <Panel>
      <SectionHeader eyebrow="De onde eu vim" title="Formação Acadêmica" />

      {education.map(({ course, institution, period }) => (
        <TimelineItem key={course} period={period} title={course} subtitle={institution} />
      ))}
    </Panel>
  )
}
