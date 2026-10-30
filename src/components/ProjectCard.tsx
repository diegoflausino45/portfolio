import { ExternalLink, Github, Lock } from 'lucide-react'
import type { Project } from '@/types'
import { Card } from './ui'

export function ProjectCard({ project }: { project: Project }) {
  const { name, description, tech, repoUrl, liveUrl, isPrivate, features, icon: Icon } = project

  return (
    <Card interactive className="flex flex-col">
      <Icon className="mb-2 size-6 text-accent" />

      <h4 className="mb-1.5 text-base font-bold text-ink">{name}</h4>
      <div className="mb-3 flex-1">
        <p className="text-sm text-muted">{description}</p>

        {features && features.length > 0 && (
          <ul className="mt-2.5 list-disc space-y-1 pl-4.5 text-sm text-body">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}
      </div>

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
              className="flex items-center gap-1 text-xs font-bold text-accent hover:underline"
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
              className="flex items-center gap-1 text-xs font-bold text-accent hover:underline"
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
