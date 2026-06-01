import { useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import {
  AlertCircle,
  ArrowRight,
  BarChart2,
  ChevronDown,
  ChevronRight,
  Clock,
  PartyPopper,
  EyeOff,
  Globe,
  MessageSquare,
  Minus,
  MoreHorizontal,
  MoreVertical,
  Orbit,
  Plus,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  UserCircle,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────────────────────

type DockVentureId = 'ac' | 'lc' | 'gd'

type BadgeVariant = 'neutral' | 'danger' | 'live' | 'setup'

type ProjectRow = {
  id: string
  avatarColor: string
  initials: string
  name: string
  domain: string
  badge: string
  badgeVariant: BadgeVariant
}

type VentureChipData = {
  initials: string
  avatarColor: string
  name: string
  domain: string
}

type AlertItem = {
  id: string
  title: string
  venture: VentureChipData
  cta: string
}

type MoveItem = {
  id: string
  icon: LucideIcon
  iconVariant: 'blue' | 'green'
  label: string
  venture: VentureChipData
  recency?: string
  effort: 'quick' | 'medium'
  cta: string
}

type PerfVenture = {
  id: string
  avatarColor: string
  initials: string
  name: string
  statLabel: string
  statValue: string
  status: 'action' | 'setup' | 'healthy'
  statusLabel: string
}

// ─── Static data ─────────────────────────────────────────────────────────────

const DOCK_VENTURES: {
  id: DockVentureId
  label: string
  color: string
  notify?: boolean
}[] = [
  { id: 'ac', label: 'AC', color: '#C88A1A', notify: true },
  { id: 'lc', label: 'LC', color: '#6B4FA8', notify: true },
  { id: 'gd', label: 'GD', color: '#C87A3A' },
]

const ALL_PROJECTS: ProjectRow[] = [
  { id: 'ac', avatarColor: '#C88A1A', initials: 'AC', name: "Ambika's Cat Adoption", domain: 'carvercargo.com', badge: 'Billing issue', badgeVariant: 'danger' },
  { id: 'lc', avatarColor: '#6B4FA8', initials: 'LC', name: 'life coach', domain: 'tugaskait.com', badge: 'Email expired', badgeVariant: 'danger' },
  { id: 'wp', avatarColor: '#185FA5', initials: 'WP', name: 'WordPress Site', domain: 'mysite.wp.godaddy.com', badge: 'In setup', badgeVariant: 'setup' },
  { id: 'gd', avatarColor: '#1D9E75', initials: 'GD', name: 'Go Daddy Software', domain: 'adamovich.org', badge: 'Live', badgeVariant: 'live' },
  { id: 'at', avatarColor: '#1D9E75', initials: 'AT', name: 'ambika the accountant', domain: 'site-vu0q3ckzn.godaddysit...', badge: 'Not set up', badgeVariant: 'neutral' },
  { id: 'cp', avatarColor: '#185FA5', initials: 'CP', name: 'Custom Paints', domain: '1fc7b694-12ef-4d0a...', badge: 'Not set up', badgeVariant: 'neutral' },
  { id: 'fl', avatarColor: '#C87A3A', initials: 'FL', name: 'fa la la', domain: '25851be2-4adf-4d77...', badge: 'Not set up', badgeVariant: 'neutral' },
]

const INITIAL_ALERTS: AlertItem[] = [
  {
    id: 'alert-1',
    title: 'Payment failed — domain expiring today',
    venture: { initials: 'AC', avatarColor: '#C88A1A', name: 'Cat Adoption', domain: 'carvercargo.com' },
    cta: 'Fix now',
  },
  {
    id: 'alert-2',
    title: "Email expired — customers can't reach you",
    venture: { initials: 'LC', avatarColor: '#6B4FA8', name: 'life coach', domain: 'tugaskait.com' },
    cta: 'Renew',
  },
]

const INITIAL_MOVES: MoveItem[] = [
  {
    id: 'move-1',
    icon: MessageSquare,
    iconVariant: 'blue',
    label: '6 leads waiting in your inbox',
    venture: { initials: 'LC', avatarColor: '#6B4FA8', name: 'life coach', domain: 'tugaskait.com' },
    recency: '3 hrs ago',
    effort: 'quick',
    cta: 'Open inbox',
  },
  {
    id: 'move-2',
    icon: Sparkles,
    iconVariant: 'green',
    label: 'AI social post ready to review',
    venture: { initials: 'LC', avatarColor: '#6B4FA8', name: 'life coach', domain: 'tugaskait.com' },
    effort: 'quick',
    cta: 'Review',
  },
  {
    id: 'move-3',
    icon: Globe,
    iconVariant: 'green',
    label: 'Add a custom domain',
    venture: { initials: 'WP', avatarColor: '#185FA5', name: 'WordPress Site', domain: 'mysite.wp.godaddy.com' },
    effort: 'medium',
    cta: 'Search domains',
  },
]

const BASE_PERF_VENTURES: PerfVenture[] = [
  { id: 'lc', avatarColor: '#6B4FA8', initials: 'LC', name: 'life coach', statLabel: 'leads', statValue: '6', status: 'action', statusLabel: 'Action needed' },
  { id: 'ac', avatarColor: '#C88A1A', initials: 'AC', name: 'Cat Adoption', statLabel: 'visitors', statValue: '120', status: 'action', statusLabel: 'Action needed' },
  { id: 'wp', avatarColor: '#185FA5', initials: 'WP', name: 'WordPress Site', statLabel: 'days left', statValue: '14', status: 'setup', statusLabel: 'In setup' },
]

const EXTRA_PERF_VENTURE: PerfVenture = {
  id: 'av',
  avatarColor: '#1D9E75',
  initials: 'AV',
  name: "Ambika's Additional Venture",
  statLabel: 'visitors',
  statValue: '42',
  status: 'healthy',
  statusLabel: 'Healthy',
}

const FADE_MS = 180

// ─── Helpers ─────────────────────────────────────────────────────────────────

function projectBadgeClass(variant: BadgeVariant) {
  switch (variant) {
    case 'danger':
      return 'bg-[#3a1a1a] text-[#f09595]'
    case 'live':
      return 'bg-[#1a2e1a] text-[#5DCAA5]'
    case 'setup':
      return 'bg-[#2a2516] text-[#c49a3c]'
    default:
      return 'border border-[#444] bg-[#2e2e2e] text-[#666666]'
  }
}

function perfStatusClass(status: PerfVenture['status']) {
  switch (status) {
    case 'action':
      return 'bg-[#FCEBEB] text-[#A32D2D]'
    case 'setup':
      return 'bg-[#E6F1FB] text-[#185FA5]'
    default:
      return 'bg-[#EAF3DE] text-[#3B6D11]'
  }
}

function useFadeRemove<T extends { id: string }>(
  setItems: Dispatch<SetStateAction<T[]>>,
) {
  const [fadingIds, setFadingIds] = useState<Set<string>>(new Set())

  const remove = (id: string) => {
    setFadingIds((prev) => new Set(prev).add(id))
    setTimeout(() => {
      setItems((list) => list.filter((x) => x.id !== id))
      setFadingIds((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }, FADE_MS)
  }

  return { fadingIds, remove }
}

// ─── Shared UI ───────────────────────────────────────────────────────────────

function VentureChip({ venture }: { venture: VentureChipData }) {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] text-gray-500">
      <span
        className="flex h-[13px] w-[13px] items-center justify-center rounded text-[7px] font-medium text-white"
        style={{ background: venture.avatarColor }}
      >
        {venture.initials}
      </span>
      {venture.name} · {venture.domain}
    </span>
  )
}

type SectionHeaderProps = {
  icon: LucideIcon
  iconColor: string
  title: string
  pill: string
  pillClass: string
  collapsed: boolean
  onToggle: () => void
}

function SectionHeader({
  icon: Icon,
  iconColor,
  title,
  pill,
  pillClass,
  collapsed,
  onToggle,
}: SectionHeaderProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full cursor-pointer items-center gap-2 px-4 py-[11px] text-left hover:bg-gray-50"
    >
      <Icon className="h-4 w-4 shrink-0" style={{ color: iconColor }} />
      <span className="flex-1 text-[13px] font-medium text-[#111111]">{title}</span>
      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${pillClass}`}>
        {pill}
      </span>
      <ChevronDown
        className={`h-[15px] w-[15px] text-gray-400 transition-transform ${collapsed ? '-rotate-90' : ''}`}
      />
    </button>
  )
}

// ─── Icon dock & panel ───────────────────────────────────────────────────────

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
      <Orbit className="h-[22px] w-[22px] text-white" strokeWidth={1.75} />
      <div className="h-px w-9 bg-[#444444]" />
      <nav className="flex flex-col gap-2.5">
        {DOCK_VENTURES.map(({ id, label, color, notify }) => (
          <button
            key={id}
            type="button"
            onClick={() => onSelectVenture(id)}
            className={`relative flex h-[46px] w-[46px] items-center justify-center rounded-[14px] text-sm font-medium text-white hover:opacity-85 ${
              activeDockVenture === id ? 'border-2 border-white' : 'border-2 border-transparent'
            }`}
            style={{ background: color }}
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
          className={`flex h-[46px] w-[46px] items-center justify-center rounded-[14px] hover:opacity-85 ${
            projectsPanelOpen ? 'border-2 border-white' : 'border-2 border-transparent'
          }`}
          style={{ background: '#3A3A3A' }}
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
      style={{ width: open ? 260 : 0, background: '#1a1a1a' }}
      aria-hidden={!open}
    >
      <div className="flex h-full w-[260px] flex-col">
        <div className="flex items-center justify-between px-4 pb-2 pt-4">
          <span className="text-[15px] font-medium text-white">All projects</span>
          <div className="flex gap-2 text-[#888888]">
            <SlidersHorizontal className="h-[18px] w-[18px]" />
            <Search className="h-[18px] w-[18px]" />
          </div>
        </div>
        <div
          className="mx-3 mb-2 flex items-center gap-2 rounded-lg px-2.5 py-1.5"
          style={{ background: '#2e2e2e' }}
        >
          <Search className="h-[13px] w-[13px] text-[#666666]" />
          <input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter projects..."
            className="min-w-0 flex-1 border-0 bg-transparent text-[12px] text-[#cccccc] outline-none placeholder:text-[#555555]"
          />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          {filtered.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => console.log(`Selected venture: ${p.name}`)}
              className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left hover:bg-[#2a2a2a]"
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[13px] font-medium text-white"
                style={{ background: p.avatarColor }}
              >
                {p.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] text-white">{p.name}</p>
                <p className="truncate text-[11px] text-[#888888]">{p.domain}</p>
              </div>
              <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] ${projectBadgeClass(p.badgeVariant)}`}>
                {p.badge}
              </span>
            </button>
          ))}
        </div>
        <div className="border-t border-[#333333] p-3">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#444444] py-2 text-[13px] text-[#777777] hover:border-[#666666] hover:text-[#aaaaaa]"
          >
            <Plus className="h-4 w-4" />
            New venture
          </button>
        </div>
      </div>
    </aside>
  )
}

