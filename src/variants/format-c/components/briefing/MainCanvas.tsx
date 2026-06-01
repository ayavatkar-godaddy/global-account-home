import { BriefingStream } from './BriefingStream'
import { CrossAccountBlocker } from './CrossAccountBlocker'

export function MainCanvas() {
  return (
    <main className="min-w-0 flex-1 overflow-y-auto bg-white">
      <div className="mx-auto max-w-4xl px-8 py-8">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Welcome back, Ambika!
          </h1>
          <p className="mt-1.5 text-[15px] text-slate-500">
            Here is the morning briefing for your business portfolio.
          </p>
        </header>

        <div className="mb-8">
          <CrossAccountBlocker />
        </div>

        <BriefingStream />
      </div>
    </main>
  )
}
