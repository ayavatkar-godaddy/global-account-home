import { AlertTriangle } from 'lucide-react'

export function UrgentBanner() {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-alert-banner px-4 py-3 text-[13px] text-gd-teal-dark"
    >
      <p className="flex items-center gap-2 font-medium">
        <AlertTriangle className="h-4 w-4 shrink-0" strokeWidth={2} />
        <span>
          <span className="font-semibold">Alert:</span> 1 domain renewal is
          failing due to a payment issue.
        </span>
      </p>
      <button
        type="button"
        className="font-bold text-gd-teal-dark underline decoration-2 underline-offset-2 transition-colors hover:text-gd-teal"
      >
        Fix Now
      </button>
    </div>
  )
}
