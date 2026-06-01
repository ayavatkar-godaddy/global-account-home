import { Globe, PenTool, Share2 } from 'lucide-react'

const tasks = [
  {
    bg: 'bg-gd-teal-dark',
    icon: Share2,
    text: "Approve today's post for: life coach",
    cta: 'Approve Post',
  },
  {
    bg: 'bg-gd-teal',
    icon: Globe,
    text: 'Website builder: Cat Adoption',
    cta: 'Resume Edit',
  },
  {
    bg: 'bg-emerald-600',
    icon: PenTool,
    text: 'Add a logo for new project: WordPress Site',
    cta: 'Create Logo',
  },
] as const

export function WhatsNextCarousel() {
  return (
    <section aria-labelledby="whats-next-heading">
      <h2
        id="whats-next-heading"
        className="mb-3 text-[15px] font-semibold text-gray-900"
      >
        What&apos;s next across your businesses?
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        {tasks.map(({ bg, icon: Icon, text, cta }) => (
          <article
            key={cta}
            className={`flex min-h-[160px] flex-col justify-between rounded-xl p-5 text-white shadow-md ${bg}`}
          >
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <Icon className="h-6 w-6" strokeWidth={2} />
              </div>
              <p className="text-[14px] font-medium leading-snug">{text}</p>
            </div>
            <button
              type="button"
              className="mt-4 w-fit rounded-lg bg-white px-4 py-2 text-[13px] font-semibold text-gray-900 shadow-sm transition-colors hover:bg-gray-100"
            >
              {cta}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