function TopBar() {
  return (
    <header className="flex h-11 shrink-0 items-center gap-4 border-b border-black/10 bg-white px-4">
      <span className="shrink-0 text-[13px] font-medium text-[#111111]">GoDaddy</span>
      <div className="flex min-w-0 flex-1 justify-center">
        <div className="flex w-full max-w-xl overflow-hidden rounded-full border border-black/10">
          <div className="flex min-w-0 flex-1 items-center gap-2 px-3">
            <Search className="h-3.5 w-3.5 text-gray-400" />
            <input
              placeholder="Search domains, ventures, and assets..."
              className="min-w-0 flex-1 border-0 bg-transparent py-2 text-[13px] outline-none placeholder:text-gray-400"
            />
          </div>
          <button
            type="button"
            className="flex shrink-0 items-center px-3 text-white"
            style={{ background: '#1D9E75' }}
          >
            <ArrowRight className="h-[15px] w-[15px]" />
          </button>
        </div>
      </div>
      <div className="flex shrink-0 gap-3 text-gray-500">
        <ShoppingCart className="h-[18px] w-[18px]" />
        <UserCircle className="h-[18px] w-[18px]" />
      </div>
    </header>
  )
}

// ─── Content sections ────────────────────────────────────────────────────────

type AlertRowProps = {
  alert: AlertItem
  fading: boolean
  onDismiss: () => void
}

