import { AlertCircle } from 'lucide-react'

export function CrossAccountBlocker() {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-200/80 bg-amber-50/90 px-5 py-4"
    >
      <p className="flex items-start gap-2.5 text-[14px] leading-snug text-slate-800">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <span>
          Payment failed for <strong>carvercargo.com</strong>. Your domain is
          at risk of expiring today.
        </span>
      </p>
      <button
        type="button"
        className="shrink-0 text-[14px] font-bold text-slate-900 underline decoration-2 underline-offset-2 transition-colors hover:text-gd-teal"
      >
        Fix Now
      </button>
    </div>
  )
}
