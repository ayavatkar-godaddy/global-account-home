import { Search, ShoppingCart, User } from 'lucide-react'

export function GlobalHeader() {
  return (
    <header className="flex h-[72px] shrink-0 items-center gap-6 border-b border-gray-200 bg-white px-6">
      <span className="shrink-0 text-[22px] font-bold tracking-tight text-slate-900">
        Go<span className="text-gd-teal">Daddy</span>
      </span>

      <div className="flex flex-1 justify-center px-4">
        <div className="relative w-full max-w-3xl">
          <input
            type="search"
            placeholder="Search for domains, ventures, and products..."
            className="h-[52px] w-full rounded-full border border-gray-200 bg-gray-50 py-3 pl-6 pr-[64px] text-[16px] text-slate-800 shadow-[0_6px_28px_rgba(0,0,0,0.1)] outline-none placeholder:text-gray-400 focus:border-gd-teal/40 focus:bg-white focus:ring-2 focus:ring-gd-teal/20"
            aria-label="Global search"
          />
          <button
            type="button"
            className="absolute right-1.5 top-1.5 flex h-10 w-14 items-center justify-center rounded-full bg-gd-teal text-white shadow-md transition-colors hover:bg-gd-teal-dark"
            aria-label="Search"
          >
            <Search className="h-5 w-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-slate-600 hover:bg-gray-50"
          aria-label="Profile"
        >
          <User className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-slate-600 hover:bg-gray-50"
          aria-label="Shopping cart"
        >
          <ShoppingCart className="h-5 w-5" />
        </button>
      </div>
    </header>
  )
}
