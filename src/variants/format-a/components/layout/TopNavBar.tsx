import { Search, ShoppingCart, User } from 'lucide-react'

export function TopNavBar() {
  return (
    <header className="flex h-[72px] shrink-0 items-center gap-4 border-b border-gray-100 bg-white px-6">
      <div className="flex flex-1 justify-center">
        <div className="relative flex w-full max-w-3xl">
          <input
            type="search"
            placeholder="Search for domains, ventures, and products..."
            className="h-12 w-full rounded-full border border-gray-200 bg-gray-50/80 py-3 pl-5 pr-[60px] text-[15px] text-gray-800 shadow-sm outline-none transition-all placeholder:text-gray-400 focus:border-gd-teal/40 focus:bg-white focus:ring-2 focus:ring-gd-teal/20"
            aria-label="Global search"
          />
          <button
            type="button"
            className="absolute right-1 top-1 flex h-10 w-12 items-center justify-center rounded-full bg-gd-teal text-white shadow-md transition-colors hover:bg-gd-teal-dark"
            aria-label="Search"
          >
            <Search className="h-5 w-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-600 transition-colors hover:bg-gray-100"
          aria-label="Account profile"
        >
          <User className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-600 transition-colors hover:bg-gray-100"
          aria-label="Shopping cart"
        >
          <ShoppingCart className="h-5 w-5" />
        </button>
      </div>
    </header>
  )
}
