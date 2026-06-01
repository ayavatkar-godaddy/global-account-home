import type { LucideIcon } from 'lucide-react'

type ActionFeedRowProps = {
  icon: LucideIcon
  bgClass: string
  iconClass: string
  text: string
  ctaLabel: string
  ctaVariant: 'danger' | 'ghost'
}

export function ActionFeedRow({
  icon: Icon,
  bgClass,
  iconClass,
  text,
  ctaLabel,
  ctaVariant,
}: ActionFeedRowProps) {
  return (
    <article
      className={`flex flex-wrap items-center justify-between gap-4 rounded-xl px-5 py-4 ${bgClass}`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/60 ${iconClass}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <p className="text-[14px] leading-snug text-slate-800">{text}</p>
      </div>
      <button
        type="button"
        className={`shrink-0 rounded-lg px-4 py-2 text-[13px] font-semibold transition-colors ${
          ctaVariant === 'danger'
            ? 'bg-red-600 text-white hover:bg-red-700'
            : 'border-2 border-slate-800/20 bg-transparent text-slate-800 hover:border-slate-800/40 hover:bg-white/50'
        }`}
      >
        {ctaLabel}
      </button>
    </article>
  )
}
