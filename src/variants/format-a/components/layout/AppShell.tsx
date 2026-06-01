import { FarLeftRail } from './FarLeftRail'
import { TopNavBar } from './TopNavBar'
import { MainCanvas } from '../main/MainCanvas'

export function AppShell() {
  return (
    <div className="flex h-full overflow-hidden bg-white">
      <FarLeftRail isHomeActive />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopNavBar />
        <MainCanvas />
      </div>
    </div>
  )
}
