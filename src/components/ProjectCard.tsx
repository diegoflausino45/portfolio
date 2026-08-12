import { ExternalLink, Github, Lock } from 'lucide-react'
import type { Project } from '@/types'
import { Card } from './ui'

export function ProjectCard({ project }: { project: Project }) {
  const { name, description, tech, repoUrl, liveUrl, isPrivate, icon: Icon } = project

  return (
    <Card interactive className="flex flex-col">
      <Icon className="mb-2 size-6 text-brand" />

      <h4 className="mb-1.5 text-base font-bold text-ink">{name}</h4>
      <p className="mb-3 flex-1 text-sm text-muted">{description}</p>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-xs text-muted">
          {isPrivate && <Lock className="size-3" aria-hidden="true" />}
          {tech.join(' · ')}
        </span>

        <div className="flex gap-3">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-1 text-xs font-bold text-brand hover:underline"
            >
              <ExternalLink className="size-3.5" />
              Demo
            </a>
          )}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-1 text-xs font-bold text-brand hover:underline"
            >
              <Github className="size-3.5" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </Card>
  )
}
