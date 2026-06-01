import { useState } from 'react'
import type { VentureId } from '../../types'
import { ventures } from '../../types'
import { ActionFeedPanel } from '../feed/ActionFeedPanel'
import { LeaderboardPanel } from '../leaderboard/LeaderboardPanel'
import { GlobalHeader } from './GlobalHeader'

export function FormatBShell() {
  const [selectedId, setSelectedId] = useState<VentureId>('life-coach')
  const activeVenture =
    ventures.find((v) => v.id === selectedId) ?? ventures[0]

  return (
    <div className="flex h-full flex-col overflow-hidden bg-white">
      <GlobalHeader />
      <div className="flex min-h-0 flex-1">
        <LeaderboardPanel
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
        <ActionFeedPanel activeVenture={activeVenture} />
      </div>
    </div>
  )
}