function AlertRow({ alert, fading, onDismiss }: AlertRowProps) {
  return (
    <div
      className={`flex items-center gap-3 border-t border-black/10 px-4 py-2.5 transition-opacity duration-[180ms] ${fading ? 'opacity-0' : 'opacity-100'}`}
    >
      <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#E24B4A]" />
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-medium text-[#111111]">{alert.title}</p>
        <VentureChip venture={alert.venture} />
      </div>
      <button
        type="button"
        className="shrink-0 rounded-md px-2.5 py-0.5 text-[13px] font-medium text-white"
        style={{ background: '#E24B4A' }}
      >
        {alert.cta}
      </button>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 text-[13px] text-gray-400 hover:text-gray-600"
        aria-label="Dismiss alert"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

type AlertsSectionProps = {
  alerts: AlertItem[]
  collapsed: boolean
  fadingIds: Set<string>
  onToggle: () => void
  onDismiss: (id: string) => void
}

function AlertsSection({
  alerts,
  collapsed,
  fadingIds,
  onToggle,
  onDismiss,
}: AlertsSectionProps) {
  const pill =
    alerts.length === 0
      ? { text: 'All clear', class: 'bg-[#EAF3DE] text-[#3B6D11]' }
      : { text: `${alerts.length} critical`, class: 'bg-[#FCEBEB] text-[#A32D2D]' }

  return (
    <section className="mb-3 overflow-hidden rounded-xl border border-black/10 bg-white">
      <SectionHeader
        icon={AlertCircle}
        iconColor="#A32D2D"
        title="Alerts"
        pill={pill.text}
        pillClass={pill.class}
        collapsed={collapsed}
        onToggle={onToggle}
      />
      {!collapsed && (
        <div>
          {alerts.length === 0 ? (
            <p className="border-t border-black/10 px-4 py-3 text-[12px] text-gray-500">
              No active alerts.
            </p>
          ) : (
            alerts.map((alert) => (
              <AlertRow
                key={alert.id}
                alert={alert}
                fading={fadingIds.has(alert.id)}
                onDismiss={() => onDismiss(alert.id)}
              />
            ))
          )}
        </div>
      )}
    </section>
  )
}

type MoveRowProps = {
  move: MoveItem
  fading: boolean
  menuOpen: boolean
  onToggleMenu: () => void
  onDismiss: (reason: string) => void
}

function MoveRow({
  move,
  fading,
  menuOpen,
  onToggleMenu,
  onDismiss,
}: MoveRowProps) {
  const Icon = move.icon
  const iconWrap =
    move.iconVariant === 'blue'
      ? { bg: 'bg-[#E6F1FB]', text: 'text-[#185FA5]' }
      : { bg: 'bg-[#EAF3DE]', text: 'text-[#3B6D11]' }

  return (
    <div
      className={`relative flex items-center gap-3 border-t border-black/10 px-4 py-2.5 transition-opacity duration-[180ms] ${fading ? 'opacity-0' : 'opacity-100'}`}
    >
      <div className={`flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-md ${iconWrap.bg}`}>
        <Icon className={`h-[13px] w-[13px] ${iconWrap.text}`} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-medium text-[#111111]">{move.label}</p>
        <div className="mt-0.5 flex flex-wrap items-center gap-2">
          <VentureChip venture={move.venture} />
          {move.recency && (
            <span className="text-[10px] text-gray-500">{move.recency}</span>
          )}
        </div>
      </div>
      <span
        className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
          move.effort === 'quick'
            ? 'bg-[#EAF3DE] text-[#3B6D11]'
            : 'bg-[#FAEEDA] text-[#854F0B]'
        }`}
      >
        {move.effort === 'quick' ? 'Quick win' : '~10 min'}
      </span>
      <button
        type="button"
        className="shrink-0 rounded-md border border-black/10 px-2.5 py-0.5 text-[13px] font-medium text-gray-600 hover:bg-gray-50"
      >
        {move.cta}
      </button>
      <div className="relative shrink-0">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onToggleMenu()
          }}
          className="text-gray-400 opacity-45 transition-opacity hover:opacity-100"
          aria-label="More options"
        >
          <MoreVertical className="h-[11px] w-[11px]" />
        </button>
        {menuOpen && (
          <div
            className="absolute right-0 top-5 z-20 min-w-[140px] rounded-lg border border-black/10 bg-white py-1 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] text-gray-700 hover:bg-gray-50"
              onClick={() => onDismiss('Not interested')}
            >
              <EyeOff className="h-3.5 w-3.5" />
              Not interested
            </button>
            <button
              type="button"
              className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] text-gray-700 hover:bg-gray-50"
              onClick={() => onDismiss('Remind me later')}
            >
              <Clock className="h-3.5 w-3.5" />
              Remind me later
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

type GoodMovesSectionProps = {
  moves: MoveItem[]
  collapsed: boolean
  fadingIds: Set<string>
  openMenu: string | null
  onToggle: () => void
  onToggleMenu: (id: string) => void
  onDismiss: (id: string, reason: string) => void
}

function GoodMovesSection({
  moves,
  collapsed,
  fadingIds,
  openMenu,
  onToggle,
  onToggleMenu,
  onDismiss,
}: GoodMovesSectionProps) {
  return (
    <section className="mb-3 overflow-hidden rounded-xl border border-black/10 bg-white">
      <SectionHeader
        icon={Zap}
        iconColor="#185FA5"
        title="Good moves right now"
        pill={`${moves.length} suggestions`}
        pillClass="bg-[#E6F1FB] text-[#185FA5]"
        collapsed={collapsed}
        onToggle={onToggle}
      />
      {!collapsed &&
        moves.map((move) => (
          <MoveRow
            key={move.id}
            move={move}
            fading={fadingIds.has(move.id)}
            menuOpen={openMenu === move.id}
            onToggleMenu={() => onToggleMenu(move.id)}
            onDismiss={(reason) => onDismiss(move.id, reason)}
          />
        ))}
    </section>
  )
}

type PerformanceSectionProps = {
  ventures: PerfVenture[]
  collapsed: boolean
  ventureCount: number
  onToggle: () => void
  onIncrement: () => void
  onDecrement: () => void
}

function PerformanceSection({
  ventures,
  collapsed,
  ventureCount,
  onToggle,
  onIncrement,
  onDecrement,
}: PerformanceSectionProps) {
  return (
    <section className="mb-3 overflow-hidden rounded-xl border border-black/10 bg-white">
      <SectionHeader
        icon={BarChart2}
        iconColor="#3B6D11"
        title="Performance"
        pill={`${ventureCount} ventures`}
        pillClass="bg-[#EAF3DE] text-[#3B6D11]"
        collapsed={collapsed}
        onToggle={onToggle}
      />
      {!collapsed && (
        <>
          <div className="mx-4 mb-0 mt-2.5 flex items-center gap-2 rounded-lg bg-[#EAF3DE] px-3 py-1.5">
            <PartyPopper className="h-[13px] w-[13px] text-[#3B6D11]" />
            <p className="text-[11px] text-[#3B6D11]">
              Cat Adoption had its best traffic day ever yesterday!
            </p>
          </div>
          {ventures.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => console.log(`Performance venture: ${v.name}`)}
              className="flex w-full items-center gap-3 border-t border-black/10 px-4 py-2.5 text-left hover:bg-gray-50"
            >
              <div
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-medium text-white"
                style={{ background: v.avatarColor }}
              >
                {v.initials}
              </div>
              <span className="flex-1 text-[12px] font-medium text-[#111111]">{v.name}</span>
              <span className="text-[11px] text-gray-500">
                <strong className="font-semibold text-[#111111]">{v.statValue}</strong>{' '}
                {v.statLabel}
              </span>
              <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${perfStatusClass(v.status)}`}>
                {v.statusLabel}
              </span>
              <ChevronRight className="h-[13px] w-[13px] text-gray-400" />
            </button>
          ))}
          <div className="flex items-center justify-end gap-1 border-t border-black/10 px-3.5 py-2">
            <span className="text-[11px] text-gray-500">Ventures shown</span>
            <span className="text-[11px] font-medium text-[#111111]">{ventureCount}</span>
            <button
              type="button"
              onClick={onDecrement}
              disabled={ventureCount <= 1}
              className="flex h-5 w-5 items-center justify-center rounded border border-black/10 disabled:opacity-40"
              aria-label="Show fewer ventures"
            >
              <Minus className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={onIncrement}
              disabled={ventureCount >= 4}
              className="flex h-5 w-5 items-center justify-center rounded border border-black/10 disabled:opacity-40"
              aria-label="Show more ventures"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
        </>
      )}
    </section>
  )
}

