import { useMemo, useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  Aperture,
  Clock,
  CreditCard,
  Eye,
  EyeOff,
  Globe,
  MailX,
  MessageSquare,
  MoreHorizontal,
  Plus,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  UserCircle,
  type LucideIcon,
} from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────────────────────

type DockVentureId = 'ac' | 'lc' | 'gd'

type BadgeVariant = 'neutral' | 'danger' | 'live'

type ProjectRow = {
  id: string
  avatarColor: string
  initials: string
  name: string
  domain: string
  badge: string
  badgeVariant: BadgeVariant
}

type ActionVariant = 'urgent' | 'insight' | 'next'

type BriefingAction = {
  id: string
  variant: ActionVariant
  icon: LucideIcon
  title: string
  description: string
  recency?: string
  aiConfidence?: number
  aiReason?: string
  cta: string
  ctaFilled?: boolean
}

type VentureBriefing = {
  id: string
  avatarColor: string
  initials: string
  name: string
  domain: string
  freshness: 'now' | 'stale'
  briefing: string
  collapsible?: boolean
  actions: BriefingAction[]
}

// ─── Data ────────────────────────────────────────────────────────────────────

const DOCK_VENTURES: { id: DockVentureId; label: string; color: string; notify?: boolean }[] = [
  { id: 'ac', label: 'AC', color: '#C88A1A', notify: true },
  { id: 'lc', label: 'LC', color: '#6B4FA8', notify: true },
  { id: 'gd', label: 'GD', color: '#C87A3A' },
]

const ALL_PROJECTS: ProjectRow[] = [
  { id: '1', avatarColor: '#C87A3A', initials: '5', name: 'Unnamed project', domain: '577f92fa-5cc8-4973-a7b5-7e1...', badge: 'Not set up', badgeVariant: 'neutral' },
  { id: '2', avatarColor: '#1D9E75', initials: 'AT', name: 'ambika the accountant', domain: 'site-vu0q3ckzn.godaddysit...', badge: 'Not set up', badgeVariant: 'neutral' },
  { id: '3', avatarColor: '#C88A1A', initials: 'AC', name: "Ambika's Cat Adoption", domain: 'carvercargo.com', badge: 'Billing issue', badgeVariant: 'danger' },
  { id: '4', avatarColor: '#185FA5', initials: 'CP', name: 'Custom Paints', domain: '1fc7b694-12ef-4d0a-9623-b...', badge: 'Not set up', badgeVariant: 'neutral' },
  { id: '5', avatarColor: '#C87A3A', initials: 'FL', name: 'fa la la', domain: '25851be2-4adf-4d77-8795-2...', badge: 'Not set up', badgeVariant: 'neutral' },
  { id: '6', avatarColor: '#C87A3A', initials: 'GD', name: 'Go Daddy Software', domain: 'd063fccb-0517-40ee-aa70-d...', badge: 'Not set up', badgeVariant: 'neutral' },
  { id: '7', avatarColor: '#1D9E75', initials: 'GD', name: 'Go Daddy Software', domain: 'adamovich.org', badge: 'Live', badgeVariant: 'live' },
  { id: '8', avatarColor: '#6B4FA8', initials: 'LC', name: 'life coach', domain: 'tugaskait.com', badge: 'Email expired', badgeVariant: 'danger' },
]

