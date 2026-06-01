import { ChevronDown, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const assets = [
  { label: 'Domains', count: 4 },
  { label: 'Websites', count: 2 },
  { label: 'Email & Office', count: 1 },
] as const

export function RawAssetsDrawer() {
  const [open, setOpen] = useState(false)

  return (
    <section className="border-t border-gray-200 pt-3">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-2 text-left"
        aria-expanded={open}
      >
        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
          Raw Assets Drawer
        </span>
        {open ? (
          <ChevronDown className="h-4 w-4 text-gray-400" />
        ) : (
          <ChevronRight className="h-4 w-4 text-gray-400" />
        )}
      </button>

      {open && (
        <div className="space-y-0.5 pb-2">
          {assets.map(({ label, count }) => (
            <button
              key={label}
              type="button"
              className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-[13px] text-gray-700 hover:bg-white"
            >
              <span className="text-gray-400">v</span>
              {label} <span className="text-gray-400">({count})</span>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
