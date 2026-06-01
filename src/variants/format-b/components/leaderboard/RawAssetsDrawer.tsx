import { ChevronDown, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const sections = [
  { label: 'Domains', count: 4 },
  { label: 'Websites', count: 2 },
  { label: 'Email & Office', count: 1 },
] as const

export function RawAssetsDrawer() {
  const [open, setOpen] = useState(false)

  return (
    <section className="mt-6 border-t border-gray-200 pt-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mb-2 flex w-full items-center justify-between text-left"
        aria-expanded={open}
      >
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Raw Assets &amp; Drawer
        </span>
        {open ? (
          <ChevronDown className="h-4 w-4 text-slate-400" />
        ) : (
          <ChevronRight className="h-4 w-4 text-slate-400" />
        )}
      </button>

      {open && (
        <div className="space-y-1">
          <p className="mb-2 text-[11px] text-slate-500">My Products</p>
          {sections.map(({ label, count }) => (
            <button
              key={label}
              type="button"
              className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-[13px] text-slate-700 transition-colors hover:bg-white"
            >
              <span className="text-slate-400">v</span>
              <span>
                {label}{' '}
                <span className="text-slate-400">({count})</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
