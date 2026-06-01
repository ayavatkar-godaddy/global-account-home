import { NavLink } from 'react-router-dom'

const formats = [
  { to: '/format-a', label: 'UX Format A', description: 'Dark rail + project cards' },
  { to: '/format-b', label: 'UX Format B', description: 'Leaderboard + action feed' },
  { to: '/format-c', label: 'UX Format C', description: 'All-up executive briefing feed' },
  { to: '/format-d', label: 'UX Format D', description: 'Icon dock + projects panel + briefings' },
  { to: '/format-e', label: 'UX Format E', description: 'Alerts, good moves, performance sections' },
] as const

export function UxFormatTabs() {
  return (
    <div
      className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-gray-200 bg-gray-900 px-3 py-1.5"
      role="tablist"
      aria-label="Compare UX formats"
    >
      <span className="mr-2 hidden shrink-0 text-[11px] font-medium uppercase tracking-wide text-gray-400 sm:inline">
        Compare
      </span>
      {formats.map(({ to, label, description }) => (
        <NavLink
          key={to}
          to={to}
          role="tab"
          className={({ isActive }) =>
            `shrink-0 rounded-md px-3 py-1.5 text-[12px] font-semibold whitespace-nowrap transition-colors ${
              isActive
                ? 'bg-gd-teal text-white'
                : 'text-gray-300 hover:bg-white/10 hover:text-white'
            }`
          }
          title={description}
        >
          {label}
        </NavLink>
      ))}
    </div>
  )
}
