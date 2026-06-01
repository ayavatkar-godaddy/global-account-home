import { Layout, Mail } from 'lucide-react'
import { MiniTrendLine } from '../ui/MiniTrendLine'

function CardShell({
  children,
  footer,
}: {
  children: React.ReactNode
  footer: React.ReactNode
}) {
  return (
    <article className="flex flex-col rounded-xl border border-gray-200/90 bg-white p-4 shadow-sm">
      {children}
      <div className="mt-auto pt-3">{footer}</div>
    </article>
  )
}

function TealButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="w-full rounded-lg bg-gd-teal py-2 text-[13px] font-semibold text-white transition-colors hover:bg-gd-teal-dark"
    >
      {children}
    </button>
  )
}

export function VenturesGlance() {
  return (
    <section aria-labelledby="projects-heading">
      <h2
        id="projects-heading"
        className="mb-3 text-[15px] font-semibold text-gray-900"
      >
        Your Projects
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <CardShell
          footer={<TealButton>Go to Dashboard</TealButton>}
        >
          <div className="mb-3 flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-xl">
              🐱
            </div>
            <div className="min-w-0">
              <h3 className="text-[14px] font-semibold text-gray-900">
                Ambika&apos;s Cat Adoption
              </h3>
              <p className="text-[12px] text-gray-500">carvercargo.com</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] text-gray-700">
              Traffic: <span className="font-semibold">120</span>{' '}
              <span className="font-medium text-gd-teal">(+5%)</span>
            </p>
            <MiniTrendLine />
          </div>
        </CardShell>

        <CardShell
          footer={
            <button
              type="button"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 text-[13px] font-semibold text-gray-700 hover:bg-gray-100"
            >
              Go to Dashboard
            </button>
          }
        >
          <div className="mb-3 flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-venture-purple/15 text-[11px] font-bold text-venture-purple">
              LC
            </div>
            <div className="min-w-0">
              <h3 className="text-[14px] font-semibold text-gray-900">
                life coach
              </h3>
              <p className="text-[12px] text-gray-500">tugaskait.com</p>
            </div>
          </div>
          <p className="mb-3 text-[12px] text-gray-700">
            Conversations: <span className="font-semibold">6</span>{' '}
            <span className="font-medium text-gd-teal">(+1)</span>
          </p>
          <div className="flex items-center justify-between gap-2 rounded-md border border-red-300 bg-red-50 px-3 py-2.5">
            <p className="flex items-center gap-1.5 text-[11px] font-bold text-red-700">
              <Mail className="h-3.5 w-3.5 shrink-0" />
              Email Expired Alert
            </p>
            <button
              type="button"
              className="shrink-0 rounded-md bg-red-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-red-700"
            >
              Renew
            </button>
          </div>
        </CardShell>

        <CardShell footer={<TealButton>Go to Dashboard</TealButton>}>
          <div className="mb-3 flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Layout className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-[14px] font-semibold text-gray-900">
                WordPress Site
              </h3>
              <p className="text-[12px] text-gray-500">mysite.wp.godaddy.com</p>
            </div>
          </div>
          <p className="text-[12px] text-gray-600">
            <span className="mr-1.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-800">
              Trial
            </span>
            14 days left · 847 visits · 3 plugins active
          </p>
        </CardShell>
      </div>
    </section>
  )
}
