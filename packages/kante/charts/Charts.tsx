import type { ReactNode } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { cn } from '../utils';

/** Swiss 5-ink chart palette (zero purple/violet). */
export const KANTE_CHART_COLORS = [
  '#F5C518', // Gold
  '#2563EB', // Cobalt
  '#047857', // Emerald
  '#EA580C', // Orange
  '#9F1239', // Crimson
  '#475569', // Slate
] as const;

export interface KanteChartSeries {
  key: string;
  label: string;
  color?: string;
}

export interface KanteChartContainerProps {
  title?: string;
  subtitle?: string;
  height?: number;
  legend?: KanteChartSeries[];
  className?: string;
  children: ReactNode;
}

export function KanteChartContainer({
  title,
  subtitle,
  height = 260,
  legend,
  className,
  children,
}: KanteChartContainerProps) {
  return (
    <div
      data-slot="kante-chart-container"
      className={cn(
        'kante-card-sm flex w-full min-w-0 flex-col gap-3 overflow-hidden p-4',
        className,
      )}
    >
      {(title || subtitle || legend) ? (
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 space-y-0.5">
            {title ? (
              <h3 className="font-display text-[15px] font-bold tracking-[-0.015em] text-[var(--kante-ink)]">
                {title}
              </h3>
            ) : null}
            {subtitle ? (
              <p className="text-[12px] text-[var(--kante-ink-muted)]">{subtitle}</p>
            ) : null}
          </div>
          {legend && legend.length > 0 ? (
            <div className="flex flex-wrap items-center gap-3">
              {legend.map((s, idx) => (
                <span
                  key={s.key}
                  className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-[var(--kante-ink-muted)]"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: s.color ?? KANTE_CHART_COLORS[idx % KANTE_CHART_COLORS.length] }}
                    className="inline-block h-2 w-2 rounded-[2px] border border-[#121826]/30"
                  />
                  {s.label}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      <div style={{ width: '100%', height }} className="min-w-0">
        {children}
      </div>
    </div>
  );
}

interface TooltipPayloadEntry {
  name?: string;
  value?: number | string;
  color?: string;
  dataKey?: string;
}

export function KanteChartTooltip({
  active,
  payload,
  label,
  formatValue,
}: {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string | number;
  formatValue?: (val: number | string) => string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-[8px] border-[length:var(--kante-edge-width)] border-[var(--kante-border-emphasis)] bg-[var(--kante-surface)] px-3 py-2 text-[12px] text-[var(--kante-ink)] shadow-[var(--kante-overlay-shadow)]">
      {label !== undefined ? (
        <p className="mb-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
          {label}
        </p>
      ) : null}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={String(entry.dataKey ?? idx)} className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 text-[var(--kante-ink-muted)]">
              <span
                aria-hidden="true"
                style={{ backgroundColor: entry.color ?? '#F5C518' }}
                className="inline-block h-2 w-2 rounded-[2px] border border-[#121826]/30"
              />
              {entry.name}
            </span>
            <span className="font-mono font-bold tabular-nums text-[var(--kante-ink)]">
              {entry.value !== undefined
                ? formatValue
                  ? formatValue(entry.value)
                  : String(entry.value)
                : '—'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

type ChartRow = Record<string, string | number>;

export interface KanteCartesianChartProps {
  data: ChartRow[];
  xKey: string;
  series: KanteChartSeries[];
  height?: number;
  stacked?: boolean;
  formatValue?: (val: number | string) => string;
  className?: string;
}

const AXIS_TICK = { fontSize: 11, fill: 'var(--kante-ink-muted)', fontFamily: 'var(--font-mono)' };

export function KanteBarChart({
  data,
  xKey,
  series,
  height = 240,
  stacked = false,
  formatValue,
  className,
}: KanteCartesianChartProps) {
  return (
    <div style={{ width: '100%', height }} className={cn('min-w-0', className)}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--kante-divider)" vertical={false} />
          <XAxis dataKey={xKey} tick={AXIS_TICK} axisLine={{ stroke: 'var(--kante-divider)' }} tickLine={false} />
          <YAxis tick={AXIS_TICK} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ fill: 'var(--kante-surface-subtle)', opacity: 0.7 }}
            content={<KanteChartTooltip formatValue={formatValue} />}
          />
          {series.map((s, idx) => (
            <Bar
              key={s.key}
              dataKey={s.key}
              name={s.label}
              stackId={stacked ? 'stack' : undefined}
              fill={s.color ?? KANTE_CHART_COLORS[idx % KANTE_CHART_COLORS.length]}
              stroke="var(--kante-surface)"
              strokeWidth={1}
              radius={[4, 4, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function KanteLineChart({
  data,
  xKey,
  series,
  height = 240,
  formatValue,
  className,
}: KanteCartesianChartProps) {
  return (
    <div style={{ width: '100%', height }} className={cn('min-w-0', className)}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--kante-divider)" vertical={false} />
          <XAxis dataKey={xKey} tick={AXIS_TICK} axisLine={{ stroke: 'var(--kante-divider)' }} tickLine={false} />
          <YAxis tick={AXIS_TICK} axisLine={false} tickLine={false} />
          <Tooltip content={<KanteChartTooltip formatValue={formatValue} />} />
          {series.map((s, idx) => {
            const stroke = s.color ?? KANTE_CHART_COLORS[idx % KANTE_CHART_COLORS.length];
            return (
              <Line
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.label}
                stroke={stroke}
                strokeWidth={2.5}
                dot={{ r: 3, fill: stroke, stroke: 'var(--kante-surface)', strokeWidth: 1.5 }}
                activeDot={{ r: 5 }}
              />
            );
          })}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function KanteAreaChart({
  data,
  xKey,
  series,
  height = 240,
  stacked = false,
  formatValue,
  className,
}: KanteCartesianChartProps) {
  return (
    <div style={{ width: '100%', height }} className={cn('min-w-0', className)}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--kante-divider)" vertical={false} />
          <XAxis dataKey={xKey} tick={AXIS_TICK} axisLine={{ stroke: 'var(--kante-divider)' }} tickLine={false} />
          <YAxis tick={AXIS_TICK} axisLine={false} tickLine={false} />
          <Tooltip content={<KanteChartTooltip formatValue={formatValue} />} />
          {series.map((s, idx) => {
            const color = s.color ?? KANTE_CHART_COLORS[idx % KANTE_CHART_COLORS.length];
            return (
              <Area
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.label}
                stackId={stacked ? 'a' : undefined}
                stroke={color}
                strokeWidth={2}
                fill={color}
                fillOpacity={0.18}
              />
            );
          })}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export interface KanteDonutDatum {
  name: string;
  value: number;
  color?: string;
}

export interface KanteDonutChartProps {
  data: KanteDonutDatum[];
  height?: number;
  formatValue?: (val: number | string) => string;
  className?: string;
}

export function KanteDonutChart({
  data,
  height = 240,
  formatValue,
  className,
}: KanteDonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  return (
    <div style={{ width: '100%', height }} className={cn('relative min-w-0', className)}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip content={<KanteChartTooltip formatValue={formatValue} />} />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={56}
            outerRadius={86}
            paddingAngle={2}
            stroke="var(--kante-surface)"
            strokeWidth={2}
          >
            {data.map((entry, idx) => (
              <Cell
                key={entry.name}
                fill={entry.color ?? KANTE_CHART_COLORS[idx % KANTE_CHART_COLORS.length]}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
          Total
        </span>
        <span className="font-display text-[20px] font-bold leading-tight tabular-nums text-[var(--kante-ink)]">
          {formatValue ? formatValue(total) : total.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

export interface KanteComposedChartProps {
  data: ChartRow[];
  xKey: string;
  barKey: string;
  barLabel: string;
  barColor?: string;
  lineKey: string;
  lineLabel: string;
  lineColor?: string;
  height?: number;
  formatValue?: (val: number | string) => string;
  className?: string;
}

export function KanteComposedChart({
  data,
  xKey,
  barKey,
  barLabel,
  barColor = '#F5C518',
  lineKey,
  lineLabel,
  lineColor = '#2563EB',
  height = 240,
  formatValue,
  className,
}: KanteComposedChartProps) {
  return (
    <div style={{ width: '100%', height }} className={cn('min-w-0', className)}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--kante-divider)" vertical={false} />
          <XAxis dataKey={xKey} tick={AXIS_TICK} axisLine={{ stroke: 'var(--kante-divider)' }} tickLine={false} />
          <YAxis tick={AXIS_TICK} axisLine={false} tickLine={false} />
          <Tooltip content={<KanteChartTooltip formatValue={formatValue} />} />
          <Bar dataKey={barKey} name={barLabel} fill={barColor} stroke="var(--kante-surface)" strokeWidth={1} radius={[4, 4, 0, 0]} />
          <Line type="monotone" dataKey={lineKey} name={lineLabel} stroke={lineColor} strokeWidth={2.5} dot={{ r: 3 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
