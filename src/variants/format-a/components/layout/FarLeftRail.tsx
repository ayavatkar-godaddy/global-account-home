import { Heart } from 'lucide-react'

const ventures = [
  { label: 'AC', className: 'bg-venture-yellow border-2 border-white text-white' },
  { label: 'LC', className: 'bg-venture-purple text-white' },
  { label: 'GD', className: 'bg-venture-orange text-white' },
  { label: '…', className: 'bg-zinc-600 text-white text-lg leading-none' },
] as const

function RailDivider() {
  return <div className="mx-2 h-px bg-white/15" aria-hidden="true" />
}

type FarLeftRailProps = {
  isHomeActive?: boolean
}

export function FarLeftRail({ isHomeActive = false }: FarLeftRailProps) {
  return (
    <aside
      className="flex w-[52px] shrink-0 flex-col items-center bg-rail-dark py-3"
      aria-label="Venture dock"
    >
      <button
        type="button"
        className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
          isHomeActive
            ? 'bg-gd-teal shadow-md ring-2 ring-white/25'
            : 'text-white hover:bg-white/10'
        }`}
        aria-label="GoDaddy home"
        aria-current={isHomeActive ? 'page' : undefined}
      >
        <Heart className="h-5 w-5 fill-white" strokeWidth={0} />
      </button>

      <RailDivider />

      <nav className="mt-3 flex flex-col gap-2" aria-label="Ventures">
        {ventures.map((v) => (
          <button
            key={v.label}
            type="button"
            className={`flex h-9 w-9 items-center justify-center rounded-lg text-[11px] font-bold tracking-tight transition-transform hover:scale-105 ${v.className}`}
            aria-label={v.label === '…' ? 'More ventures' : `Venture ${v.label}`}
          >
            {v.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto w-full pt-3">
        <RailDivider />
      </div>
    </aside>
  )
}
