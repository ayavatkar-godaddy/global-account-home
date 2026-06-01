import { Sparkles } from 'lucide-react'

type ExecutiveBriefingProps = {
  ventureName: string
  summary: string
}

export function ExecutiveBriefing({
  ventureName,
  summary,
}: ExecutiveBriefingProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-slate-50 to-white p-5 shadow-sm">
      <div className="mb-2 flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-gd-teal" />
        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
          Executive briefing · {ventureName}
        </p>
      </div>
      <p className="text-[15px] leading-relaxed text-slate-700">{summary}</p>
    </div>
  )
}
