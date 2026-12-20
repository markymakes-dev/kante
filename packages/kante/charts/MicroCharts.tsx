import type { ReactNode } from 'react';
import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { cn } from '../utils';

export type KanteChartTone = 'gold' | 'cobalt' | 'emerald' | 'orange' | 'crimson' | 'ink';

export const KANTE_TONE_COLOR: Record<KanteChartTone, string> = {
  gold: '#F5C518',
  cobalt: '#2563EB',
  emerald: '#047857',
  orange: '#EA580C',
  crimson: '#9F1239',
  ink: 'var(--kante-ink)',
};

export interface KanteSparklineProps {
  data: number[];
  labels?: string[];
  variant?: 'line' | 'area' | 'bar';
  tone?: KanteChartTone;
  height?: number;
  className?: string;
  formatValue?: (val: number) => string;
  ariaLabel?: string;
}

export function KanteSparkline({
  data,
  labels,
  variant = 'line',
  tone = 'cobalt',
  height = 44,
  className,
  formatValue = (v) => v.toLocaleString(),
  ariaLabel = 'Trend sparkline',
}: KanteSparklineProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  if (data.length === 0) return null;

  const width = 180;
  const padY = 4;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const strokeColor = KANTE_TONE_COLOR[tone];

  const getX = (i: number) =>
    data.length === 1 ? width / 2 : (i / (data.length - 1)) * (width - 8) + 4;
  const getY = (v: number) =>
    height - padY - ((v - min) / span) * (height - padY * 2);

  const linePath = data
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(v).toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${getX(data.length - 1).toFixed(1)} ${height} L ${getX(0).toFixed(1)} ${height} Z`;

  return (
    <div
      data-slot="kante-sparkline"
      className={cn('relative inline-flex w-full min-w-0 flex-col gap-1', className)}
      onMouseLeave={() => setHoverIdx(null)}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={ariaLabel}
        style={{ height }}
        className="w-full overflow-visible"
      >
        {variant === 'bar' ? (
          data.map((v, i) => {
            const barW = Math.max(2, (width - 8) / data.length - 2);
            const barH = Math.max(3, ((v - Math.min(0, min)) / (max - Math.min(0, min) || 1)) * (height - 4));
            const x = 4 + i * ((width - 8) / data.length);
            return (
              <rect
                key={i}
                x={x}
                y={height - barH}
                width={barW}
                height={barH}
                rx={1.5}
                fill={hoverIdx === i ? '#F5C518' : strokeColor}
                opacity={hoverIdx === null || hoverIdx === i ? 1 : 0.45}
                onMouseEnter={() => setHoverIdx(i)}
                className="cursor-pointer transition-opacity"
              />
            );
          })
        ) : (
          <>
            {variant === 'area' ? (
              <path d={areaPath} fill={strokeColor} opacity={0.16} />
            ) : null}
            <path
              d={linePath}
              fill="none"
              stroke={strokeColor}
              strokeWidth={2.2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {data.map((v, i) => (
              <g key={i}>
                <rect
                  x={i === 0 ? 0 : (getX(i - 1) + getX(i)) / 2}
                  y={0}
                  width={
                    data.length === 1
                      ? width
                      : i === 0
                        ? (getX(1) - getX(0)) / 2 + 4
                        : i === data.length - 1
                          ? (getX(i) - getX(i - 1)) / 2 + 4
                          : (getX(i + 1) - getX(i - 1)) / 2
                  }
                  height={height}
                  fill="transparent"
                  onMouseEnter={() => setHoverIdx(i)}
                  className="cursor-pointer"
                />
                {hoverIdx === i ? (
                  <circle
                    cx={getX(i)}
                    cy={getY(v)}
                    r={4}
                    fill={strokeColor}
                    stroke="var(--kante-surface)"
                    strokeWidth={2}
                  />
                ) : null}
              </g>
            ))}
          </>
        )}
      </svg>
      {hoverIdx !== null ? (
        <div className="pointer-events-none absolute -top-7 right-0 rounded-[4px] border border-[var(--kante-border)] bg-[var(--kante-surface)] px-1.5 py-0.5 font-mono text-[10.5px] font-bold text-[var(--kante-ink)] shadow-[var(--kante-shadow-sm)] tabular-nums">
          {labels?.[hoverIdx] ? `${labels[hoverIdx]}: ` : ''}
          {formatValue(data[hoverIdx])}
        </div>
      ) : null}
    </div>
  );
}

export interface KanteBarListItem {
  key?: string;
  label: string;
  value: number;
  hint?: string;
  tone?: KanteChartTone;
}

export interface KanteBarListProps {
  items: KanteBarListItem[];
  formatValue?: (val: number) => string;
  className?: string;
}

export function KanteBarList({
  items,
  formatValue = (v) => v.toLocaleString(),
  className,
}: KanteBarListProps) {
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <div data-slot="kante-bar-list" className={cn('space-y-2.5', className)}>
      {items.map((item) => {
        const pct = Math.max(0, Math.min(100, (item.value / max) * 100));
        const fill = KANTE_TONE_COLOR[item.tone ?? 'gold'];
        return (
          <div key={item.key ?? item.label} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-[12.5px]">
              <span className="truncate font-semibold text-[var(--kante-ink)]">{item.label}</span>
              <span className="shrink-0 font-mono text-[12px] font-bold text-[var(--kante-ink)] tabular-nums">
                {formatValue(item.value)}
                {item.hint ? (
                  <span className="ml-1.5 font-normal text-[var(--kante-ink-muted)]">
                    {item.hint}
                  </span>
                ) : null}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-[4px] border border-[var(--kante-border)] bg-[var(--kante-surface-subtle)]">
              <div
                style={{ width: `${pct}%`, backgroundColor: fill }}
                className="h-full transition-[width] duration-300"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export type KanteTrackerStatus = 'ok' | 'warn' | 'down' | 'empty';

export interface KanteTrackerPoint {
  status: KanteTrackerStatus;
  tooltip: string;
}

export interface KanteTrackerProps {
  points: KanteTrackerPoint[];
  label?: string;
  className?: string;
}

const TRACKER_COLORS: Record<KanteTrackerStatus, string> = {
  ok: '#047857',
  warn: '#EA580C',
  down: '#9F1239',
  empty: 'var(--kante-neutral-5)',
};

export function KanteTracker({ points, label, className }: KanteTrackerProps) {
  const [active, setActive] = useState<KanteTrackerPoint | null>(null);
  return (
    <div data-slot="kante-tracker" className={cn('space-y-2', className)}>
      {(label || active) ? (
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold">
          <span className="uppercase tracking-wider text-[var(--kante-ink-muted)]">
            {label ?? 'Status history'}
          </span>
          <span className="truncate text-[var(--kante-ink)]">
            {active ? active.tooltip : `${points.filter((p) => p.status === 'ok').length}/${points.length} ok`}
          </span>
        </div>
      ) : null}
      <div
        role="group"
        aria-label={label ?? 'Status history tracker'}
        className="flex w-full gap-[3px]"
        onMouseLeave={() => setActive(null)}
      >
        {points.map((pt, idx) => (
          <button
            key={idx}
            type="button"
            title={pt.tooltip}
            aria-label={pt.tooltip}
            onMouseEnter={() => setActive(pt)}
            onFocus={() => setActive(pt)}
            style={{ backgroundColor: TRACKER_COLORS[pt.status] }}
            className="h-7 min-w-[4px] flex-1 rounded-[2px] border border-[#121826]/20 transition-transform hover:-translate-y-0.5 cursor-pointer"
          />
        ))}
      </div>
    </div>
  );
}

export interface KanteHeatmapProps {
  /** Array of values (0..4 intensity or any numeric scale). */
  values: number[];
  columns?: number;
  tone?: KanteChartTone;
  ariaLabel?: string;
  className?: string;
}

export function KanteHeatmap({
  values,
  columns = 12,
  tone = 'emerald',
  ariaLabel = 'Activity heatmap',
  className,
}: KanteHeatmapProps) {
  const max = Math.max(...values, 1);
  const base = KANTE_TONE_COLOR[tone];
  return (
    <div
      data-slot="kante-heatmap"
      role="img"
      aria-label={ariaLabel}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      className={cn('grid gap-1', className)}
    >
      {values.map((v, i) => {
        const ratio = Math.max(0, Math.min(1, v / max));
        const pct = v === 0 ? 0 : Math.round(20 + ratio * 80);
        return (
          <span
            key={i}
            title={`Cell ${i + 1}: ${v}`}
            style={{
              backgroundColor:
                v === 0
                  ? 'var(--kante-surface-subtle)'
                  : `color-mix(in srgb, ${base} ${pct}%, var(--kante-surface))`,
            }}
            className="aspect-square w-full rounded-[2px] border border-[var(--kante-divider)]"
          />
        );
      })}
    </div>
  );
}

export interface KanteRadialGaugeProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  tone?: KanteChartTone;
  label?: string;
  className?: string;
}

export function KanteRadialGauge({
  value,
  max = 100,
  size = 120,
  strokeWidth = 12,
  tone = 'gold',
  label,
  className,
}: KanteRadialGaugeProps) {
  const pct = Math.max(0, Math.min(1, max === 0 ? 0 : value / max));
  const r = (size - strokeWidth) / 2;
  const c = Math.PI * r; // 180° semicircle
  const offset = c * (1 - pct);
  const svgH = size / 2 + strokeWidth;

  return (
    <div
      data-slot="kante-radial-gauge"
      role="meter"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn('relative inline-flex flex-col items-center', className)}
    >
      <svg width={size} height={svgH} viewBox={`0 0 ${size} ${svgH}`} className="overflow-visible">
        <path
          d={`M ${strokeWidth / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
          fill="none"
          stroke="var(--kante-surface-subtle)"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />
        <path
          d={`M ${strokeWidth / 2} ${size / 2} A ${r} ${r} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
          fill="none"
          stroke={KANTE_TONE_COLOR[tone]}
          strokeWidth={strokeWidth}
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="butt"
          className="transition-[stroke-dashoffset] duration-300"
        />
      </svg>
      <div className="-mt-6 text-center">
        <div className="font-display text-[22px] font-bold leading-none tabular-nums text-[var(--kante-ink)]">
          {Math.round(pct * 100)}%
        </div>
        {label ? (
          <div className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
            {label}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export interface KanteStatCardProps {
  label: string;
  value: ReactNode;
  delta?: string;
  deltaTone?: 'up' | 'down' | 'flat';
  hint?: string;
  sparkline?: number[];
  sparklineTone?: KanteChartTone;
  className?: string;
}

export function KanteStatCard({
  label,
  value,
  delta,
  deltaTone = 'flat',
  hint,
  sparkline,
  sparklineTone = 'cobalt',
  className,
}: KanteStatCardProps) {
  const deltaClass =
    deltaTone === 'up'
      ? 'text-[var(--kante-emerald-text)]'
      : deltaTone === 'down'
        ? 'text-[var(--kante-crimson-text)]'
        : 'text-[var(--kante-ink-muted)]';

  return (
    <div
      data-slot="kante-stat-card"
      className={cn(
        'kante-card-sm flex min-w-0 flex-col justify-between gap-2.5 p-4',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
          {label}
        </p>
        {delta ? (
          <span
            className={cn(
              'inline-flex shrink-0 items-center gap-0.5 font-mono text-[11px] font-bold tabular-nums',
              deltaClass,
            )}
          >
            {deltaTone === 'up' ? (
              <ArrowUpRight size={12} aria-hidden="true" />
            ) : deltaTone === 'down' ? (
              <ArrowDownRight size={12} aria-hidden="true" />
            ) : (
              <Minus size={12} aria-hidden="true" />
            )}
            {delta}
          </span>
        ) : null}
      </div>

      <div className="font-display text-[26px] font-bold leading-none tracking-[-0.025em] tabular-nums text-[var(--kante-ink)]">
        {value}
      </div>

      {sparkline && sparkline.length > 0 ? (
        <KanteSparkline data={sparkline} variant="area" tone={sparklineTone} height={32} />
      ) : null}

      {hint ? (
        <p className="text-[11.5px] text-[var(--kante-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}
