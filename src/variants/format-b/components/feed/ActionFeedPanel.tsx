import type { Venture } from '../../types'
import { CrossAccountBlocker } from './CrossAccountBlocker'
import { ExecutiveBriefing } from './ExecutiveBriefing'
import { TodaysActionFeed } from './TodaysActionFeed'

type ActionFeedPanelProps = {
  activeVenture: Venture
}

export function ActionFeedPanel({ activeVenture }: ActionFeedPanelProps) {
  return (
    <main className="min-w-0 flex-1 overflow-y-auto bg-white px-8 py-7">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Welcome back, Ambika!
        </h1>
        <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-slate-500">
          Select a venture on the left for a deep dive, or view your
          cross-account timeline below.
        </p>
      </header>

      <div className="space-y-6">
        <CrossAccountBlocker />
        <ExecutiveBriefing
          ventureName={activeVenture.name}
          summary={activeVenture.briefing}
        />
        <TodaysActionFeed />
      </div>
    </main>
  )
}
