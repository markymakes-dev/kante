import type { ReactNode } from 'react';
import { ArrowRight, Check, Landmark, Plus, Receipt, Zap } from 'lucide-react';
import { cn } from '../utils';

/**
 * Official LevelUpSIDS `02 HEX BOLT` emblem:
 * Midnight Navy hexagon + CIDS Golden Yellow lightning bolt breaking slightly past the frame.
 */
export function KanteHexBoltMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      data-slot="kante-hex-bolt"
      aria-hidden="true"
      className={cn('shrink-0', className)}
    >
      <polygon
        points="16,2 28,9 28,23 16,30 4,23 4,9"
        fill="#121826"
        stroke="rgba(244,241,232,0.22)"
        strokeWidth="1.2"
      />
      <path
        d="M18.6 3.5L9.5 17.4H15.4L13.1 28.5L22.5 14.3H16.5L18.6 3.5Z"
        fill="#F5C518"
      />
    </svg>
  );
}

export interface KanteGoalRingCardProps {
  title: string;
  icon?: ReactNode;
  percent: number;
  currentText: string;
  targetText: string;
  caption: string;
  accentColor?: string;
  className?: string;
}

/**
 * Devlets `Ramen Line`-inspired goal progress module styled in LevelUpSIDS identity.
 */
export function KanteGoalRingCard({
  title,
  icon,
  percent,
  currentText,
  targetText,
  caption,
  accentColor = '#F5C518',
  className,
}: KanteGoalRingCardProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));

  return (
    <div
      data-slot="kante-goal-ring-card"
      className={cn('kante-sids-light flex min-w-0 flex-col gap-3 rounded-[28px] p-4', className)}
    >
      <div className="flex min-w-0 items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          {icon ? (
            <span
              className="kante-sids-pill-row inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
              aria-hidden="true"
            >
              {icon}
            </span>
          ) : null}
          <h3 className="truncate text-[13.5px] font-semibold tracking-[-0.01em]">{title}</h3>
        </div>
        <span
          className="shrink-0 font-dm-mono text-[10px] font-medium tabular-nums"
          style={{ color: 'var(--kante-sids-light-sub)' }}
        >
          {clamped}%
        </span>
      </div>

      <div className="flex items-center gap-3.5">
        <div className="relative h-[66px] w-[66px] shrink-0">
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="var(--kante-sids-pill-row)"
              strokeWidth="10"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke={accentColor}
              strokeWidth="10"
              pathLength="1"
              strokeDasharray={`${clamped / 100} 1`}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
              style={{ transition: 'stroke-dasharray 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
            />
          </svg>
          <span className="font-doto absolute inset-0 flex items-center justify-center text-[15px] font-extrabold leading-none tabular-nums">
            {clamped}%
          </span>
        </div>

        <div className="min-w-0 flex-1 space-y-0.5">
          <p className="font-doto truncate text-[23px] font-extrabold leading-none tracking-[-0.03em] tabular-nums">
            {currentText}
          </p>
          <p
            className="truncate font-dm-mono text-[11px] font-medium tabular-nums"
            style={{ color: 'var(--kante-sids-light-sub)' }}
          >
            {targetText}
          </p>
        </div>
      </div>

      <p
        className="truncate text-[11.5px] font-medium"
        style={{ color: 'var(--kante-sids-light-sub)' }}
      >
        {caption}
      </p>
    </div>
  );
}

export interface KanteFundExpenseItem {
  id: string;
  vendor: string;
  orNumber: string;
  uploadedBy: string;
  amount: number;
  verified: boolean;
}

export interface KanteCommitteeFundCardProps {
  committeeName: string;
  bankLabel: string;
  statusLabel: string;
  transferredAmount: number;
  expensesAmount: number;
  recentExpenses: KanteFundExpenseItem[];
  onLogReceipt?: () => void;
  onViewAll?: () => void;
  className?: string;
}

function formatPhp(amount: number): string {
  return `₱${Math.round(amount).toLocaleString()}`;
}

/**
 * Committee Bank Account & Expense Transparency Module.
 * Displays masked bank account (`LandBank •••4821`), transferred/spent/remaining totals,
 * and recent receipt-backed expenses (`●` verified / `○` pending head check).
 */
