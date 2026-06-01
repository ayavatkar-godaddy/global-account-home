import { ChevronDown, ChevronUp, Globe, Mail, Monitor } from 'lucide-react'
import { useState } from 'react'

const assets = [
  { label: 'Domains', icon: Globe, count: 4 },
  { label: 'Websites', icon: Monitor, count: 3 },
  { label: 'Email', icon: Mail, count: 2 },
] as const

export function ProductsDrawer() {
  const [open, setOpen] = useState(false)

  return (
    <section
      className="mt-6 border-t border-gray-200 bg-gray-50/80"
      aria-labelledby="products-drawer-heading"
    >
      <button
        type="button"
        id="products-drawer-heading"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-1 py-4 text-left transition-colors hover:text-gd-teal"
        aria-expanded={open}
      >
        <span className="text-[14px] font-semibold text-gray-800">
          All Products &amp; Assets
        </span>
        {open ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>

      {open && (
        <div className="grid gap-3 pb-4 sm:grid-cols-3">
          {assets.map(({ label, icon: Icon, count }) => (
            <button
              key={label}
              type="button"
              className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 text-left shadow-sm transition-colors hover:border-gd-teal/30 hover:shadow"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gd-teal-light text-gd-teal">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-gray-900">{label}</p>
                <p className="text-[11px] text-gray-500">{count} active</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