type ContentAreaProps = {
  alerts: AlertItem[]
  moves: MoveItem[]
  perfVentures: PerfVenture[]
  alertsCollapsed: boolean
  movesCollapsed: boolean
  perfCollapsed: boolean
  ventureCount: number
  alertFading: Set<string>
  moveFading: Set<string>
  openMenu: string | null
  onContentClick: () => void
  onToggleAlerts: () => void
  onToggleMoves: () => void
  onTogglePerf: () => void
  onDismissAlert: (id: string) => void
  onToggleMoveMenu: (id: string) => void
  onDismissMove: (id: string, reason: string) => void
  onIncrementVentures: () => void
  onDecrementVentures: () => void
}

function ContentArea(props: ContentAreaProps) {
  return (
    <main
      className="min-w-0 flex-1 overflow-y-auto bg-gray-50 px-6 py-5"
      onClick={props.onContentClick}
    >
      <h1 className="mb-4 text-[15px] font-medium text-[#111111]">
        Welcome back, Ambika!
      </h1>

      <AlertsSection
        alerts={props.alerts}
        collapsed={props.alertsCollapsed}
        fadingIds={props.alertFading}
        onToggle={props.onToggleAlerts}
        onDismiss={props.onDismissAlert}
      />

      <GoodMovesSection
        moves={props.moves}
        collapsed={props.movesCollapsed}
        fadingIds={props.moveFading}
        openMenu={props.openMenu}
        onToggle={props.onToggleMoves}
        onToggleMenu={props.onToggleMoveMenu}
        onDismiss={props.onDismissMove}
      />

      <PerformanceSection
        ventures={props.perfVentures}
        collapsed={props.perfCollapsed}
        ventureCount={props.ventureCount}
        onToggle={props.onTogglePerf}
        onIncrement={props.onIncrementVentures}
        onDecrement={props.onDecrementVentures}
      />
    </main>
  )
}

