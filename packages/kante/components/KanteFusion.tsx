import { useMemo, useState, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  CalendarCheck,
  CheckSquare,
  Eye,
  EyeOff,
  Home,
  LayoutGrid,
  QrCode,
  Receipt,
  Search,
  SlidersHorizontal,
  X,
  Zap,
} from 'lucide-react';
import { cn } from '../utils';
import { KanteSpectrumBar, type KanteLeaderboardEntry, type KanteSpectrumSegment } from './RisoExpressive';

export interface KanteFusionHeroCardProps {
  greeting: string;
  committeeBadge: string;
  percent: number;
  voltsText: string;
  targetText: string;
  tierCaption: string;
  ghostText: string;
  trackSegments: KanteSpectrumSegment[];
  className?: string;
}

/**
 * 80/15/5 centerpiece module blending:
 * - Devlets geometry (`28px` squircle, circular CIDS Gold ring, `Doto` hero metric)
 * - Riso print craft (subtle white corner halftone, cropped ghost numeral, `Bricolage` + `DM Mono`, crop-marked spectrum bar)
 * - LevelUpSIDS identity (Midnight Navy `#121826` + CIDS Gold `#F5C518`)
 */
export function KanteFusionHeroCard({
  greeting,
  committeeBadge,
  percent,
  voltsText,
  targetText,
  tierCaption,
  ghostText,
  trackSegments,
  className,
}: KanteFusionHeroCardProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));

  return (
    <div
      data-slot="kante-fusion-hero"
      className={cn(
        'kante-sids-navy kante-halftone-light flex min-w-0 flex-col gap-3 rounded-[28px] p-4',
        className,
      )}
    >
      <div className="relative z-10 flex items-center justify-between gap-2">
        <p className="font-riso truncate text-[15px] font-extrabold leading-tight tracking-[-0.025em] text-[#F7F5EE]">
          {greeting}
        </p>
        <span className="shrink-0 rounded-full bg-[#F5C518]/18 px-2 py-0.5 font-dm-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-[#F5C518]">
          {committeeBadge}
        </span>
      </div>

      <div className="relative z-10 flex items-center gap-3.5">
        <div className="relative h-[68px] w-[68px] shrink-0">
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="rgba(247,245,238,0.14)"
              strokeWidth="9.5"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#F5C518"
              strokeWidth="9.5"
              pathLength="1"
              strokeDasharray={`${clamped / 100} 1`}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
              style={{ transition: 'stroke-dasharray 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
            />
          </svg>
          <span className="font-doto absolute inset-0 flex items-center justify-center text-[15px] font-extrabold leading-none text-[#F7F5EE] tabular-nums">
            {clamped}%
          </span>
        </div>

        <div className="min-w-0 flex-1 space-y-0.5">
          <p className="font-doto truncate text-[28px] font-extrabold leading-none tracking-[-0.04em] text-[#F7F5EE] tabular-nums">
            {voltsText}
          </p>
          <p className="truncate font-dm-mono text-[10.5px] text-[#94A3B8] tabular-nums">
            {targetText}
          </p>
          <p className="truncate text-[11px] font-semibold text-[#F5C518]">{tierCaption}</p>
        </div>
      </div>

      <div className="relative z-10 pt-0.5 text-[#CBD5E1] [&_span]:text-[#94A3B8] [&_strong]:text-[#F7F5EE]">
        <KanteSpectrumBar
          segments={trackSegments}
          leftCaption="STARTER → CHAMPION"
          rightCaption="2,500V MAX"
        />
      </div>

      <span
        aria-hidden="true"
        className="font-riso pointer-events-none absolute -bottom-6 right-3 z-0 select-none text-[104px] font-extrabold leading-none tracking-[-0.06em] text-[#F7F5EE] opacity-[0.07]"
      >
        {ghostText}
      </span>
    </div>
  );
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? parts[0]?.[1] ?? '')).toUpperCase();
}

export interface KanteFusionPodiumProps {
  topThree: [KanteLeaderboardEntry, KanteLeaderboardEntry, KanteLeaderboardEntry];
  unit?: string;
  className?: string;
}

/**
 * Fusion `2 – 1 – 3` leaderboard podium:
 * Borderless matte hardware squircles + Riso halftone spot-ink fills + ghost rank numerals + `Doto` scores.
 */
