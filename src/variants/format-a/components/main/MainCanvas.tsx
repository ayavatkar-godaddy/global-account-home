import { ProductsDrawer } from './ProductsDrawer'
import { UrgentBanner } from './UrgentBanner'
import { VenturesGlance } from './VenturesGlance'
import { WhatsNextCarousel } from './WhatsNextCarousel'

export function MainCanvas() {
  return (
    <main className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#fafafa]">
      <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-6">
        <h1 className="mb-5 text-xl font-semibold tracking-tight text-gray-900">
          Welcome back, Ambika!
        </h1>

        <div className="space-y-8">
          <UrgentBanner />
          <VenturesGlance />
          <WhatsNextCarousel />
        </div>

        <ProductsDrawer />
      </div>
    </main>
  )
}
