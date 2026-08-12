import { Panel } from '@/components/Panel'
import { Chip, SectionHeader, SubTitle } from '@/components/ui'
import { stackGroups } from '@/data/stack'

export function Stack() {
  return (
    <Panel>
      <SectionHeader eyebrow="Ferramentas do dia a dia" title="Stack Técnica" />

      {stackGroups.map(({ title, items }) => (
        <div key={title}>
          <SubTitle>{title}</SubTitle>
          <div className="flex flex-wrap gap-2.5">
            {items.map((item) => (
              <Chip key={item}>{item}</Chip>
            ))}
          </div>
        </div>
      ))}
    </Panel>
  )
}
