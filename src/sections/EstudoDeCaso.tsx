import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, GitMerge, Lock, X } from 'lucide-react'

import { Panel } from '@/components/Panel'
import { Card, Chip, SectionHeader, SubTitle } from '@/components/ui'
import { findProjectByCaseStudy } from '@/data/projects'

/** Página /projetos/:slug — estudo de caso de um projeto (conteúdo em src/data/caseStudies.ts) */
export function EstudoDeCaso() {
  const { slug } = useParams()
  const project = findProjectByCaseStudy(slug)
  if (!project?.caseStudy) return <Navigate to="/projetos" replace />

  const { name, tech, icon: Icon, cover, caseStudy } = project
  const { summary, facts, problem, before, after, architecture, decisions, results, note } = caseStudy

  return (
    <Panel>
      <Link to="/projetos" className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline">
        <ArrowLeft className="size-3.5" />
        Todos os projetos
      </Link>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <span
          className="flex size-14 flex-none items-center justify-center rounded-2xl shadow-lg"
          style={{ background: `linear-gradient(135deg, ${cover.colors[0]}, ${cover.colors[1]})` }}
        >
          <Icon className="size-7 text-white" aria-hidden="true" />
        </span>
        <SectionHeader eyebrow="Estudo de caso" title={name} description={summary} />
      </div>

      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(({ label, value }) => (
          <div key={label} className="rounded-xl bg-surface px-4.5 py-3.5">
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="text-sm font-bold text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex flex-wrap gap-2">
        {tech.map((item) => (
          <Chip key={item} variant="brand">
            {item}
          </Chip>
        ))}
      </div>

      <SubTitle>O problema</SubTitle>
      <p className="mb-5 max-w-3xl text-body">{problem}</p>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h4 className="mb-3 text-sm font-bold tracking-wide text-muted uppercase">Antes</h4>
          <ul className="space-y-2">
            {before.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-body">
                <X className="mt-0.5 size-4 flex-none text-muted" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h4 className="mb-3 text-sm font-bold tracking-wide text-accent uppercase">Depois</h4>
          <ul className="space-y-2">
            {after.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                <Check className="mt-0.5 size-4 flex-none text-success" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <SubTitle>Arquitetura</SubTitle>
      {/* Camadas da tela ao banco: em linha no desktop, empilhadas no celular */}
      <ol className="flex flex-col gap-2 md:flex-row">
        {architecture.layers.map(({ name: layer, detail }, index) => (
          <li key={layer} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
            {index > 0 && <ArrowRight className="size-4 flex-none rotate-90 text-muted md:rotate-0" aria-hidden="true" />}
            <div className="w-full flex-1 rounded-xl border border-line-strong bg-window px-4.5 py-3.5">
              <p className="text-sm font-bold text-ink">{layer}</p>
              <p className="text-xs text-muted">{detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-2.5 mb-5 text-xs text-muted">{architecture.deploy}</p>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {architecture.modules.map(({ name: module, items }) => (
          <Card key={module}>
            <h4 className="mb-2.5 text-base font-bold text-ink">{module}</h4>
            <ul className="list-disc space-y-1 pl-4.5 text-sm text-body">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <div className="mt-4 flex gap-3.5 rounded-xl bg-brand-soft p-5">
        <GitMerge className="mt-0.5 size-5 flex-none text-accent" aria-hidden="true" />
        <div>
          <h4 className="mb-1 text-base font-bold text-ink">{architecture.highlight.title}</h4>
          <p className="text-sm text-body">{architecture.highlight.text}</p>
        </div>
      </div>

      <SubTitle>Decisões técnicas</SubTitle>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {decisions.map(({ title, description }) => (
          <Card key={title}>
            <h4 className="mb-1.5 text-base font-bold text-ink">{title}</h4>
            <p className="text-sm text-body">{description}</p>
          </Card>
        ))}
      </div>

      <SubTitle>Resultados</SubTitle>
      <ul className="max-w-3xl space-y-2.5">
        {results.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-body">
            <CheckCircle2 className="mt-1 size-4 flex-none text-success" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      <Card className="mt-10 flex flex-wrap items-center justify-between gap-2.5 px-5 py-4">
        <span className="flex items-center gap-2 text-sm text-body">
          <Lock className="size-4 flex-none text-muted" aria-hidden="true" />
          {note}
        </span>
        <Link to="/contato" className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline">
          Vamos conversar
          <ArrowRight className="size-3.5" />
        </Link>
      </Card>
    </Panel>
  )
}
