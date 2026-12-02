import { Award, ExternalLink } from 'lucide-react'

import { Panel } from '@/components/Panel'
import { Card, Chip, SectionHeader, SubTitle } from '@/components/ui'
import { TimelineItem } from '@/components/TimelineItem'
import { courses, education, studyingNow } from '@/data/experience'

/** Formação acadêmica, cursos e certificações (só se houver) e o que está estudando agora */
export function Formacao() {
  return (
    <Panel>
      <SectionHeader eyebrow="De onde eu vim" title="Formação e Estudos" />

      {education.map(({ course, institution, period, details, appliedIn }) => (
        <TimelineItem
          key={course}
          period={period}
          title={course}
          subtitle={institution}
          bullets={details}
          appliedIn={appliedIn}
        />
      ))}

      {courses.length > 0 && (
        <>
          <SubTitle>Cursos e certificações</SubTitle>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {courses.map(({ name, provider, year, hours, certificateUrl, appliedIn }) => (
              <Card key={name} className="flex flex-col">
                <Award className="mb-2 size-5 text-accent" aria-hidden="true" />
                <h4 className="text-base font-bold text-ink">{name}</h4>
                <p className="text-sm text-muted">
                  {[provider, year, hours && `${hours}h`].filter(Boolean).join(' · ')}
                </p>
                {appliedIn && (
                  <p className="mt-2 text-sm text-body">
                    <span className="font-semibold text-ink-soft">Onde usei:</span> {appliedIn}
                  </p>
                )}
                {certificateUrl && (
                  <a
                    href={certificateUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Ver certificado de ${name} — abre em nova aba`}
                    className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-bold text-accent hover:underline"
                  >
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                    Ver certificado
                  </a>
                )}
              </Card>
            ))}
          </div>
        </>
      )}

      {studyingNow.length > 0 && (
        <>
          <SubTitle>Estudando agora</SubTitle>
          <div className="flex flex-wrap gap-2">
            {studyingNow.map((topic) => (
              <Chip key={topic} variant="brand">
                {topic}
              </Chip>
            ))}
          </div>
        </>
      )}
    </Panel>
  )
}
