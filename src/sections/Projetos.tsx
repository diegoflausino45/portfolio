import { ArrowRight } from 'lucide-react'

import { Panel } from '@/components/Panel'
import { ProjectCard } from '@/components/ProjectCard'
import { Card, SectionHeader } from '@/components/ui'
import { projectGroups } from '@/data/projects'
import { profile } from '@/data/profile'

export function Projetos() {
  return (
    <Panel>
      <SectionHeader
        eyebrow="O que já construí"
        title="Projetos"
        description="Uma seleção de projetos pessoais e de estudo — alguns públicos, outros sistemas internos desenvolvidos sob medida."
      />

      {projectGroups.map(({ title, hint, projects }) => (
        <section key={title} className="mb-8">
          <h3 className="mb-4 text-base font-bold text-ink">
            {title}
            {hint && <span className="ml-2 text-sm font-normal text-muted">{hint}</span>}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>
      ))}

      <Card className="flex flex-wrap items-center justify-between gap-2.5 px-5 py-4">
        <span className="text-sm text-body">
          Tenho mais de 38 repositórios no GitHub, incluindo desafios de código e projetos de
          estudo.
        </span>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
        >
          Ver todos
          <ArrowRight className="size-3.5" />
        </a>
      </Card>
    </Panel>
  )
}
