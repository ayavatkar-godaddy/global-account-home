import type { Venture } from '../../types'

type VentureRowProps = {
  venture: Venture
  selected: boolean
  onSelect: () => void
}

export function VentureRow({ venture, selected, onSelect }: VentureRowProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center gap-3 rounded-lg border px-3 py-3 text-left transition-all ${
        selected
          ? 'border-gd-teal/30 border-l-[3px] border-l-gd-teal bg-white shadow-sm'
          : 'border-transparent border-l-[3px] border-l-transparent bg-transparent hover:bg-white/80'
      }`}
      aria-pressed={selected}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-semibold text-slate-900">
          {venture.name}
        </p>
        <p className="truncate text-[12px] text-slate-500">{venture.metric}</p>
      </div>
      {venture.badge && (
        <span className="shrink-0 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-600">
          {venture.badge}
        </span>
      )}
    </button>
  )
}
