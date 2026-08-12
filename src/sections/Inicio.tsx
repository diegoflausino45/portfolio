import { Link } from 'react-router-dom'
import { ArrowRight, Camera, Download, Github, Mail } from 'lucide-react'

import img from '../assets/foto6.png'

import { Panel } from '@/components/Panel'
import { ActionLink, Card, SubTitle } from '@/components/ui'
import { profile, services, stats } from '@/data/profile'

/**
 * Placeholder circular da foto de perfil.
 * Para usar uma foto real: coloque o arquivo em `public/foto.jpg`
 * e troque este bloco por <img src="/foto.jpg" ... />
 */
function PhotoPlaceholder() {
  return (
    <div className="flex items-center justify-center">
      <img src={img} className=" size-[75%] rounded-bl-[50%]" alt="" />
    </div>
  )
}

export function Inicio() {
  return (
    <Panel>
      {/* Apresentação: foto à esquerda, conteúdo alinhado à esquerda */}
      <div className="flex w-full justify-between flex-col items-start gap-8 md:flex-row md:items-center">

        <div className="max-w-[560px]">
          <h1 className="mb-1.5 text-4xl font-black text-ink">Olá, eu sou o Diego 👋</h1>
          <p className="mb-4 text-lg font-bold text-brand">{profile.role}</p>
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
      {/* Estatísticas rápidas — centralizadas */}
      <div className="mr-auto mt-9 grid max-w-[560px] grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map(({ value, label }) => (
          <Card key={label} className="text-center">
            <strong className="block text-2xl text-brand">{value}</strong>
            <span className="text-xs text-muted">{label}</span>
          </Card>
        ))}
      </div>
        </div>

        <PhotoPlaceholder />
      </div>


      <SubTitle>O que eu faço</SubTitle>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {services.map(({ title, description, icon: Icon }) => (
          <Card key={title} interactive className="p-6">
            <Icon className="mb-2.5 size-6 text-brand" aria-hidden="true" />
            <h4 className="mb-1.5 text-base font-bold text-ink">{title}</h4>
            <p className="text-sm text-muted">{description}</p>
          </Card>
        ))}
      </div>

      {/* Atalhos internos para outras seções */}
      <div className="mt-10 flex flex-wrap gap-3">
        {[
          { to: '/projetos', label: 'Ver projetos' },
          { to: '/experiencia', label: 'Ver experiência' },
          { to: '/contato', label: 'Falar comigo' },
        ].map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e9f0] bg-white px-4.5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:border-brand hover:text-brand"
          >
            {label}
            <ArrowRight className="size-3.5" />
          </Link>
        ))}
      </div>
    </Panel>
  )
}
