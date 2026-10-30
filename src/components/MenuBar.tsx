import { useEffect, useState } from 'react'
import { BatteryFull, Wifi } from 'lucide-react'
import { menuBarItems } from '@/data/navigation'
import { profile } from '@/data/profile'

const weekday = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' })
const time = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' })

/** Relógio da barra de menu, no formato do macOS: "qui. 09:41". */
function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000)
    return () => clearInterval(id)
  }, [])

  return (
    <time dateTime={now.toISOString()} className="font-medium tabular-nums">
      {weekday.format(now)} {time.format(now)}
    </time>
  )
}

/**
 * Barra de menu no topo da página, imitando a do macOS.
 * Os itens de menu são só decorativos; o status de disponibilidade vem de `profile`.
 */
export function MenuBar() {
  return (
    <header className="flex h-7 flex-none items-center justify-between gap-4 bg-navy/35 px-4 text-[13px] text-white backdrop-blur-md">
      <div className="flex items-center gap-4.5">
        <span className="font-bold">{profile.name.split(' ')[0]}</span>
        <ul className="hidden gap-4.5 text-white/90 md:flex" aria-hidden="true">
          {menuBarItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-4">
        {profile.available && (
          <span className="flex items-center gap-2 font-semibold">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-green-400 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-green-400" />
            </span>
            disponível
          </span>
        )}
        <Wifi className="hidden size-4 sm:block" aria-hidden="true" />
        <BatteryFull className="hidden size-5 sm:block" aria-hidden="true" />
        <Clock />
      </div>
    </header>
  )
}
