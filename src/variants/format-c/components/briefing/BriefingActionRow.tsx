import type { BriefingAction } from '../../types'

const rowStyles = {
  urgent: 'bg-red-50/80 border-red-100',
  insight: 'bg-blue-50/80 border-blue-100',
  next: 'bg-emerald-50/80 border-emerald-100',
  status: 'bg-gray-50 border-gray-200',
} as const

const labelStyles = {
  urgent: 'text-red-700',
  insight: 'text-blue-700',
  next: 'text-emerald-700',
  status: 'text-gray-600',
} as const

type BriefingActionRowProps = {
  action: BriefingAction
}

export function BriefingActionRow({ action }: BriefingActionRowProps) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-3 ${rowStyles[action.variant]}`}
    >
      <p className="min-w-0 flex-1 text-[13px] leading-snug text-slate-800">
        <span className={`font-bold ${labelStyles[action.variant]}`}>
          {action.label}:
        </span>{' '}
        {action.text}
      </p>
      <button
        type="button"
        className={`shrink-0 rounded-lg px-4 py-1.5 text-[12px] font-semibold transition-colors ${
          action.variant === 'urgent'
            ? 'bg-red-600 text-white hover:bg-red-700'
            : action.variant === 'status' && action.cta === 'Upgrade Early'
              ? 'bg-gd-teal text-white hover:bg-gd-teal-dark'
              : 'border-2 border-slate-700/20 bg-transparent text-slate-800 hover:border-slate-700/35 hover:bg-white/60'
        }`}
      >
        {action.cta}
      </button>
    </div>
  )
}
