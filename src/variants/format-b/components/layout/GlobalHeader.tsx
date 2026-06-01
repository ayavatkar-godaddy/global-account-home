import { Search, ShoppingCart, User } from 'lucide-react'

export function GlobalHeader() {
  return (
    <header className="flex h-[72px] shrink-0 items-center gap-6 border-b border-gray-200 bg-white px-6">
      <div className="flex shrink-0 items-center gap-1">
        <span className="text-[22px] font-bold tracking-tight text-slate-900">
          Go<span className="text-gd-teal">Daddy</span>
        </span>
      </div>

      <div className="flex flex-1 justify-center">
        <div className="relative w-full max-w-2xl">
          <input
            type="search"
            placeholder="Search for domains, ventures, and assets..."
            className="h-12 w-full rounded-xl border border-gray-200/80 bg-white py-3 pl-5 pr-[58px] text-[15px] text-slate-800 shadow-[0_4px_24px_rgba(0,0,0,0.08)] outline-none transition-shadow placeholder:text-gray-400 focus:border-gd-teal/30 focus:shadow-[0_4px_28px_rgba(0,164,166,0.15)] focus:ring-2 focus:ring-gd-teal/15"
            aria-label="Global search"
          />
          <button
            type="button"
            className="absolute right-1.5 top-1.5 flex h-9 w-11 items-center justify-center rounded-lg bg-gd-teal text-white transition-colors hover:bg-gd-teal-dark"
            aria-label="Search"
          >
            <Search className="h-5 w-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-slate-600 transition-colors hover:bg-gray-50"
          aria-label="Profile"
        >
          <User className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-slate-600 transition-colors hover:bg-gray-50"
          aria-label="Shopping cart"
        >
          <ShoppingCart className="h-5 w-5" />
        </button>
      </div>
    </header>
  )
}
