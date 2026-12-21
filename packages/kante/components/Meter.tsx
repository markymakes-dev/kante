import React from 'react';
import { cn } from '../utils';
import { KANTE_PIP_BG, normalizeKanteTone, type KanteTone } from './Stamp';

export interface KanteMeterSegment {
  value: number;
  tone: KanteTone | string;
  label?: string;
}

export interface KanteMeterProps {
  segments: KanteMeterSegment[];
  total: number;
  ariaLabel: string;
  size?: 'compact' | 'default';
  showLegend?: boolean;
  className?: string;
}

export const KanteMeter: React.FC<KanteMeterProps> = ({
  segments,
  total,
  ariaLabel,
  size = 'default',
  showLegend = false,
  className,
}) => {
  const safeTotal = Math.max(0, total);
  const normalized = segments
    .map((seg) => ({
      ...seg,
      value: Math.max(0, Number.isFinite(seg.value) ? seg.value : 0),
      tone: normalizeKanteTone(seg.tone),
    }))
    .filter((seg) => seg.value > 0);

  const filledSum = normalized.reduce((acc, seg) => acc + seg.value, 0);
  const pct = safeTotal > 0 ? Math.min(100, Math.round((filledSum / safeTotal) * 100)) : 0;

  let remainingPct = 100;
  const renderedSegments = normalized
    .map((seg, idx) => {
      const rawPct = safeTotal > 0 ? (seg.value / safeTotal) * 100 : 0;
      const widthPct = Math.min(remainingPct, Math.max(0, rawPct));
      remainingPct = Math.max(0, remainingPct - widthPct);
      return { ...seg, key: `${seg.label ?? seg.tone}-${idx}`, widthPct };
    })
    .filter((seg) => seg.widthPct > 0);

  return (
    <div data-slot="kante-meter" className={cn('space-y-1.5', className)}>
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel}
        className={cn(
          'flex w-full overflow-hidden rounded-[4px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)]',
          size === 'compact' ? 'h-2.5' : 'h-3.5',
        )}
      >
        {renderedSegments.map((seg, idx) => {
          const isLastSegment = idx === renderedSegments.length - 1;
          const fillsTrack = remainingPct < 0.5;
          return (
            <div
              key={seg.key}
              title={seg.label}
              className={cn(
                'h-full transition-[width] duration-200',
                KANTE_PIP_BG[seg.tone],
                (!isLastSegment || !fillsTrack) && 'border-r border-[var(--kante-border)]',
              )}
              style={{ width: `${seg.widthPct}%` }}
            />
          );
        })}
      </div>

      {showLegend && normalized.some((s) => s.label) ? (
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] text-[var(--kante-ink-muted)]">
          {normalized
            .filter((s) => s.label)
            .map((seg, idx) => (
              <span key={`${seg.label}-${idx}`} className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-[7px] w-[7px] rounded-[2px] border border-[var(--kante-border)]',
                    KANTE_PIP_BG[seg.tone],
                  )}
                />
                <span>{seg.label}</span>
              </span>
            ))}
        </div>
      ) : null}
    </div>
  );
};
