import { Link } from 'react-router-dom'
import { BookOpen, ExternalLink, Github, Lock } from 'lucide-react'
import type { Project } from '@/types'
import { Card } from './ui'

/**
 * Capa do card: janela estilo macOS "espiando" pela base de um fundo em degradê,
 * com o print do projeto ou, sem print, o ícone. Sobe um pouco no hover do card.
 */
function ProjectCover({ project }: { project: Project }) {
  const { name, liveUrl, isPrivate, icon: Icon, cover } = project
  const gradient = `linear-gradient(135deg, ${cover.colors[0]}, ${cover.colors[1]})`

  return (
    <div
      aria-hidden="true"
      className="relative -mx-5 -mt-5 mb-4 aspect-[2/1] overflow-hidden"
      style={{ background: gradient }}
    >
      <div className="absolute inset-x-[8%] top-[14%] -bottom-2 flex flex-col overflow-hidden rounded-t-lg bg-window shadow-[0_10px_30px_rgba(0,0,0,0.3)] ring-1 ring-black/10 transition-transform duration-300 motion-safe:group-hover:-translate-y-1.5">
        <div className="relative flex h-4.5 flex-none items-center gap-1 border-b border-line px-2">
          <span className="size-1.5 rounded-full bg-[#ff5f57]" />
          <span className="size-1.5 rounded-full bg-[#febc2e]" />
          <span className="size-1.5 rounded-full bg-[#28c840]" />
          <span className="absolute inset-x-12 truncate text-center text-[9px] text-muted">
            {liveUrl ? new URL(liveUrl).hostname : name}
          </span>
        </div>

        {cover.image ? (
          <img
            src={cover.image}
            srcSet={cover.imageSmall ? `${cover.imageSmall} 400w, ${cover.image} 800w` : undefined}
            sizes="(min-width: 1280px) 330px, (min-width: 640px) 45vw, 90vw"
            width={800}
            height={354}
            alt=""
            loading="lazy"
            className="min-h-0 w-full flex-1 object-cover object-top"
          />
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 bg-[radial-gradient(var(--color-line-strong)_1px,transparent_1px)] bg-size-[14px_14px]">
            <span className="flex size-12 items-center justify-center rounded-2xl shadow-lg" style={{ background: gradient }}>
              <Icon className="size-6 text-white" />
            </span>
            {isPrivate && (
              <span className="flex items-center gap-1 text-[10px] font-medium text-muted">
                <Lock className="size-2.5" />
                código privado
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

interface ProjectCardProps {
  project: Project
  /** h4 dentro dos grupos da página Projetos; h3 na página inicial, logo abaixo de um h2 */
  headingLevel?: 'h3' | 'h4'
}

export function ProjectCard({ project, headingLevel: Heading = 'h4' }: ProjectCardProps) {
  const { name, description, tech, repoUrl, liveUrl, isPrivate, features, caseStudy } = project

  return (
    <Card interactive className="group flex flex-col overflow-hidden">
      <ProjectCover project={project} />

      <Heading className="mb-1.5 text-base font-bold text-ink">{name}</Heading>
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
          {caseStudy && (
            <Link
              to={`/projetos/${caseStudy.slug}`}
              className="flex items-center gap-1 text-xs font-bold text-accent hover:underline"
            >
              <BookOpen className="size-3.5" />
              Estudo de caso
            </Link>
          )}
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
