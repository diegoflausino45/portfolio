import { Panel } from '@/components/Panel'
import { Chip, SectionHeader, SubTitle } from '@/components/ui'
import { stackGroups } from '@/data/stack'

export function Stack() {
  return (
    <Panel>
      <SectionHeader eyebrow="Ferramentas do dia a dia" title="Stack Técnica" />

      {/* O espaçamento entre grupos fica no container: dentro de cada grupo o
          SubTitle é sempre o primeiro filho, então sua margem superior é zerada. */}
      <div className="space-y-9">
        {stackGroups.map(({ title, items }) => (
          <section key={title}>
            <SubTitle>{title}</SubTitle>
            <div className="flex flex-wrap gap-2.5">
              {items.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Panel>
  )
}