const VENTURE_BRIEFINGS: VentureBriefing[] = [
  {
    id: 'life-coach',
    avatarColor: '#6B4FA8',
    initials: 'LC',
    name: 'life coach',
    domain: 'tugaskait.com',
    freshness: 'now',
    briefing:
      "Strong engagement this week — 6 new conversations. But communication is blocked: your domain email has expired and customers can't reach you.",
    actions: [
      { id: 'lc-1', variant: 'urgent', icon: MailX, title: "Email expired — customers can't reach you", description: 'tugaskait.com email stopped working 2 days ago.', recency: '2 days ago', cta: 'Renew', ctaFilled: true },
      { id: 'lc-2', variant: 'insight', icon: MessageSquare, title: '6 leads waiting in inbox', description: 'Replying within 2 hrs boosts booking rate by 30%.', recency: 'Last lead: 3 hrs ago', cta: 'Open inbox' },
      { id: 'lc-3', variant: 'next', icon: Sparkles, title: 'AI social post ready to review', description: "Generated based on your last 3 posts and today's audience.", aiConfidence: 3, aiReason: 'your posting history and audience engagement patterns from the last 7 days', cta: 'Review' },
    ],
  },
  {
    id: 'cat-adoption',
    avatarColor: '#C88A1A',
    initials: 'AC',
    name: "Ambika's Cat Adoption",
    domain: 'carvercargo.com',
    freshness: 'now',
    briefing:
      'Traffic spiked 5% today — 120 unique visitors. Site is healthy but the billing failure puts the domain at risk of going offline.',
    actions: [
      { id: 'ac-1', variant: 'urgent', icon: CreditCard, title: 'Billing failure — domain at risk', description: 'carvercargo.com may go offline if not resolved today.', recency: 'Failed today', cta: 'Fix billing', ctaFilled: true },
      { id: 'ac-2', variant: 'next', icon: Sparkles, title: "AI post timed to today's traffic spike", description: "Post now to reach visitors while they're engaged.", aiConfidence: 4, aiReason: "today's 5% traffic spike and peak visitor activity window", cta: 'View post' },
    ],
  },
  {
    id: 'wordpress',
    avatarColor: '#185FA5',
    initials: 'WP',
    name: 'WordPress Site',
    domain: 'mysite.wp.godaddy.com',
    freshness: 'stale',
    collapsible: true,
    briefing:
      'Setup underway with 3 plugins installed. 14 days left on your trial. Traffic is minimal (847 visits) while you finish content.',
    actions: [
      { id: 'wp-1', variant: 'next', icon: Globe, title: 'Add a custom domain to look professional', description: 'Sites with custom domains convert 2× better than subdomains.', aiConfidence: 2, aiReason: 'industry benchmarks for custom domains vs. subdomains', cta: 'Search domains' },
      { id: 'wp-2', variant: 'insight', icon: Clock, title: 'Trial ends in 14 days', description: 'Upgrade now to lock in current pricing.', recency: 'Expires June 12', cta: 'Upgrade' },
    ],
  },
]

const SNAPSHOT_METRICS = [
  { label: 'Total visitors', value: '2,367', delta: '+8% vs yesterday', deltaColor: 'text-[#3B6D11]' },
  { label: 'Open leads', value: '6', delta: '+1 this week', deltaColor: 'text-[#3B6D11]' },
  { label: 'Issues needing action', value: '2', delta: 'Across 2 ventures', deltaColor: 'text-[#A32D2D]' },
] as const

// ─── Helpers ─────────────────────────────────────────────────────────────────

function badgeClasses(variant: BadgeVariant) {
  switch (variant) {
    case 'danger':
      return 'bg-[#3a1a1a] text-[#f09595]'
    case 'live':
      return 'bg-[#1a2e1a] text-[#5DCAA5]'
    default:
      return 'border border-[#444] bg-[#2e2e2e] text-[#666666]'
  }
}

function actionIconStyles(variant: ActionVariant) {
  switch (variant) {
    case 'urgent':
      return { wrap: 'bg-[#FCEBEB]', icon: 'text-[#A32D2D]' }
    case 'insight':
      return { wrap: 'bg-[#E6F1FB]', icon: 'text-[#185FA5]' }
    default:
      return { wrap: 'bg-[#EAF3DE]', icon: 'text-[#3B6D11]' }
  }
}

function AiConfidenceDots({ filled }: { filled: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[10px] text-gray-500">AI confidence</span>
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: i < filled ? '#1D9E75' : '#e5e7eb' }}
          />
        ))}
      </div>
    </div>
  )
}

// ─── Sub-components ──────────────────────────────────────────────────────────

type ActionRowProps = { action: BriefingAction }

