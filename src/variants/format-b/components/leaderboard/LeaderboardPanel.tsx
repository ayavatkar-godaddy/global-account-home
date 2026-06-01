import { Plus } from 'lucide-react'
import type { Venture, VentureId } from '../../types'
import { ventures } from '../../types'
import { RawAssetsDrawer } from './RawAssetsDrawer'
import { VentureRow } from './VentureRow'

type LeaderboardPanelProps = {
  selectedId: VentureId
  onSelect: (id: VentureId) => void
}

export function LeaderboardPanel({ selectedId, onSelect }: LeaderboardPanelProps) {
  return (
    <aside
      className="flex w-[25%] min-w-[240px] max-w-[320px] shrink-0 flex-col border-r border-gray-200 bg-[#F8F9FA] px-4 py-5"
      aria-label="Venture leaderboard"
    >
      <h2 className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
        All Ventures
      </h2>

      <nav className="flex flex-col gap-1" aria-label="Ventures">
        {ventures.map((venture: Venture) => (
          <VentureRow
            key={venture.id}
            venture={venture}
            selected={selectedId === venture.id}
            onSelect={() => onSelect(venture.id)}
          />
        ))}
      </nav>

      <button
        type="button"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 py-2.5 text-[13px] font-semibold text-slate-600 transition-colors hover:border-gd-teal/50 hover:bg-white hover:text-gd-teal"
      >
        <Plus className="h-4 w-4" />
        Start New Venture
      </button>

      <div className="mt-auto">
        <RawAssetsDrawer />
      </div>
    </aside>
  )
}
