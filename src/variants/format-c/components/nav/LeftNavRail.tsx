import type { ReactNode } from 'react'
import { DollarSign, Globe, Settings, TrendingUp } from 'lucide-react'
import { RawAssetsDrawer } from './RawAssetsDrawer'

const ventures = ['life coach', 'Cat Adoption', 'WP Site']

const tools = [
  { label: 'Finance', icon: DollarSign },
  { label: 'Marketing', icon: TrendingUp },
  { label: 'Settings', icon: Settings },
] as const

function NavItem({
  children,
  active,
  indent,
}: {
  children: ReactNode
  active?: boolean
  indent?: boolean
}) {
  return (
    <button
      type="button"
      className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-[13px] font-medium transition-colors ${
        indent ? 'pl-5' : ''
      } ${
        active
          ? 'bg-white text-gray-900 shadow-sm ring-1 ring-gray-200/80'
          : 'text-gray-600 hover:bg-white/70 hover:text-gray-900'
      }`}
    >
      {children}
    </button>
  )
}

export function LeftNavRail() {
  return (
    <aside
      className="flex w-[20%] min-w-[200px] max-w-[260px] shrink-0 flex-col border-r border-gray-200 bg-[#F5F5F5] py-5"
      aria-label="Main navigation"
    >
      <nav className="flex flex-1 flex-col px-3">
        <NavItem active>
          <Globe className="h-4 w-4 text-gd-teal" strokeWidth={2} />
          Global Home
        </NavItem>

        <p className="mb-1 mt-5 px-3 text-[10px] font-bold uppercase tracking-wider text-gray-400">
          Ventures
        </p>
        {ventures.map((name) => (
          <NavItem key={name} indent>
            <span className="text-gray-400">&gt;</span>
            {name}
          </NavItem>
        ))}

        <p className="mb-1 mt-5 px-3 text-[10px] font-bold uppercase tracking-wider text-gray-400">
          Tools
        </p>
        {tools.map(({ label, icon: Icon }) => (
          <NavItem key={label}>
            <Icon className="h-4 w-4 text-gray-500" strokeWidth={2} />
            {label}
          </NavItem>
        ))}
      </nav>

      <div className="px-3">
        <RawAssetsDrawer />
      </div>
    </aside>
  )
}
