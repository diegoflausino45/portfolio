import { Panel } from '@/components/Panel'
import { Card, SectionHeader } from '@/components/ui'
import { contactItems } from '@/data/contact'
import { profile } from '@/data/profile'

export function Contato() {
  return (
    <Panel>
      <SectionHeader eyebrow="Vamos conversar" title="Contato" />

      {profile.available && (
        <div className="mb-7 flex max-w-[560px] items-start gap-2.5 rounded-xl bg-success-soft px-4.5 py-3.5 text-sm text-success">
          <span className="mt-1.5 size-2.5 flex-none rounded-full bg-success-dot" aria-hidden="true" />
          <div>
            <p className="font-semibold">{profile.availabilityLabel}</p>
            <p>{profile.workPreference}</p>
          </div>
        </div>
      )}

      <div className="grid max-w-[560px] gap-4 sm:grid-cols-2">
        {contactItems.map(({ label, value, href, icon: Icon }) => (
          <Card key={label} interactive={Boolean(href)} className="px-5 py-4">
            <p className="mb-1.5 flex items-center gap-1.5 text-xs tracking-wide text-muted uppercase">
              <Icon className="size-3.5" aria-hidden="true" />
              {label}
            </p>

            {href ? (
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                className="text-[0.92rem] font-semibold text-ink hover:text-accent hover:underline"
              >
                {value}
              </a>
            ) : (
              <span className="text-[0.92rem] font-semibold text-ink">{value}</span>
            )}
          </Card>
        ))}
      </div>

      <p className="mt-6 max-w-[560px] text-sm text-muted">{profile.contactNote}</p>
    </Panel>
  )
}
