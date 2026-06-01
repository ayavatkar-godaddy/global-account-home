export type ActionRowVariant = 'urgent' | 'insight' | 'next' | 'status'

export type BriefingAction = {
  label: string
  text: string
  cta: string
  variant: ActionRowVariant
}

export type VentureBriefing = {
  id: string
  title: string
  domain: string
  narrative: string
  actions: BriefingAction[]
}

export const ventureBriefings: VentureBriefing[] = [
  {
    id: 'life-coach',
    title: 'life coach',
    domain: 'tugaskait.com',
    narrative:
      'Your coaching practice is seeing strong engagement with 6 new active conversations this week. However, communication is stalled because your domain email has expired.',
    actions: [
      {
        variant: 'urgent',
        label: '[ ! ] CRITICAL',
        text: 'Email expired 2 days ago. Customers can\'t reach you.',
        cta: 'Renew',
      },
      {
        variant: 'insight',
        label: '[📈] INSIGHT',
        text: '6 active leads are waiting. Reply now to book them.',
        cta: 'Open Inbox',
      },
    ],
  },
  {
    id: 'cat-adoption',
    title: "Ambika's Cat Adoption",
    domain: 'carvercargo.com',
    narrative:
      'Traffic spiked by 5% today with 120 unique visitors tracking your adoption updates. The site is performing well, but billing must be resolved to keep the domain live.',
    actions: [
      {
        variant: 'urgent',
        label: '[ ! ] CRITICAL',
        text: 'Resolve the master billing issue to avoid downtime.',
        cta: 'Fix',
      },
      {
        variant: 'next',
        label: '[✨] NEXT STEP',
        text: 'Your AI-generated social post is ready to publish.',
        cta: 'View Post',
      },
    ],
  },
  {
    id: 'wordpress',
    title: 'WordPress Site',
    domain: 'mysite.wp.godaddy.com',
    narrative:
      'Your store setup is safely underway with 3 active plugins installed, and you have 14 days left on your premium trial. Traffic is minimal (847 visits) as you finish drafting content.',
    actions: [
      {
        variant: 'status',
        label: '[✓] STATUS',
        text: 'Trial active. 14 days remaining.',
        cta: 'Upgrade Early',
      },
      {
        variant: 'next',
        label: '[✨] NEXT STEP',
        text: 'Add a custom domain to look more professional.',
        cta: 'Search Domains',
      },
    ],
  },
]
