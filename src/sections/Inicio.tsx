import { Link } from 'react-router-dom'
import { ArrowRight, Download, Github, Mail } from 'lucide-react'

// Versão recortada (fundo transparente), para combinar com o modo claro e o escuro
import photo from '@/assets/foto-perfil-recorte.webp'
import photoSmall from '@/assets/foto-perfil-recorte-320.webp'

import { Panel } from '@/components/Panel'
import { ProjectCard } from '@/components/ProjectCard'
import { ActionLink, Card, SubTitle } from '@/components/ui'
import { homeShortcuts } from '@/data/navigation'
import { featuredProjects } from '@/data/projects'
import { profile, services, stats } from '@/data/profile'

/**
 * Foto de perfil (WebP com transparência em 640px e 320px, para o celular baixar a
 * menor). É o maior elemento da página no computador, então carrega com prioridade.
 * A coluna da foto ocupa o espaço que sobra ao lado do texto (inteira no celular) e a
 * foto, 75% dela: a largura não pode depender do tamanho natural da imagem, que com
 * srcset passa a vir do `sizes` e deixava a foto pequena.
 */
function ProfilePhoto() {
  return (
    <div className="flex w-full items-center justify-center md:w-auto md:flex-1">
      <img
        src={photo}
        srcSet={`${photoSmall} 320w, ${photo} 640w`}
        sizes="(min-width: 768px) 400px, 75vw"
        fetchPriority="high"
        width={640}
        height={640}
        className="h-auto w-[75%] rounded-bl-[50%]"
        alt={`Ilustração de ${profile.name}`}
      />
    </div>
  )
}

export function Inicio() {
  return (
    <Panel>
      {/* Apresentação: conteúdo à esquerda, foto à direita (empilha no mobile) */}
      <div className="flex w-full flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-[560px]">
          <h1 className="mb-1.5 text-4xl font-black text-ink">{profile.greeting}</h1>
          <p className="mb-4 text-lg font-bold text-accent">{profile.role}</p>
          <p className="mb-6 text-body">{profile.headline}</p>

          <div className="flex flex-wrap gap-3.5">
            <ActionLink href={`mailto:${profile.email}`} icon={Mail}>
              Fale comigo
            </ActionLink>
            <ActionLink href={profile.resumeUrl} icon={Download} variant="secondary" download>
              Baixar Currículo
            </ActionLink>
            <ActionLink href={profile.github} icon={Github} variant="secondary" external>
              Ver GitHub
            </ActionLink>
          </div>

          {/* Estatísticas rápidas */}
          <div className="mt-9 grid grid-cols-3 gap-2.5 sm:gap-4">
            {stats.map(({ value, label }) => (
              <Card key={label} className="px-2 py-4 text-center sm:p-5">
                <strong className="block text-2xl text-accent">{value}</strong>
                <span className="text-xs text-muted">{label}</span>
              </Card>
            ))}
          </div>
        </div>

        <ProfilePhoto />
      </div>

      {featuredProjects.length > 0 && (
        <>
          <SubTitle as="h2">Projetos em destaque</SubTitle>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.name} project={project} headingLevel="h3" />
            ))}
          </div>
          <Link
            to="/projetos"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline"
          >
            Ver todos os projetos
            <ArrowRight className="size-3.5" />
          </Link>
        </>
      )}

      <SubTitle as="h2">O que eu faço</SubTitle>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {services.map(({ title, description, icon: Icon }) => (
          <Card key={title} interactive className="p-6">
            <Icon className="mb-2.5 size-6 text-accent" aria-hidden="true" />
            <h3 className="mb-1.5 text-base font-bold text-ink">{title}</h3>
            <p className="text-sm text-muted">{description}</p>
          </Card>
        ))}
      </div>

      {/* Atalhos internos para outras seções */}
      <div className="mt-10 flex flex-wrap gap-3">
        {homeShortcuts.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-window px-4.5 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:border-brand hover:text-accent"
          >
            {label}
            <ArrowRight className="size-3.5" />
          </Link>
        ))}
      </div>
    </Panel>
  )
}