function ActionRow({ action }: ActionRowProps) {
  const styles = actionIconStyles(action.variant)
  const Icon = action.icon

  return (
    <div className="flex gap-2.5 border-b border-black/[0.12] px-3.5 py-2.5 last:border-b-0">
      <div className={`flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-md ${styles.wrap}`}>
        <Icon className={`h-[13px] w-[13px] ${styles.icon}`} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-medium text-[#111111]">{action.title}</p>
        <p className="text-[11px] leading-snug text-gray-500">{action.description}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          {action.recency && (
            <span className="text-[10px] text-gray-500">{action.recency}</span>
          )}
          {action.aiConfidence !== undefined && (
            <AiConfidenceDots filled={action.aiConfidence} />
          )}
          {action.aiReason && (
            <button
              type="button"
              className="rounded-full border border-black/[0.12] px-1.5 py-0.5 text-[10px] text-gray-600 hover:bg-gray-50"
              title={`This recommendation is based on ${action.aiReason}.`}
              onClick={() =>
                console.log(
                  `This recommendation is based on ${action.aiReason}.`,
                )
              }
            >
              Why this? ↗
            </button>
          )}
        </div>
      </div>
      <button
        type="button"
        className={`shrink-0 self-center rounded-lg px-3 py-1.5 text-[11px] font-medium ${
          action.ctaFilled
            ? 'bg-[#E24B4A] text-white hover:bg-[#c93d3c]'
            : 'border border-black/[0.12] bg-transparent text-[#111111] hover:bg-gray-50'
        }`}
      >
        {action.cta}
      </button>
    </div>
  )
}

type VentureBriefingBlockProps = {
  briefing: VentureBriefing
  expanded: boolean
  onToggleExpand?: () => void
}

function VentureBriefingBlock({
  briefing,
  expanded,
  onToggleExpand,
}: VentureBriefingBlockProps) {
  const isCollapsed = briefing.collapsible && !expanded

  return (
    <article className="overflow-hidden rounded-xl border border-black/[0.12] bg-white">
      <header className="flex items-center gap-2.5 border-b border-black/[0.12] px-3.5 py-2.5">
        <div
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-medium text-white"
          style={{ background: briefing.avatarColor }}
        >
          {briefing.initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-medium text-[#111111]">{briefing.name}</p>
          <p className="truncate text-[11px] text-gray-500">{briefing.domain}</p>
        </div>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] ${
            briefing.freshness === 'now'
              ? 'bg-[#E1F5EE] text-[#085041]'
              : 'border border-black/[0.12] bg-gray-100 text-gray-500'
          }`}
        >
          {briefing.freshness === 'now' ? 'Updated now' : 'No change since yesterday'}
        </span>
      </header>

      {isCollapsed ? (
        <button
          type="button"
          onClick={onToggleExpand}
          className="flex w-full items-center gap-2 bg-gray-50 px-3.5 py-2.5 text-left text-[12px] text-gray-500 hover:bg-gray-100"
        >
          <EyeOff className="h-4 w-4 shrink-0" />
          No new activity — briefing collapsed. Tap to expand.
        </button>
      ) : (
        <>
          {briefing.collapsible ? (
            <button
              type="button"
              onClick={onToggleExpand}
              className="flex w-full items-center gap-2 border-b border-black/[0.12] bg-gray-50/50 px-3.5 py-2 text-left text-[11px] text-gray-500 hover:bg-gray-50"
            >
              <Eye className="h-3.5 w-3.5" />
              Collapse briefing
            </button>
          ) : null}
          <p className="border-b border-black/[0.12] px-3.5 py-2.5 text-[12px] leading-[1.65] text-gray-500">
            {briefing.briefing}
          </p>
        </>
      )}

      {!isCollapsed &&
        briefing.actions.map((action) => (
          <ActionRow key={action.id} action={action} />
        ))}
    </article>
  )
}

function AlertBanner() {
  return (
    <div
      role="alert"
      className="mb-5 flex items-center gap-2.5 rounded-lg border border-[#F7C1C1] bg-[#FCEBEB] px-3.5 py-2.5"
    >
      <AlertCircle className="h-4 w-4 shrink-0 text-[#A32D2D]" />
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-medium text-[#791F1F]">
          Payment failed for carvercargo.com
        </p>
        <p className="text-[12px] text-[#791F1F]">Domain at risk of expiring today.</p>
      </div>
      <button
        type="button"
        className="shrink-0 rounded-lg border border-[#F09595] px-2.5 py-1 text-[11px] text-[#A32D2D] hover:bg-[#fae0e0]"
      >
        Fix now
      </button>
    </div>
  )
}

function SnapshotGrid() {
  return (
    <div className="mb-5 grid grid-cols-3 gap-2.5">
      {SNAPSHOT_METRICS.map(({ label, value, delta, deltaColor }) => (
        <div key={label} className="rounded-lg bg-gray-100 px-3.5 py-3">
          <p className="text-[10px] text-gray-500">{label}</p>
          <p className="text-[20px] font-medium text-[#111111]">{value}</p>
          <p className={`text-[11px] ${deltaColor}`}>{delta}</p>
        </div>
      ))}
    </div>
  )
}

type MainContentProps = {
  wpBriefingExpanded: boolean
  onToggleWpBriefing: () => void
}

function MainContent({ wpBriefingExpanded, onToggleWpBriefing }: MainContentProps) {
  return (
    <main className="min-w-0 flex-1 overflow-y-auto bg-white px-6 py-5">
      <h1 className="text-[15px] font-medium text-[#111111]">Welcome back, Ambika!</h1>
      <p className="mb-4 text-[12px] text-gray-500">
        Your portfolio at a glance — click a venture in the left rail to dive in.
      </p>

      <AlertBanner />
      <SnapshotGrid />

      <h2 className="mb-3 text-[14px] font-medium text-[#111111]">Your project briefings</h2>
      <div className="flex flex-col gap-3">
        {VENTURE_BRIEFINGS.map((briefing) => (
          <VentureBriefingBlock
            key={briefing.id}
            briefing={briefing}
            expanded={briefing.collapsible ? wpBriefingExpanded : true}
            onToggleExpand={briefing.collapsible ? onToggleWpBriefing : undefined}
          />
        ))}
      </div>
    </main>
  )
}

type TopBarProps = { className?: string }

function TopBar({ className = '' }: TopBarProps) {
  return (
    <header
      className={`flex h-11 shrink-0 items-center gap-4 border-b border-black/[0.12] bg-white px-4 ${className}`}
    >
      <span className="shrink-0 text-[13px] font-medium text-[#111111]">GoDaddy</span>
      <div className="flex min-w-0 flex-1 justify-center">
        <div className="flex w-full max-w-xl overflow-hidden rounded-full border border-black/[0.12]">
          <div className="flex min-w-0 flex-1 items-center gap-2 px-3">
            <Search className="h-3.5 w-3.5 shrink-0 text-gray-400" />
            <input
              type="search"
              placeholder="Search domains, ventures, and assets..."
              className="min-w-0 flex-1 border-0 bg-transparent py-2 text-[13px] text-[#111111] outline-none placeholder:text-gray-400"
              aria-label="Search"
            />
          </div>
          <button
            type="button"
            className="flex shrink-0 items-center justify-center px-3 text-white"
            style={{ background: '#1D9E75' }}
            aria-label="Submit search"
          >
            <ArrowRight className="h-[15px] w-[15px]" />
          </button>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3 text-gray-500">
        <button type="button" aria-label="Shopping cart">
          <ShoppingCart className="h-[18px] w-[18px]" />
        </button>
        <button type="button" aria-label="Profile">
          <UserCircle className="h-[18px] w-[18px]" />
        </button>
      </div>
    </header>
  )
}

type IconDockProps = {
  activeDockVenture: DockVentureId | null
  projectsPanelOpen: boolean
  onSelectVenture: (id: DockVentureId) => void
  onToggleProjectsPanel: () => void
}

function IconDock({
  activeDockVenture,
  projectsPanelOpen,
  onSelectVenture,
  onToggleProjectsPanel,
}: IconDockProps) {
  return (
    <aside
      className="flex w-[68px] shrink-0 flex-col items-center gap-2.5 py-4 pb-3"
      style={{ background: '#252525' }}
      aria-label="Venture dock"
    >
      <Aperture className="h-[22px] w-[22px] text-white" strokeWidth={1.75} />

      <div className="h-px w-9 bg-[#444444]" />

      <nav className="flex flex-col gap-2.5" aria-label="Ventures">
        {DOCK_VENTURES.map(({ id, label, color, notify }) => (
          <button
            key={id}
            type="button"
            onClick={() => onSelectVenture(id)}
            className={`relative flex h-[46px] w-[46px] items-center justify-center rounded-[14px] text-sm font-medium text-white transition-opacity hover:opacity-85 ${
              activeDockVenture === id ? 'border-2 border-white' : 'border-2 border-transparent'
            }`}
            style={{ background: color }}
            aria-label={`Venture ${label}`}
            aria-pressed={activeDockVenture === id}
          >
            {label}
            {notify && (
              <span
                className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border-2 border-[#252525]"
                style={{ background: '#E24B4A' }}
              />
            )}
          </button>
        ))}

        <button
          type="button"
          onClick={onToggleProjectsPanel}
          className={`flex h-[46px] w-[46px] items-center justify-center rounded-[14px] transition-opacity hover:opacity-85 ${
            projectsPanelOpen ? 'border-2 border-white' : 'border-2 border-transparent'
          }`}
          style={{ background: '#3A3A3A' }}
          aria-label="All projects"
          aria-expanded={projectsPanelOpen}
        >
          <MoreHorizontal className="h-5 w-5 text-[#bbbbbb]" />
        </button>
      </nav>

      <div className="mt-auto h-px w-9 bg-[#444444]" />
    </aside>
  )
}

type AllProjectsPanelProps = {
  open: boolean
  searchQuery: string
  onSearchChange: (q: string) => void
}

function AllProjectsPanel({ open, searchQuery, onSearchChange }: AllProjectsPanelProps) {
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return ALL_PROJECTS
    return ALL_PROJECTS.filter((p) => p.name.toLowerCase().includes(q))
  }, [searchQuery])

  return (
    <aside
      className="shrink-0 overflow-hidden border-r border-[#333333] transition-[width] duration-[220ms] ease-in-out"
      style={{
        width: open ? 260 : 0,
        background: '#1a1a1a',
      }}
      aria-hidden={!open}
      aria-label="All projects"
    >
      <div className="flex h-full w-[260px] flex-col">
        <div className="flex items-center justify-between px-4 pb-2 pt-4">
          <span className="text-[15px] font-medium text-white">All projects</span>
          <div className="flex items-center gap-2 text-[#888888]">
            <SlidersHorizontal className="h-[18px] w-[18px]" />
            <Search className="h-[18px] w-[18px]" />
          </div>
        </div>

        <div className="mx-3 mb-2 flex items-center gap-2 rounded-lg px-2.5 py-1.5" style={{ background: '#2e2e2e' }}>
          <Search className="h-[13px] w-[13px] shrink-0 text-[#666666]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter projects..."
            className="min-w-0 flex-1 border-0 bg-transparent text-[12px] text-[#cccccc] outline-none placeholder:text-[#555555]"
            aria-label="Filter projects"
          />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => console.log(`Selected venture: ${project.name}`)}
              className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left hover:bg-[#2a2a2a]"
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[13px] font-medium text-white"
                style={{ background: project.avatarColor }}
              >
                {project.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] text-white">{project.name}</p>
                <p className="truncate text-[11px] text-[#888888]">{project.domain}</p>
              </div>
              <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] ${badgeClasses(project.badgeVariant)}`}>
                {project.badge}
              </span>
            </button>
          ))}
        </div>

        <div className="border-t border-[#333333] p-3">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#444444] bg-transparent py-2 text-[13px] text-[#777777] hover:border-[#666666] hover:text-[#aaaaaa]"
          >
            <Plus className="h-4 w-4" />
            Start a new venture
          </button>
        </div>
      </div>
    </aside>
  )
}

