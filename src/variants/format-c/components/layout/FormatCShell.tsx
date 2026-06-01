import { MainCanvas } from '../briefing/MainCanvas'
import { LeftNavRail } from '../nav/LeftNavRail'
import { GlobalHeader } from './GlobalHeader'

export function FormatCShell() {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-white">
      <GlobalHeader />
      <div className="flex min-h-0 flex-1">
        <LeftNavRail />
        <MainCanvas />
      </div>
    </div>
  )
}
