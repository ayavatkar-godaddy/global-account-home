import { MailWarning, Sparkles, TrendingUp } from 'lucide-react'
import { ActionFeedRow } from './ActionFeedRow'

export function TodaysActionFeed() {
  return (
    <section aria-labelledby="action-feed-heading">
      <h2
        id="action-feed-heading"
        className="mb-3 text-[13px] font-bold uppercase tracking-wide text-slate-500"
      >
        Today&apos;s action feed
      </h2>
      <div className="flex flex-col gap-3">
        <ActionFeedRow
          icon={MailWarning}
          bgClass="bg-pink-50 border border-pink-100"
          iconClass="text-red-600"
          text="[ ! ] Action Required: Your custom email expired 2 days ago. Customers can no longer contact tugaskait.com."
          ctaLabel="Renew Now"
          ctaVariant="danger"
        />
        <ActionFeedRow
          icon={TrendingUp}
          bgClass="bg-blue-50 border border-blue-100"
          iconClass="text-blue-600"
          text="[📈] Performance Insight: You have 6 active leads waiting in your inbox. Answering them within 2 hours boosts conversion by 30%."
          ctaLabel="Open Inbox"
          ctaVariant="ghost"
        />
        <ActionFeedRow
          icon={Sparkles}
          bgClass="bg-emerald-50 border border-emerald-100"
          iconClass="text-emerald-600"
          text="[✨] Recommended Next Step: Your AI-generated social post is tailored and ready for today's audience."
          ctaLabel="Review Post"
          ctaVariant="ghost"
        />
      </div>
    </section>
  )
}
