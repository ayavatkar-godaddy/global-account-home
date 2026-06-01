export type VentureId = 'life-coach' | 'cat-adoption' | 'wordpress'

export type Venture = {
  id: VentureId
  name: string
  metric: string
  badge?: string
  briefing: string
}

export const ventures: Venture[] = [
  {
    id: 'life-coach',
    name: 'life coach',
    metric: '6 Conversations',
    badge: '[!] Expired',
    briefing:
      'Your business is seeing strong engagement with 6 new conversations this week. However, communication is stalled because your domain email has expired.',
  },
  {
    id: 'cat-adoption',
    name: "Ambika's Cat Adoption",
    metric: '120 Traffic',
    badge: '[!] Billing',
    briefing:
      'Traffic to carvercargo.com is up 5% this week with 120 visits. Resolve the billing issue on your domain renewal to avoid service interruption.',
  },
  {
    id: 'wordpress',
    name: 'WordPress Site',
    metric: 'Trial: 14 days left',
    briefing:
      'Your WordPress trial has 14 days remaining. You have 2 pages published and 847 visits so far — add a logo and connect a custom domain before trial ends.',
  },
]