// ─── Root ────────────────────────────────────────────────────────────────────

export function GlobalAccountHome() {
  const [projectsPanelOpen, setProjectsPanelOpen] = useState(false)
  const [activeDockVenture, setActiveDockVenture] = useState<DockVentureId | null>('lc')
  const [wpBriefingExpanded, setWpBriefingExpanded] = useState(false)
  const [projectsSearchQuery, setProjectsSearchQuery] = useState('')

  const handleSelectVenture = (id: DockVentureId) => {
    setActiveDockVenture(id)
    setProjectsPanelOpen(false)
    console.log(`Selected dock venture: ${id}`)
  }

  const handleToggleProjectsPanel = () => {
    setProjectsPanelOpen((open) => !open)
  }

  return (
    <div className="flex h-full min-h-0 w-full overflow-hidden bg-white">
      <IconDock
        activeDockVenture={activeDockVenture}
        projectsPanelOpen={projectsPanelOpen}
        onSelectVenture={handleSelectVenture}
        onToggleProjectsPanel={handleToggleProjectsPanel}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <div className="flex min-h-0 flex-1">
          <AllProjectsPanel
            open={projectsPanelOpen}
            searchQuery={projectsSearchQuery}
            onSearchChange={setProjectsSearchQuery}
          />
          <MainContent
            wpBriefingExpanded={wpBriefingExpanded}
            onToggleWpBriefing={() => setWpBriefingExpanded((v) => !v)}
          />
        </div>
      </div>
    </div>
  )
}
