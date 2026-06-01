import { ventureBriefings } from '../../types'
import { VentureBriefingBlock } from './VentureBriefingBlock'

export function BriefingStream() {
  return (
    <section aria-labelledby="briefing-stream-heading">
      <h2 id="briefing-stream-heading" className="sr-only">
        All-up venture briefing stream
      </h2>
      <div>
        {ventureBriefings.map((briefing) => (
          <VentureBriefingBlock key={briefing.id} briefing={briefing} />
        ))}
      </div>
    </section>
  )
}
