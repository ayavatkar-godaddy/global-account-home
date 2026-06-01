import type { VentureBriefing } from '../../types'
import { BriefingActionRow } from './BriefingActionRow'

type VentureBriefingBlockProps = {
  briefing: VentureBriefing
}

export function VentureBriefingBlock({ briefing }: VentureBriefingBlockProps) {
  return (
    <article className="border-b border-gray-200 py-8 last:border-b-0">
      <header className="mb-4">
        <h2 className="text-[17px] font-semibold text-slate-900">
          {briefing.title}
        </h2>
        <p className="text-[13px] text-slate-500">{briefing.domain}</p>
      </header>

      <blockquote className="mb-5 border-l-[3px] border-gd-teal/40 pl-4 text-[15px] leading-relaxed text-slate-700">
        {briefing.narrative}
      </blockquote>

      <div className="flex flex-col gap-2.5">
        {briefing.actions.map((action) => (
          <BriefingActionRow key={action.cta} action={action} />
        ))}
      </div>
    </article>
  )
}
