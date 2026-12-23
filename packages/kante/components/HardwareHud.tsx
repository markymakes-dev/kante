import type { ReactNode } from 'react';
import { Home, LayoutGrid, Search, X, Zap } from 'lucide-react';
import { cn } from '../utils';

export type HudSurfaceTone = 'obsidian' | 'light';

export interface KanteHudDialProps {
  value: number;
  tone?: HudSurfaceTone;
  accentColor?: string;
  icon: ReactNode;
  label: string;
  sublabel?: string;
  size?: number;
  onClick?: () => void;
  className?: string;
}

/**
 * Circular gauge tile inspired by Devlets / Nothing OS hardware dials.
 * Uses `pathLength="1"` for crisp rounded arc endpoints at any size.
 */
export function KanteHudDial({
  value,
  tone = 'obsidian',
  accentColor = '#F5C518',
  icon,
  label,
  sublabel,
  size = 74,
  onClick,
  className,
}: KanteHudDialProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const isObsidian = tone === 'obsidian';
  const trackColor = isObsidian ? 'var(--kante-hud-obsidian-track)' : 'var(--kante-hud-light-track)';
  const fgColor = isObsidian ? 'var(--kante-hud-obsidian-fg)' : 'var(--kante-hud-light-fg)';
  const subColor = isObsidian ? 'var(--kante-hud-obsidian-sub)' : 'var(--kante-hud-light-sub)';
  const innerBg = isObsidian ? 'var(--kante-hud-obsidian-hi)' : 'rgba(18, 24, 38, 0.06)';

  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      data-slot="kante-hud-dial"
      aria-label={`${label}: ${clamped}%${sublabel ? `, ${sublabel}` : ''}`}
      className={cn(
        'group flex min-w-0 flex-col items-center gap-1.5 text-center',
        onClick && 'cursor-pointer',
        className,
      )}
    >
      <span
        className={cn(
          'relative inline-flex shrink-0 items-center justify-center rounded-full transition-transform duration-150',
          isObsidian ? 'kante-hud-obsidian' : 'kante-hud-light',
          onClick && 'group-hover:scale-[1.04] group-active:scale-[0.98]',
        )}
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className="absolute inset-0"
          aria-hidden="true"
        >
          <circle
            cx="50"
            cy="50"
            r="41"
            fill="none"
            stroke={trackColor}
            strokeWidth="6.5"
            pathLength="1"
            strokeDasharray="0.78 0.22"
            strokeLinecap="round"
            transform="rotate(129.6 50 50)"
          />
          <circle
            cx="50"
            cy="50"
            r="41"
            fill="none"
            stroke={accentColor}
            strokeWidth="6.5"
            pathLength="1"
            strokeDasharray={`${0.78 * (clamped / 100)} 1`}
            strokeLinecap="round"
            transform="rotate(129.6 50 50)"
            style={{ transition: 'stroke-dasharray 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
        </svg>
        <span
          className="relative z-10 inline-flex h-[44%] w-[44%] items-center justify-center rounded-full"
          style={{ backgroundColor: innerBg, color: fgColor }}
        >
          {icon}
        </span>
      </span>
      <span
        className="w-full truncate font-dm-mono text-[10px] font-medium leading-snug"
        style={{ color: 'var(--kante-ink)' }}
      >
        {label}
      </span>
      {sublabel ? (
        <span
          className="-mt-0.5 w-full truncate pb-0.5 font-dm-mono text-[9.5px] leading-snug tabular-nums"
          style={{ color: subColor }}
        >
          {sublabel}
        </span>
      ) : null}
    </Tag>
  );
}

export interface KanteHudMetricPillProps {
  tone?: HudSurfaceTone;
  icon?: ReactNode;
  label: string;
  value: string | number;
  subtitle: string;
  className?: string;
}

/**
 * Stadium-pill KPI widget with Doto dot-matrix hero numeral.
 */
export function KanteHudMetricPill({
  tone = 'light',
  icon,
  label,
  value,
  subtitle,
  className,
}: KanteHudMetricPillProps) {
  const isObsidian = tone === 'obsidian';
  const subColor = isObsidian ? 'var(--kante-hud-obsidian-sub)' : 'var(--kante-hud-light-sub)';
  const iconBg = isObsidian ? 'var(--kante-hud-obsidian-hi)' : 'rgba(18, 24, 38, 0.07)';

  return (
    <div
      data-slot="kante-hud-metric-pill"
      className={cn(
        'flex min-w-0 flex-col justify-between gap-2 rounded-[30px] px-4 py-3.5',
        isObsidian ? 'kante-hud-obsidian' : 'kante-hud-light',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        {icon ? (
          <span
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
            style={{ backgroundColor: iconBg }}
            aria-hidden="true"
          >
            {icon}
          </span>
        ) : null}
        <span
          className="truncate text-[11.5px] font-medium leading-none"
          style={{ color: subColor }}
        >
          {label}
        </span>
      </div>
      <div className="font-doto text-[28px] font-extrabold leading-none tracking-[-0.04em] tabular-nums">
        {value}
      </div>
      <span
        className="truncate text-[11px] font-medium leading-none"
        style={{ color: subColor }}
      >
        {subtitle}
      </span>
    </div>
  );
}

export interface KanteDotHeatmapProps {
  title: string;
  icon?: ReactNode;
  /** Activity intensity values (0..4), rendered row-major in a `columns` grid. */
  levels: number[];
  columns?: number;
  accent?: 'gold' | 'emerald';
  footerLabel: string;
  className?: string;
}

const HEATMAP_PALETTE = {
  gold: ['var(--kante-hud-dot-empty)', '#6D5810', '#A38314', '#D9AE16', '#F5C518'],
  emerald: ['var(--kante-hud-dot-empty)', '#0F4C33', '#157A50', '#1EAB6E', '#3CCF8E'],
} as const;

/**
 * Tall Obsidian squircle housing a glowing circular dot-matrix activity heatmap.
 */
export function KanteDotHeatmap({
  title,
  icon,
  levels,
  columns = 10,
  accent = 'emerald',
  footerLabel,
  className,
}: KanteDotHeatmapProps) {
  const palette = HEATMAP_PALETTE[accent];

  return (
    <div
      data-slot="kante-dot-heatmap"
      className={cn(
        'kante-hud-obsidian flex min-w-0 flex-col justify-between gap-3 rounded-[28px] p-4',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        {icon ? (
          <span
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
            style={{ backgroundColor: 'var(--kante-hud-obsidian-hi)' }}
            aria-hidden="true"
          >
            {icon}
          </span>
        ) : null}
        <span className="truncate text-[13px] font-semibold tracking-[-0.01em]">{title}</span>
      </div>

      <div
        className="grid gap-[5px] py-1"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        role="img"
        aria-label={`${title} dot-matrix heatmap: ${footerLabel}`}
      >
        {levels.map((lvl, idx) => {
          const clamped = Math.max(0, Math.min(4, Math.round(lvl)));
          const bg = palette[clamped];
          return (
            <span
              key={idx}
              className="aspect-square w-full rounded-full transition-colors duration-300"
              style={{
                backgroundColor: bg,
                boxShadow: clamped === 4 ? `0 0 6px ${bg}55` : undefined,
              }}
              title={`Day ${idx + 1}: level ${clamped}`}
            />
          );
        })}
      </div>

      <p
        className="truncate font-dm-mono text-[11px] font-medium tabular-nums"
        style={{ color: 'var(--kante-hud-obsidian-sub)' }}
      >
        {footerLabel}
      </p>
    </div>
  );
}

export interface KanteHudStatusItem {
  id: string;
  title: string;
  status: 'done' | 'active' | 'alert';
  statusLabel: string;
  meta: string;
  onClick?: () => void;
}

export interface KanteHudStatusGroupProps {
  title: string;
  icon?: ReactNode;
  badgeText?: string;
  badgeTone?: 'alert' | 'gold' | 'emerald';
  items: KanteHudStatusItem[];
  className?: string;
}

/**
 * Light squircle card holding nested soft-pill rows with shape-coded status markers
 * (`●` done, `○` active, `■` alert) so status never relies on color alone.
 */
export function KanteHudStatusGroup({
  title,
  icon,
  badgeText,
  badgeTone = 'alert',
  items,
  className,
}: KanteHudStatusGroupProps) {
  const badgePip =
    badgeTone === 'alert' ? '#E11D48' : badgeTone === 'gold' ? '#F5C518' : '#10B981';

  return (
    <div
      data-slot="kante-hud-status-group"
      className={cn('kante-hud-light flex min-w-0 flex-col gap-3 rounded-[28px] p-4', className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          {icon ? (
            <span
              className="kante-hud-pill-row inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
              aria-hidden="true"
            >
              {icon}
            </span>
          ) : null}
          <h3 className="truncate text-[14px] font-semibold tracking-[-0.01em]">{title}</h3>
        </div>
        {badgeText ? (
          <span className="kante-hud-pill-row inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold tabular-nums">
            <span
              className="h-2 w-2 rounded-[2px]"
              style={{ backgroundColor: badgePip }}
              aria-hidden="true"
            />
            <span>{badgeText}</span>
          </span>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        {items.map((item) => {
          const Tag = item.onClick ? 'button' : 'div';
          return (
            <Tag
              key={item.id}
              type={item.onClick ? 'button' : undefined}
              onClick={item.onClick}
              className={cn(
                'kante-hud-pill-row flex min-w-0 items-center justify-between gap-2.5 rounded-full px-3.5 py-2.5 text-left transition-transform duration-150',
                item.onClick && 'cursor-pointer hover:scale-[1.01] active:scale-[0.99]',
              )}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                {item.status === 'done' ? (
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--kante-hud-light-fg)' }}
                    aria-hidden="true"
                  />
                ) : item.status === 'active' ? (
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full border-2"
                    style={{ borderColor: 'var(--kante-hud-light-fg)' }}
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#E11D48]"
                    aria-hidden="true"
                  />
                )}
                <span className="truncate text-[12.5px] font-medium">{item.title}</span>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <span
                  className={cn(
                    'hidden text-[11.5px] font-medium sm:inline',
                    item.status === 'alert' && 'text-[#E11D48]',
                  )}
                  style={
                    item.status === 'alert'
                      ? undefined
                      : { color: 'var(--kante-hud-light-sub)' }
                  }
                >
                  {item.statusLabel}
                </span>
                <span
                  className="font-dm-mono text-[11px] font-medium tabular-nums"
                  style={{ color: 'var(--kante-hud-light-sub)' }}
                >
                  {item.meta}
                </span>
              </div>
            </Tag>
          );
        })}
      </div>
    </div>
  );
}

export type ClaimPromoState = 'unclaimed' | 'collapsed' | 'claimed';

export interface KanteFloatingClaimProps {
  state: ClaimPromoState;
  label?: string;
  rewardText?: string;
  variant?: 'sids' | 'hud' | 'riso';
  onClaim?: () => void;
  onDismiss?: () => void;
  onExpand?: () => void;
  className?: string;
}

/**
 * Shopee-inspired daily reward trigger designed to beat mobile occlusion & banner blindness:
 * - Shows ONLY when unclaimed; auto-vanishes once claimed.
 * - Supports `collapsed` state for scroll-down tuck.
 * - Calm single entrance (zero frantic infinite pulsing).
 */
export function KanteFloatingClaim({
  state,
  label = 'Claim Volts',
  rewardText = '+15V',
  variant = 'sids',
  onClaim,
  onDismiss,
  onExpand,
  className,
}: KanteFloatingClaimProps) {
  if (state === 'claimed') return null;

  const isRiso = variant === 'riso';

  if (state === 'collapsed') {
    return (
      <button
        type="button"
        onClick={onExpand ?? onClaim}
        data-slot="kante-floating-claim"
        aria-label={`${label} (${rewardText})`}
        className={cn(
          'kante-anim-pop inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5C518] text-[#121826] cursor-pointer transition-transform hover:scale-105 active:scale-95',
          isRiso
            ? 'border-[2px] border-[#121826] shadow-[3px_3px_0_#121826]'
            : 'border border-[#121826]/10 shadow-[0_8px_22px_rgba(18,24,38,0.22)]',
          className,
        )}
      >
        <Zap size={18} strokeWidth={2.5} aria-hidden="true" />
      </button>
    );
  }

  return (
    <div
      data-slot="kante-floating-claim"
      className={cn(
        'kante-anim-pop inline-flex items-center gap-1 rounded-full bg-[#F5C518] py-1 pl-3 pr-1 text-[#121826]',
        isRiso
          ? 'border-[2px] border-[#121826] shadow-[4px_4px_0_#121826] -rotate-[1.2deg]'
          : 'border border-[#121826]/10 shadow-[0_8px_22px_rgba(18,24,38,0.22)]',
        className,
      )}
    >
      <button
        type="button"
        onClick={onClaim}
        className="inline-flex items-center gap-1.5 py-1 text-[12px] font-bold leading-none cursor-pointer"
      >
        <Zap size={14} strokeWidth={2.6} aria-hidden="true" />
        <span>{label}</span>
        <span className="rounded-full bg-[#121826] px-1.5 py-0.5 font-dm-mono text-[10px] font-medium text-[#F5C518] tabular-nums">
          {rewardText}
        </span>
      </button>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss daily claim pill for this session"
          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#121826]/70 hover:bg-[#121826]/10 hover:text-[#121826] cursor-pointer"
        >
          <X size={13} strokeWidth={2.5} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

export interface KanteDetachedDockProps {
  pageCount?: number;
  activePageIndex?: number;
  onSelectPage?: (index: number) => void;
  searchPlaceholder?: string;
  onMenuClick?: () => void;
  onSearchClick?: () => void;
  onHomeClick?: () => void;
  hasUnread?: boolean;
  /** Highlights which outer circle renders dark (Devlets active black/white swap). */
  activeSlot?: 'menu' | 'home';
  /** Optional inline CIDS Gold claim chip tucked inside the center Search pill. */
  showInlineClaim?: boolean;
  inlineClaimLabel?: string;
  onClaimClick?: () => void;
  variant?: 'sids' | 'hud' | 'riso';
  className?: string;
}

/**
 * Detached 3-piece mobile thumb dock inspired by Devlets:
 * `[Grid Circle] [Pure Search Pill] [Home Circle]` with active Black/White circle swap
 * and elongated pagination dots directly above.
 */
export function KanteDetachedDock({
  pageCount = 0,
  activePageIndex = 0,
  onSelectPage,
  searchPlaceholder = 'Search',
  onMenuClick,
  onSearchClick,
  onHomeClick,
  hasUnread = false,
  activeSlot = 'home',
  showInlineClaim = false,
  inlineClaimLabel = 'Claim',
  onClaimClick,
  variant = 'sids',
  className,
}: KanteDetachedDockProps) {
  const isRiso = variant === 'riso';
  const isSids = variant === 'sids';
  const menuActive = activeSlot === 'menu';
  const homeActive = activeSlot === 'home';

  const darkCircleClass = isRiso
    ? 'border-[2px] border-[var(--kante-border)] bg-[#121826] text-[#FFFFFF] shadow-[3px_3px_0_var(--kante-border)]'
    : isSids
      ? 'kante-sids-navy shadow-[0_4px_14px_rgba(18,24,38,0.16)]'
      : 'kante-hud-obsidian';

  const lightCircleClass = isRiso
    ? 'border-[2px] border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] shadow-[3px_3px_0_var(--kante-border)]'
    : isSids
      ? 'kante-sids-light'
      : 'kante-hud-light';

  return (
    <div data-slot="kante-detached-dock" className={cn('flex flex-col items-center gap-2.5', className)}>
      {pageCount > 1 ? (
        <div className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Workspace pages">
          {Array.from({ length: pageCount }).map((_, idx) => {
            const active = idx === activePageIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Page ${idx + 1} of ${pageCount}`}
                onClick={() => onSelectPage?.(idx)}
                className={cn(
                  'h-[5px] rounded-full transition-all duration-200 cursor-pointer',
                  active
                    ? isRiso
                      ? 'w-5 bg-[#121826] dark:bg-[#F4EFE4]'
                      : isSids
                        ? 'w-5 bg-[#F5C518] ring-1 ring-[#121826]/20'
                        : 'w-5 bg-[var(--kante-ink)]'
                    : 'w-[5px] bg-[var(--kante-ink)]/25 hover:bg-[var(--kante-ink)]/45',
                )}
              />
            );
          })}
        </div>
      ) : null}

      <div className="flex w-full items-center gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open Crew menu"
          aria-pressed={menuActive}
          className={cn(
            'relative inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full cursor-pointer transition-all duration-200 active:scale-95',
            menuActive ? darkCircleClass : lightCircleClass,
          )}
        >
          <LayoutGrid size={19} strokeWidth={2.1} aria-hidden="true" />
          {hasUnread ? (
            <span
              className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#121826] bg-[#F5C518]"
              aria-hidden="true"
            />
          ) : null}
        </button>

        <div
          className={cn(
            'flex h-[48px] min-w-0 flex-1 items-center gap-2 rounded-full pl-3.5 pr-1.5',
            isRiso
              ? 'border-[2px] border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] shadow-[3px_3px_0_var(--kante-border)]'
              : isSids
                ? 'kante-sids-light'
                : 'kante-hud-light',
          )}
        >
          <button
            type="button"
            onClick={onSearchClick}
            className="flex min-w-0 flex-1 items-center gap-2 text-left text-[13px] font-medium opacity-75 hover:opacity-100 cursor-pointer"
          >
            <Search size={16} className="shrink-0" aria-hidden="true" />
            <span className="truncate">{searchPlaceholder}</span>
          </button>

          {showInlineClaim ? (
            <button
              type="button"
              onClick={onClaimClick}
              className="inline-flex h-[36px] shrink-0 items-center gap-1 rounded-full border-[1.5px] border-[#121826] bg-[#F5C518] px-2.5 text-[11.5px] font-bold text-[#121826] cursor-pointer transition-transform hover:scale-[1.03] active:scale-[0.96]"
            >
              <Zap size={12.5} strokeWidth={2.6} aria-hidden="true" />
              <span>{inlineClaimLabel}</span>
            </button>
          ) : null}
        </div>

        <button
          type="button"
          onClick={onHomeClick}
          aria-label="Go to Home"
          aria-pressed={homeActive}
          className={cn(
            'inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full cursor-pointer transition-all duration-200 active:scale-95',
            homeActive ? darkCircleClass : lightCircleClass,
          )}
        >
          <Home size={19} strokeWidth={2.1} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
