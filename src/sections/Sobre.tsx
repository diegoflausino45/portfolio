import { Panel } from '@/components/Panel'
import { Card, SectionHeader, SubTitle } from '@/components/ui'
import { highlights, languages, profile, softSkills } from '@/data/profile'

export function Sobre() {
  return (
    <Panel>
      <SectionHeader eyebrow="Quem eu sou" title="Sobre mim" />

      <Card className="mb-6 p-6">
        <ul className="space-y-3">
          {highlights.map(({ text, icon: Icon }) => (
            <li key={text} className="flex items-start gap-2.5 text-[0.93rem]">
              <Icon className="mt-1 size-4 flex-none text-accent" aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </Card>

      <div className="max-w-2xl space-y-3.5">
        {profile.bio.map((paragraph) => (
          <p key={paragraph} className="text-body">
            {paragraph}
          </p>
        ))}
      </div>

      <SubTitle>Competências</SubTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {softSkills.map(({ text, icon: Icon }) => (
          <div
            key={text}
            className="flex items-center gap-2.5 rounded-xl bg-surface px-4.5 py-4 text-sm font-medium text-ink-soft transition-transform duration-150 motion-safe:hover:-translate-y-0.5"
          >
            <Icon className="size-4 flex-none text-accent" aria-hidden="true" />
            {text}
          </div>
        ))}
      </div>

      <SubTitle>Idiomas</SubTitle>
      <div className="max-w-md space-y-4">
        {languages.map(({ name, level, proficiency }) => (
          <div key={name}>
            <div className="mb-1.5 flex justify-between text-sm text-ink-soft">
              <span>{name}</span>
              <span className="text-muted">{level}</span>
            </div>
            <div
              className="h-2 overflow-hidden rounded-full bg-brand-soft"
              role="meter"
              aria-valuenow={proficiency}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Proficiência em ${name}: ${level}`}
            >
              <div className="h-full rounded-full bg-brand" style={{ width: `${proficiency}%` }} />
            </div>
          </div>
        ))}
      </div>

      <SubTitle>Fora do código</SubTitle>
      <p className="text-sm text-muted">{profile.hobbies}</p>
    </Panel>
  )
}