// ─── Root ────────────────────────────────────────────────────────────────────

export function GlobalAccountHome() {
  const [projectsPanelOpen, setProjectsPanelOpen] = useState(false)
  const [activeDockVenture, setActiveDockVenture] = useState<DockVentureId | null>('lc')
  const [projectSearch, setProjectSearch] = useState('')

  const [alertsCollapsed, setAlertsCollapsed] = useState(false)
  const [movesCollapsed, setMovesCollapsed] = useState(false)
  const [perfCollapsed, setPerfCollapsed] = useState(false)

  const [alerts, setAlerts] = useState(INITIAL_ALERTS)
  const [moves, setMoves] = useState(INITIAL_MOVES)
  const [ventureCount, setVentureCount] = useState(3)
  const [openMenu, setOpenMenu] = useState<string | null>(null)

  const alertFade = useFadeRemove(setAlerts)
  const moveFade = useFadeRemove(setMoves)

  const perfVentures = useMemo(() => {
    const list = [...BASE_PERF_VENTURES]
    if (ventureCount >= 4) list.push(EXTRA_PERF_VENTURE)
    return list.slice(0, ventureCount)
  }, [ventureCount])

  const handleSelectVenture = (id: DockVentureId) => {
    setActiveDockVenture(id)
    setProjectsPanelOpen(false)
    console.log(`Selected dock venture: ${id}`)
  }

  const handleDismissMove = (id: string, reason: string) => {
    console.log(`Move dismissed (${reason}): ${id}`)
    setOpenMenu(null)
    moveFade.remove(id)
  }

  return (
    <div className="flex h-full min-h-0 w-full overflow-hidden bg-white">
      <IconDock
        activeDockVenture={activeDockVenture}
        projectsPanelOpen={projectsPanelOpen}
        onSelectVenture={handleSelectVenture}
        onToggleProjectsPanel={() => setProjectsPanelOpen((o) => !o)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <div className="flex min-h-0 flex-1">
          <AllProjectsPanel
            open={projectsPanelOpen}
            searchQuery={projectSearch}
            onSearchChange={setProjectSearch}
          />
          <ContentArea
            alerts={alerts}
            moves={moves}
            perfVentures={perfVentures}
            alertsCollapsed={alertsCollapsed}
            movesCollapsed={movesCollapsed}
            perfCollapsed={perfCollapsed}
            ventureCount={ventureCount}
            alertFading={alertFade.fadingIds}
            moveFading={moveFade.fadingIds}
            openMenu={openMenu}
            onContentClick={() => setOpenMenu(null)}
            onToggleAlerts={() => setAlertsCollapsed((c) => !c)}
            onToggleMoves={() => setMovesCollapsed((c) => !c)}
            onTogglePerf={() => setPerfCollapsed((c) => !c)}
            onDismissAlert={alertFade.remove}
            onToggleMoveMenu={(id) =>
              setOpenMenu((cur) => (cur === id ? null : id))
            }
            onDismissMove={handleDismissMove}
            onIncrementVentures={() =>
              setVentureCount((n) => Math.min(4, n + 1))
            }
            onDecrementVentures={() =>
              setVentureCount((n) => Math.max(1, n - 1))
            }
          />
        </div>
      </div>
    </div>
  )
}