export function KanteFusionPodium({
  topThree,
  unit = 'V',
  className,
}: KanteFusionPodiumProps) {
  const [first, second, third] = topThree;
  const slots = [
    { entry: second, rank: 2 as const, heightClass: 'h-[82px]', fill: '#7B95FF' },
    { entry: first, rank: 1 as const, heightClass: 'h-[104px]', fill: '#FFD23F' },
    { entry: third, rank: 3 as const, heightClass: 'h-[68px]', fill: '#FF9A3C' },
  ];

  return (
    <div
      data-slot="kante-fusion-podium"
      className={cn('grid grid-cols-3 items-end gap-2 pt-2', className)}
    >
      {slots.map(({ entry, rank, heightClass, fill }) => {
        const isFirst = rank === 1;
        const firstName = entry.name.split(' ')[0];

        return (
          <div key={entry.id} className="flex min-w-0 flex-col items-center gap-1.5 text-center">
            <div className="relative">
              <span
                className={cn(
                  'inline-flex h-10 w-10 items-center justify-center rounded-full font-riso text-[12px] font-extrabold',
                  isFirst
                    ? 'bg-[#121826] text-[#F5C518] ring-2 ring-[#F5C518]'
                    : 'kante-sids-light',
                )}
              >
                {getInitials(entry.name)}
              </span>
              {isFirst ? (
                <span
                  className="absolute -right-1.5 -top-1.5 inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#F5C518] text-[#121826]"
                  aria-hidden="true"
                >
                  <Zap size={10} strokeWidth={2.8} />
                </span>
              ) : null}
            </div>

            <p className="font-riso w-full truncate text-[12px] font-extrabold leading-tight">
              {firstName}
            </p>

            <div
              className={cn(
                'kante-on-fill kante-halftone flex w-full flex-col items-center justify-between rounded-[22px] p-2.5 text-[#121826]',
                heightClass,
              )}
              style={{ backgroundColor: fill }}
            >
              <span className="relative z-10 font-dm-mono text-[10px] font-bold opacity-80">
                #{rank}
              </span>
              <span className="font-doto relative z-10 text-[18px] font-extrabold leading-none tabular-nums">
                {entry.points.toLocaleString()}
              </span>
              <span className="relative z-10 font-dm-mono text-[9.5px] font-medium opacity-75">
                {unit}
              </span>
              <span
                aria-hidden="true"
                className="font-riso pointer-events-none absolute -bottom-4 select-none text-[66px] font-extrabold leading-none text-[#121826] opacity-[0.12]"
              >
                {rank}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export type FusionDockTab = 'home' | 'tasks' | 'attend' | 'standings';

export interface KanteDetachedTabDockProps {
  activeTab: FusionDockTab;
  onSelectTab: (tab: FusionDockTab) => void;
  onMoreClick: () => void;
  hasUnread?: boolean;
  className?: string;
}

const TAB_ITEMS: Array<{ id: FusionDockTab; label: string; icon: ReactNode }> = [
  { id: 'home', label: 'Home', icon: <Home size={18} strokeWidth={2.2} aria-hidden="true" /> },
  { id: 'tasks', label: 'Tasks', icon: <CheckSquare size={18} strokeWidth={2.1} aria-hidden="true" /> },
  { id: 'attend', label: 'Attend', icon: <CalendarCheck size={18} strokeWidth={2.1} aria-hidden="true" /> },
  { id: 'standings', label: 'Rank', icon: <Award size={18} strokeWidth={2.1} aria-hidden="true" /> },
];

/**
 * Detached 4-Tab Floating Pill + More Circle dock:
 * Gives 1-tap access to Crew's 4 daily destinations while preserving Devlets' sculptural silhouette.
 */
export function KanteDetachedTabDock({
  activeTab,
  onSelectTab,
  onMoreClick,
  hasUnread = false,
  className,
}: KanteDetachedTabDockProps) {
  return (
    <div data-slot="kante-detached-tab-dock" className={cn('flex w-full items-center gap-2', className)}>
      <div
        role="tablist"
        aria-label="Crew navigation"
        className="kante-sids-light grid h-[50px] min-w-0 flex-1 grid-cols-4 items-center gap-1 rounded-full p-1"
      >
        {TAB_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={item.label}
              onClick={() => onSelectTab(item.id)}
              className={cn(
                'flex h-full min-w-0 items-center justify-center gap-1 rounded-full transition-colors cursor-pointer',
                active
                  ? 'kante-sids-navy text-[#F5C518]'
                  : 'text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)]',
              )}
            >
              {item.icon}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onMoreClick}
        aria-label="More modules & customize"
        className="kante-sids-navy relative inline-flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full shadow-[0_4px_14px_rgba(18,24,38,0.16)] cursor-pointer transition-transform active:scale-95"
      >
        <LayoutGrid size={19} strokeWidth={2.1} aria-hidden="true" />
        {hasUnread ? (
          <span
            className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#121826] bg-[#F5C518]"
            aria-hidden="true"
          />
        ) : null}
      </button>
    </div>
  );
}

export interface KanteQuickJumpSheetProps {
  open: boolean;
  onClose: () => void;
  onJump: (target: 'home' | 'leaderboard' | 'empty' | 'customize' | 'spark') => void;
}

const QUICK_ITEMS = [
  { id: 'qr', group: 'Quick', label: 'Scan Event QR', sub: 'Intramurals Opening · Live now', icon: QrCode, target: 'home' as const },
  { id: 'fund', group: 'Quick', label: 'Committee Fund & Receipts', sub: 'LandBank •••4821 · ₱3,800 left', icon: Receipt, target: 'home' as const },
  { id: 'board', group: 'Navigate', label: 'SIDS Leaderboard', sub: 'Month · Semester · Committees', icon: Award, target: 'leaderboard' as const },
  { id: 'tasks', group: 'Navigate', label: 'Your Tasks (Empty Demo)', sub: 'View dashed wireframe empty state', icon: CheckSquare, target: 'empty' as const },
  { id: 'spark', group: 'Daily', label: 'Claim Daily Spark (+15V)', sub: 'Pick 1 of 3 equal-odds sparks', icon: Zap, target: 'spark' as const },
  { id: 'cust', group: 'Layout', label: 'Customize Home Modules', sub: 'Show, hide, or reorder cards', icon: SlidersHorizontal, target: 'customize' as const },
];

/**
 * Interactive bottom-sheet Search & Command launcher inside mobile previews.
 */
export function KanteQuickJumpSheet({ open, onClose, onJump }: KanteQuickJumpSheetProps) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QUICK_ITEMS;
    return QUICK_ITEMS.filter(
      (i) => i.label.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q),
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      data-slot="kante-quick-jump-sheet"
      className="kante-anim-pop absolute inset-x-2.5 bottom-[74px] z-30 flex max-h-[380px] flex-col overflow-hidden rounded-[26px] border border-[var(--kante-border)] bg-[var(--kante-sids-light)] text-[var(--kante-sids-light-fg)] shadow-[0_18px_40px_rgba(18,24,38,0.28)]"
    >
      <div className="flex items-center gap-2 border-b border-[var(--kante-divider)] px-3.5 py-2.5">
        <Search size={15} className="shrink-0 opacity-60" aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tasks, crew, receipts..."
          aria-label="Search tasks, crew, and receipts"
          className="min-w-0 flex-1 bg-transparent text-[12.5px] outline-none placeholder:opacity-55"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick search"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full hover:bg-[var(--kante-sids-pill-row)] cursor-pointer"
        >
          <X size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="py-6 text-center font-dm-mono text-[11px] opacity-60">
            No matches for &ldquo;{query}&rdquo;
          </p>
        ) : (
          filtered.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setQuery('');
                  onClose();
                  onJump(item.target);
                }}
                className="flex w-full items-center gap-2.5 rounded-[16px] px-2.5 py-2 text-left transition-colors hover:bg-[var(--kante-sids-pill-row)] cursor-pointer"
              >
                <span className="kante-sids-navy inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                  <Icon size={14} strokeWidth={2.2} className="text-[#F5C518]" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12.5px] font-semibold leading-tight">{item.label}</p>
                  <p className="truncate font-dm-mono text-[10px] opacity-65">{item.sub}</p>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

export interface FusionModuleConfig {
  id: 'hero' | 'launcher' | 'fund' | 'events' | 'activity';
  label: string;
  visible: boolean;
}

export interface KanteCustomizeModulesSheetProps {
  open: boolean;
  modules: FusionModuleConfig[];
  onToggle: (id: FusionModuleConfig['id']) => void;
  onMove: (id: FusionModuleConfig['id'], dir: -1 | 1) => void;
  onClose: () => void;
}

/**
 * Safe mobile module customization using explicit `↑ / ↓` and Show/Hide toggles
 * (zero accidental touch-drag while scrolling).
 */
export function KanteCustomizeModulesSheet({
  open,
  modules,
  onToggle,
  onMove,
  onClose,
}: KanteCustomizeModulesSheetProps) {
  if (!open) return null;

  return (
    <div
      data-slot="kante-customize-modules-sheet"
      className="kante-anim-pop absolute inset-x-2.5 bottom-[74px] z-30 overflow-hidden rounded-[26px] border border-[var(--kante-border)] bg-[var(--kante-sids-light)] text-[var(--kante-sids-light-fg)] shadow-[0_18px_40px_rgba(18,24,38,0.28)]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--kante-divider)] px-4 py-3">
        <div>
          <p className="font-riso text-[13.5px] font-extrabold leading-tight">Customize Home</p>
          <p className="font-dm-mono text-[9.5px] opacity-65">Reorder or hide modules</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close customize modules"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--kante-sids-pill-row)] cursor-pointer"
        >
          <X size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="space-y-1.5 p-2.5">
        {modules.map((m, idx) => (
          <div
            key={m.id}
            className="kante-sids-pill-row flex items-center justify-between gap-2 rounded-full px-3 py-2"
          >
            <button
              type="button"
              onClick={() => onToggle(m.id)}
              className="flex min-w-0 flex-1 items-center gap-2 text-left cursor-pointer"
              aria-label={`${m.visible ? 'Hide' : 'Show'} ${m.label}`}
            >
              {m.visible ? (
                <Eye size={14} className="shrink-0 text-[#047857]" aria-hidden="true" />
              ) : (
                <EyeOff size={14} className="shrink-0 opacity-45" aria-hidden="true" />
              )}
              <span
                className={cn(
                  'truncate text-[12px] font-semibold',
                  !m.visible && 'line-through opacity-50',
                )}
              >
                {m.label}
              </span>
            </button>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => onMove(m.id, -1)}
                aria-label={`Move ${m.label} up`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--kante-sids-light)] disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp size={13} aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={idx === modules.length - 1}
                onClick={() => onMove(m.id, 1)}
                aria-label={`Move ${m.label} down`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--kante-sids-light)] disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown size={13} aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
