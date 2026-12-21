import type { ReactNode } from 'react';
import { Progress } from '@base-ui/react/progress';
import { Info, X } from 'lucide-react';
import { cn } from '../utils';

export interface KanteProgressProps {
  value: number | null;
  max?: number;
  label?: string;
  showValue?: boolean;
  mode?: 'default' | 'stepped';
  steps?: number;
  tone?: 'accent' | 'emerald' | 'cobalt' | 'orange' | 'crimson';
  size?: 'sm' | 'md';
  className?: string;
}

const PROG_FILL: Record<NonNullable<KanteProgressProps['tone']>, string> = {
  accent: 'bg-[var(--kante-accent)]',
  emerald: 'bg-[#047857]',
  cobalt: 'bg-[#2563EB]',
  orange: 'bg-[#EA580C]',
  crimson: 'bg-[#9F1239]',
};

export function KanteProgress({
  value,
  max = 100,
  label,
  showValue = true,
  mode = 'default',
  steps = 10,
  tone = 'accent',
  size = 'md',
  className,
}: KanteProgressProps) {
  const isIndeterminate = value === null;
  const pct =
    value === null ? 0 : Math.min(100, Math.max(0, Math.round((value / Math.max(1, max)) * 100)));

  if (mode === 'stepped' && !isIndeterminate) {
    const activeSteps = Math.round((pct / 100) * steps);
    return (
      <div data-slot="kante-progress" className={cn('space-y-1.5', className)}>
        {label || showValue ? (
          <div className="flex items-center justify-between gap-2 text-[12px] font-semibold">
            <span className="text-[var(--kante-ink-muted)]">{label}</span>
            {showValue ? (
              <span className="font-mono font-bold tabular-nums text-[var(--kante-ink)]">{pct}%</span>
            ) : null}
          </div>
        ) : null}
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label ?? 'Progress'}
          className="grid gap-1"
          style={{ gridTemplateColumns: `repeat(${steps}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: steps }, (_, idx) => (
            <span
              key={idx}
              className={cn(
                'rounded-[2px] border border-[var(--kante-border)] transition-colors duration-150',
                size === 'sm' ? 'h-2' : 'h-3',
                idx < activeSteps ? PROG_FILL[tone] : 'bg-[var(--kante-surface-subtle)]',
              )}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <Progress.Root
      data-slot="kante-progress"
      value={value}
      max={max}
      className={cn('w-full space-y-1.5', className)}
    >
      {label || (showValue && !isIndeterminate) ? (
        <div className="flex items-center justify-between gap-2 text-[12px] font-semibold">
          {label ? (
            <Progress.Label className="text-[var(--kante-ink-muted)]">{label}</Progress.Label>
          ) : (
            <span />
          )}
          {showValue && !isIndeterminate ? (
            <Progress.Value className="font-mono font-bold tabular-nums text-[var(--kante-ink)]" />
          ) : null}
        </div>
      ) : null}
      <Progress.Track
        className={cn(
          'relative w-full overflow-hidden rounded-[4px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)]',
          size === 'sm' ? 'h-2' : 'h-3',
        )}
      >
        {isIndeterminate ? (
          <div className={cn('kante-indeterminate-bar h-full w-1/3', PROG_FILL[tone])} />
        ) : (
          <Progress.Indicator
            className={cn('h-full transition-[width] duration-200', PROG_FILL[tone])}
          />
        )}
      </Progress.Track>
    </Progress.Root>
  );
}

export interface KanteRadialProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  showTicks?: boolean;
  tone?: 'accent' | 'emerald' | 'cobalt' | 'orange' | 'crimson';
  className?: string;
}

const STROKE_HEX = {
  accent: 'var(--kante-accent)',
  emerald: '#047857',
  cobalt: '#2563EB',
  orange: '#EA580C',
  crimson: '#9F1239',
};

export function KanteRadialProgress({
  value,
  max = 100,
  size = 96,
  strokeWidth = 9,
  label,
  showTicks = true,
  tone = 'accent',
  className,
}: KanteRadialProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / Math.max(1, max)) * 100));
  const r = (size - strokeWidth - 6) / 2;
  const cx = size / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - pct / 100);

  return (
    <div
      data-slot="kante-radial-progress"
      className={cn('inline-flex flex-col items-center gap-1.5', className)}
    >
      <div
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Radial progress'}
        className="relative inline-flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
          {showTicks
            ? Array.from({ length: 12 }, (_, idx) => {
                const angle = (idx * 30 * Math.PI) / 180;
                const x1 = cx + Math.cos(angle) * (size / 2 - 2);
                const y1 = cx + Math.sin(angle) * (size / 2 - 2);
                const x2 = cx + Math.cos(angle) * (size / 2 - 5);
                const y2 = cx + Math.sin(angle) * (size / 2 - 5);
                return (
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="var(--kante-divider)"
                    strokeWidth={1.5}
                  />
                );
              })
            : null}
          <circle
            cx={cx}
            cy={cx}
            r={r}
            fill="none"
            stroke="var(--kante-surface-subtle)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={cx}
            cy={cx}
            r={r}
            fill="none"
            stroke={STROKE_HEX[tone]}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="butt"
            transform={`rotate(-90 ${cx} ${cx})`}
            className="transition-[stroke-dashoffset] duration-300"
          />
          <circle
            cx={cx}
            cy={cx}
            r={r + strokeWidth / 2}
            fill="none"
            stroke="var(--kante-border)"
            strokeWidth={1.25}
          />
        </svg>
        <span className="absolute font-mono text-[15px] font-bold tabular-nums text-[var(--kante-ink)]">
          {Math.round(pct)}%
        </span>
      </div>
      {label ? (
        <span className="font-mono text-[11px] font-bold text-[var(--kante-ink-muted)]">{label}</span>
      ) : null}
    </div>
  );
}

export interface KanteTopProgressProps {
  active: boolean;
  fixed?: boolean;
  className?: string;
}

export function KanteTopProgress({ active, fixed = true, className }: KanteTopProgressProps) {
  if (!active) return null;
  return (
    <div
      data-slot="kante-top-progress"
      role="status"
      aria-label="Loading"
      className={cn(
        'h-[3px] w-full overflow-hidden bg-[var(--kante-surface-subtle)]',
        fixed ? 'fixed inset-x-0 top-0 z-[150]' : 'relative rounded-[2px]',
        className,
      )}
    >
      <div className="kante-indeterminate-bar h-full w-1/3 bg-[var(--kante-accent)]" />
    </div>
  );
}

export type KanteLoaderVariant =
  | 'hex-pulse'
  | 'block-step'
  | 'equalizer'
  | 'dot-matrix'
  | 'chamfer-ring'
  | 'bars';

export interface KanteLoaderProps {
  variant?: KanteLoaderVariant;
  size?: number;
  label?: string;
  className?: string;
}

export function KanteLoader({
  variant = 'hex-pulse',
  size = 28,
  label,
  className,
}: KanteLoaderProps) {
  return (
    <span
      data-slot="kante-loader"
      role="status"
      aria-label={label ?? 'Loading'}
      className={cn('inline-flex items-center gap-2.5 text-[var(--kante-ink)]', className)}
    >
      {variant === 'hex-pulse' ? (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="kante-pulse-hex">
          <polygon
            points="16,2 28,9 28,23 16,30 4,23 4,9"
            fill="var(--kante-accent)"
            stroke="#121826"
            strokeWidth="2.5"
            strokeLinejoin="miter"
          />
          <rect x="13" y="13" width="6" height="6" fill="#121826" />
        </svg>
      ) : variant === 'chamfer-ring' ? (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="kante-spin">
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="4"
            fill="none"
            stroke="var(--kante-divider)"
            strokeWidth="3"
          />
          <path
            d="M4 16V8a4 4 0 0 1 4-4h8"
            fill="none"
            stroke="var(--kante-accent)"
            strokeWidth="3.5"
            strokeLinecap="square"
          />
        </svg>
      ) : variant === 'block-step' ? (
        <span className="inline-flex items-center gap-1" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="rounded-[2px] border border-[var(--kante-border)] bg-[var(--kante-accent)]"
              style={{
                width: Math.max(5, Math.round(size / 4.2)),
                height: Math.max(12, Math.round(size * 0.62)),
                animation: `kanteBlockStep 0.9s ${i * 0.14}s ease-in-out infinite`,
              }}
            />
          ))}
        </span>
      ) : variant === 'equalizer' ? (
        <span className="inline-flex items-end gap-0.5" style={{ height: size }} aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="w-1.5 origin-bottom rounded-[1px] bg-[var(--kante-ink)]"
              style={{
                height: '100%',
                animation: `kanteEqualizer 0.85s ${i * 0.11}s ease-in-out infinite`,
              }}
            />
          ))}
        </span>
      ) : variant === 'dot-matrix' ? (
        <span className="grid grid-cols-3 gap-0.5" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <span
              key={i}
              className="rounded-[1px] bg-[var(--kante-ink)]"
              style={{
                width: Math.max(4, Math.round(size / 4.5)),
                height: Math.max(4, Math.round(size / 4.5)),
                animation: `kanteBlockStep 1.1s ${(i % 3 + Math.floor(i / 3)) * 0.14}s ease-in-out infinite`,
              }}
            />
          ))}
        </span>
      ) : (
        <span className="inline-flex items-center gap-1" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-2 w-2 rounded-[2px] border border-[#121826] bg-[var(--kante-accent)]"
              style={{
                animation: `kanteBlockStep 0.75s ${i * 0.16}s ease-in-out infinite`,
              }}
            />
          ))}
        </span>
      )}
      {label ? (
        <span className="font-mono text-[12px] font-bold text-[var(--kante-ink-muted)]">{label}</span>
      ) : null}
    </span>
  );
}

export interface KanteSkeletonProps {
  variant?: 'line' | 'card' | 'kpi' | 'table';
  lines?: number;
  className?: string;
}

export function KanteSkeleton({ variant = 'card', lines = 3, className }: KanteSkeletonProps) {
  if (variant === 'line') {
    return (
      <div
        data-slot="kante-skeleton"
        aria-hidden="true"
        className={cn('h-4 w-full animate-pulse rounded-[4px] bg-[var(--kante-divider)]', className)}
      />
    );
  }
  if (variant === 'kpi') {
    return (
      <div
        data-slot="kante-skeleton"
        aria-busy="true"
        aria-label="Loading metric"
        className={cn(
          'rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] p-4 space-y-2.5',
          className,
        )}
      >
        <div className="h-3 w-20 animate-pulse rounded-[3px] bg-[var(--kante-divider)]" />
        <div className="h-7 w-28 animate-pulse rounded-[4px] bg-[color-mix(in_srgb,var(--kante-accent)_28%,var(--kante-surface-subtle))]" />
        <div className="h-3 w-36 animate-pulse rounded-[3px] bg-[var(--kante-divider)]" />
      </div>
    );
  }
  if (variant === 'table') {
    return (
      <div
        data-slot="kante-skeleton"
        aria-busy="true"
        aria-label="Loading table"
        className={cn(
          'overflow-hidden rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] divide-y divide-[var(--kante-divider)]',
          className,
        )}
      >
        <div className="h-10 bg-[var(--kante-surface-subtle)] px-4 flex items-center gap-4">
          <div className="h-3 w-24 animate-pulse rounded-[3px] bg-[var(--kante-divider)]" />
          <div className="h-3 w-16 animate-pulse rounded-[3px] bg-[var(--kante-divider)]" />
          <div className="ml-auto h-3 w-14 animate-pulse rounded-[3px] bg-[var(--kante-divider)]" />
        </div>
        {Array.from({ length: lines }, (_, i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-3">
            <div className="h-4 w-4 animate-pulse rounded-[3px] bg-[var(--kante-divider)]" />
            <div className="h-4 flex-1 max-w-[200px] animate-pulse rounded-[3px] bg-[var(--kante-divider)]" />
            <div className="ml-auto h-4 w-16 animate-pulse rounded-[3px] bg-[var(--kante-divider)]" />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div
      data-slot="kante-skeleton"
      aria-busy="true"
      aria-label="Loading content"
      className={cn(
        'rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] p-5 space-y-3',
        className,
      )}
    >
      <div className="h-4 w-40 animate-pulse rounded-[4px] bg-[color-mix(in_srgb,var(--kante-accent)_28%,var(--kante-surface-subtle))]" />
      {Array.from({ length: lines }, (_, i) => (
        <div
          key={i}
          className="h-3.5 animate-pulse rounded-[3px] bg-[var(--kante-divider)]"
          style={{ width: `${92 - i * 16}%` }}
        />
      ))}
    </div>
  );
}

export interface KanteBannerProps {
  tone?: 'accent' | 'ink' | 'danger' | 'emerald';
  icon?: ReactNode;
  children: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
  className?: string;
}

const BANNER_STYLE = {
  accent: 'border-[#121826] bg-[var(--kante-accent)] text-[var(--kante-accent-fg)]',
  ink: 'border-[var(--kante-border)] bg-[#121826] text-[#F4F1E8]',
  danger: 'border-[#121826] bg-[#9F1239] text-[#FFFFFF]',
  emerald: 'border-[#121826] bg-[#047857] text-[#FFFFFF]',
};

export function KanteBanner({
  tone = 'accent',
  icon,
  children,
  action,
  onDismiss,
  className,
}: KanteBannerProps) {
  return (
    <div
      data-slot="kante-banner"
      role="status"
      className={cn(
        'flex flex-wrap items-center justify-between gap-3 rounded-[8px] border-[1.5px] px-4 py-2.5 text-[12.5px] font-bold',
        BANNER_STYLE[tone],
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        {icon ?? <Info size={15} aria-hidden="true" className="shrink-0" />}
        <div className="min-w-0">{children}</div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {action}
        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss banner"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] border border-current/35 hover:bg-black/10 cursor-pointer"
          >
            <X size={13} aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