export function KanteCommitteeFundCard({
  committeeName,
  bankLabel,
  statusLabel,
  transferredAmount,
  expensesAmount,
  recentExpenses,
  onLogReceipt,
  onViewAll,
  className,
}: KanteCommitteeFundCardProps) {
  const remaining = Math.max(0, transferredAmount - expensesAmount);
  const pctSpent =
    transferredAmount > 0 ? Math.min(100, Math.round((expensesAmount / transferredAmount) * 100)) : 0;
  const ringColor = pctSpent >= 90 ? '#E11D48' : pctSpent >= 70 ? '#EA580C' : '#047857';

  return (
    <div
      data-slot="kante-committee-fund"
      className={cn('kante-sids-light flex min-w-0 flex-col gap-3 rounded-[28px] p-4', className)}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="kante-sids-pill-row inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
            aria-hidden="true"
          >
            <Landmark size={13} strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-[13.5px] font-semibold leading-tight tracking-[-0.01em]">
              Committee Fund
            </h3>
            <p
              className="truncate font-dm-mono text-[9.5px] font-medium leading-tight"
              style={{ color: 'var(--kante-sids-light-sub)' }}
            >
              {committeeName} · {bankLabel}
            </p>
          </div>
        </div>
        <span className="kante-sids-pill-row inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 font-dm-mono text-[10px] font-medium">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
            aria-hidden="true"
          />
          <span>{statusLabel}</span>
        </span>
      </div>

      {/* Ring + 3 Tabular Peso Figures */}
      <div className="flex items-center gap-3">
        <div className="relative h-[58px] w-[58px] shrink-0">
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="var(--kante-sids-pill-row)"
              strokeWidth="10"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke={ringColor}
              strokeWidth="10"
              pathLength="1"
              strokeDasharray={`${pctSpent / 100} 1`}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
            />
          </svg>
          <span className="font-doto absolute inset-0 flex items-center justify-center text-[13px] font-extrabold leading-none tabular-nums">
            {pctSpent}%
          </span>
        </div>

        <div className="grid min-w-0 flex-1 grid-cols-3 gap-1.5">
          <div className="min-w-0">
            <p
              className="truncate font-dm-mono text-[9px] uppercase tracking-[0.04em]"
              style={{ color: 'var(--kante-sids-light-sub)' }}
            >
              In Bank
            </p>
            <p className="truncate font-mono text-[12px] font-bold tabular-nums leading-tight mt-0.5">
              {formatPhp(transferredAmount)}
            </p>
          </div>
          <div className="min-w-0">
            <p
              className="truncate font-dm-mono text-[9px] uppercase tracking-[0.04em]"
              style={{ color: 'var(--kante-sids-light-sub)' }}
            >
              Spent
            </p>
            <p className="truncate font-mono text-[12px] font-bold tabular-nums leading-tight mt-0.5">
              {formatPhp(expensesAmount)}
            </p>
          </div>
          <div className="min-w-0">
            <p
              className="truncate font-dm-mono text-[9px] uppercase tracking-[0.04em]"
              style={{ color: 'var(--kante-sids-light-sub)' }}
            >
              Left
            </p>
            <p
              className="truncate font-mono text-[12px] font-bold tabular-nums leading-tight mt-0.5"
              style={{ color: 'var(--kante-emerald-text)' }}
            >
              {formatPhp(remaining)}
            </p>
          </div>
        </div>
      </div>

      {/* Receipt-backed Expense Rows */}
      <div className="flex flex-col gap-1.5">
        {recentExpenses.map((exp) => (
          <div
            key={exp.id}
            className="kante-sids-pill-row flex min-w-0 items-center justify-between gap-2 rounded-full px-3 py-2"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2">
              {exp.verified ? (
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]"
                  title="Verified receipt"
                  aria-hidden="true"
                />
              ) : (
                <span
                  className="h-2 w-2 shrink-0 rounded-full border-[1.75px] border-[#EA580C]"
                  title="Pending head check"
                  aria-hidden="true"
                />
              )}
              <div className="min-w-0">
                <p className="truncate text-[11.5px] font-semibold leading-tight">{exp.vendor}</p>
                <p
                  className="truncate font-dm-mono text-[9.5px] leading-tight"
                  style={{ color: 'var(--kante-sids-light-sub)' }}
                >
                  OR #{exp.orNumber} · {exp.uploadedBy}
                </p>
              </div>
            </div>
            <span className="shrink-0 font-mono text-[11.5px] font-bold tabular-nums">
              {formatPhp(exp.amount)}
            </span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1 text-[11px] font-semibold opacity-80 hover:opacity-100 cursor-pointer"
        >
          <Receipt size={12.5} aria-hidden="true" />
          <span>View all receipts</span>
        </button>
        <button
          type="button"
          onClick={onLogReceipt}
          className="inline-flex items-center gap-1 rounded-full bg-[#121826] px-2.5 py-1 text-[10.5px] font-bold text-[#F5C518] cursor-pointer transition-transform hover:scale-[1.03] active:scale-95"
        >
          <Plus size={12} strokeWidth={2.6} aria-hidden="true" />
          <span>Log receipt</span>
        </button>
      </div>
    </div>
  );
}

export interface KanteUpcomingEventItem {
  id: string;
  countdown: string;
  title: string;
  detail: string;
  isLive?: boolean;
}

export interface KanteUpcomingCardProps {
  title: string;
  icon?: ReactNode;
  events: KanteUpcomingEventItem[];
  className?: string;
}

/**
 * Devlets `Upcoming CTFs` pattern: dark Navy squircle where the first/imminent event
 * stands out as a crisp solid CIDS Gold (if live) or White pill.
 */
export function KanteUpcomingCard({ title, icon, events, className }: KanteUpcomingCardProps) {
  return (
    <div
      data-slot="kante-upcoming-card"
      className={cn('kante-sids-navy flex min-w-0 flex-col gap-2.5 rounded-[28px] p-4', className)}
    >
      <div className="flex items-center gap-2">
        {icon ? (
          <span
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
            style={{ backgroundColor: 'var(--kante-sids-navy-hi)' }}
            aria-hidden="true"
          >
            {icon}
          </span>
        ) : null}
        <h3 className="truncate text-[13.5px] font-semibold tracking-[-0.01em]">{title}</h3>
      </div>

      <div className="flex flex-col gap-1.5">
        {events.map((ev, idx) => {
          const isFeatured = idx === 0;
          return (
            <div
              key={ev.id}
              className={cn(
                'flex min-w-0 items-center gap-2.5 rounded-full px-3 py-2',
                isFeatured
                  ? ev.isLive
                    ? 'bg-[#F5C518] text-[#121826]'
                    : 'bg-[#FFFFFF] text-[#121826]'
                  : 'text-[var(--kante-sids-navy-fg)]',
              )}
              style={isFeatured ? undefined : { backgroundColor: 'var(--kante-sids-navy-hi)' }}
            >
              <span className="font-doto w-9 shrink-0 text-center text-[13px] font-extrabold leading-none tabular-nums">
                {ev.countdown}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-semibold leading-tight">{ev.title}</p>
                <p
                  className="truncate font-dm-mono text-[9.5px] leading-tight"
                  style={{
                    color: isFeatured ? 'rgba(18, 24, 38, 0.72)' : 'var(--kante-sids-navy-sub)',
                  }}
                >
                  {ev.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export interface KanteQuickLauncherItem {
  id: string;
  label: string;
  icon: ReactNode;
  accent?: string;
  badge?: boolean;
  onClick?: () => void;
}

/**
 * Devlets 5-icon stadium launcher pill in Midnight Navy.
 */
export function KanteQuickLauncher({
  items,
  className,
}: {
  items: KanteQuickLauncherItem[];
  className?: string;
}) {
  return (
    <div
      data-slot="kante-quick-launcher"
      className={cn('kante-sids-navy flex items-center justify-between gap-1 rounded-full p-2', className)}
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={item.onClick}
          title={item.label}
          aria-label={item.label}
          className="relative inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full transition-transform duration-150 hover:scale-105 active:scale-95 cursor-pointer"
          style={{
            backgroundColor: 'var(--kante-sids-navy-hi)',
            color: item.accent ?? 'var(--kante-sids-navy-fg)',
          }}
        >
          {item.icon}
          {item.badge ? (
            <span
              className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#F5C518]"
              aria-hidden="true"
            />
          ) : null}
        </button>
      ))}
    </div>
  );
}

export interface KanteActionPillProps {
  claimed?: boolean;
  title: string;
  subtitle: string;
  rewardText?: string;
  onClick?: () => void;
  className?: string;
}

/**
 * Devlets 8/9 action pill with circular `→` button, morphing into a calm checkmark pill once claimed.
 */
export function KanteActionPill({
  claimed = false,
  title,
  subtitle,
  rewardText = '+15V',
  onClick,
  className,
}: KanteActionPillProps) {
  if (claimed) {
    return (
      <div
        data-slot="kante-action-pill"
        className={cn(
          'kante-sids-light flex min-w-0 items-center justify-between gap-3 rounded-full px-3.5 py-2.5',
          className,
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#10B981]/15"
            style={{ color: 'var(--kante-emerald-text)' }}
            aria-hidden="true"
          >
            <Check size={16} strokeWidth={2.6} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-semibold leading-tight">{title}</p>
            <p
              className="truncate font-dm-mono text-[10px]"
              style={{ color: 'var(--kante-sids-light-sub)' }}
            >
              {subtitle}
            </p>
          </div>
        </div>
        <span
          className="font-doto shrink-0 text-[14px] font-extrabold tabular-nums"
          style={{ color: 'var(--kante-emerald-text)' }}
        >
          {rewardText}
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      data-slot="kante-action-pill"
      className={cn(
        'kante-sids-navy flex w-full min-w-0 items-center justify-between gap-3 rounded-full py-2 pl-4 pr-2 text-left cursor-pointer transition-transform hover:scale-[1.01] active:scale-[0.99]',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <Zap size={16} strokeWidth={2.4} className="shrink-0 text-[#F5C518]" aria-hidden="true" />
        <div className="min-w-0">
          <p className="truncate text-[12.5px] font-bold leading-tight">{title}</p>
          <p
            className="truncate font-dm-mono text-[10px]"
            style={{ color: 'var(--kante-sids-navy-sub)' }}
          >
            {subtitle}
          </p>
        </div>
      </div>
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5C518] text-[#121826]">
        <ArrowRight size={16} strokeWidth={2.6} aria-hidden="true" />
      </span>
    </button>
  );
}

export interface KanteModuleEmptyStateProps {
  title: string;
  description: string;
  ctaLabel: string;
  onCtaClick?: () => void;
  className?: string;
}

/**
 * Devlets Home dashed wireframe empty state with uppercase `Doto` title and Midnight Navy pill CTA.
 */
export function KanteModuleEmptyState({
  title,
  description,
  ctaLabel,
  onCtaClick,
  className,
}: KanteModuleEmptyStateProps) {
  return (
    <div
      data-slot="kante-module-empty-state"
      className={cn('flex flex-col items-center justify-center py-8 text-center', className)}
    >
      {/* Dashed wireframe silhouette echoing modular HUD shapes */}
      <div className="mb-5 grid w-[196px] grid-cols-2 gap-2.5" aria-hidden="true">
        <div className="row-span-2 h-[106px] rounded-[24px] border-[1.5px] border-dashed border-[var(--kante-ink)]/28" />
        <div className="flex h-[48px] items-center rounded-full border-[1.5px] border-dashed border-[var(--kante-ink)]/28 px-2">
          <span className="kante-sids-navy inline-flex h-7 w-7 items-center justify-center rounded-full">
            <Plus size={14} strokeWidth={2.6} />
          </span>
        </div>
        <div className="flex h-[48px] items-center justify-between gap-2">
          <span className="h-[44px] w-[44px] rounded-full border-[1.5px] border-dashed border-[var(--kante-ink)]/28" />
          <span className="h-[44px] w-[44px] rounded-full border-[1.5px] border-dashed border-[var(--kante-ink)]/28" />
        </div>
      </div>

      <h3 className="font-doto text-[20px] font-extrabold uppercase tracking-[0.04em]">
        {title}
      </h3>
      <p className="mt-2 max-w-[230px] text-[12px] leading-relaxed text-[var(--kante-ink-muted)]">
        {description}
      </p>

      <button
        type="button"
        onClick={onCtaClick}
        className="kante-sids-navy mt-5 inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[12.5px] font-bold cursor-pointer transition-transform hover:scale-[1.03] active:scale-95"
      >
        {ctaLabel}
      </button>
    </div>
  );
}
