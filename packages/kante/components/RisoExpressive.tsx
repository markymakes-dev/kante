import { useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowRight, Award, Zap } from 'lucide-react';
import { cn } from '../utils';

export type RisoFillTone = 'gold' | 'emerald' | 'cobalt' | 'orange' | 'crimson' | 'cyan';

/**
 * Strictly Swiss + cyan spot-ink fills — zero purple/violet anywhere.
 */
export const RISO_FILL_HEX: Record<RisoFillTone, { fill: string; deep: string }> = {
  gold: { fill: '#FFD23F', deep: '#876500' },
  emerald: { fill: '#3CCF8E', deep: '#007A43' },
  cobalt: { fill: '#7B95FF', deep: '#2340B8' },
  orange: { fill: '#FF9A3C', deep: '#B25000' },
  crimson: { fill: '#FF6B5E', deep: '#B8200F' },
  cyan: { fill: '#4FD3DC', deep: '#0A7F88' },
};

export interface KanteBentoTileProps {
  tone: RisoFillTone;
  indexLabel: string;
  icon: ReactNode;
  title: string;
  subtitle?: string;
  ghostText: string;
  onClick?: () => void;
  className?: string;
}

/**
 * Vivid solid-color bento tile inspired by free300.pages.dev:
 * `.kante-on-fill` dark-ink lock + corner halftone dot fade + giant cropped ghost watermark.
 */
export function KanteBentoTile({
  tone,
  indexLabel,
  icon,
  title,
  subtitle,
  ghostText,
  onClick,
  className,
}: KanteBentoTileProps) {
  const palette = RISO_FILL_HEX[tone];
  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      data-slot="kante-bento-tile"
      className={cn(
        'kante-on-fill kante-halftone kante-riso-tile flex min-h-[126px] min-w-0 flex-col justify-between p-3.5 text-left',
        onClick && 'cursor-pointer',
        className,
      )}
      style={{ backgroundColor: palette.fill }}
    >
      <div className="relative z-10 flex w-full items-start justify-between gap-2">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border-[1.5px] border-[#121826] bg-white/75 text-[#121826]">
          {icon}
        </span>
        <span className="font-dm-mono text-[10.5px] font-medium tracking-[0.04em] text-[#121826]/75 tabular-nums">
          {indexLabel}
        </span>
      </div>

      <div className="relative z-10 mt-4 min-w-0">
        <p className="font-riso truncate text-[16px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#121826]">
          {title}
        </p>
        {subtitle ? (
          <p className="mt-0.5 truncate font-dm-mono text-[10px] font-medium text-[#121826]/75">
            {subtitle}
          </p>
        ) : null}
      </div>

      <span
        aria-hidden="true"
        className="font-riso pointer-events-none absolute -bottom-5 right-2 z-0 select-none text-[82px] font-extrabold leading-none tracking-[-0.06em] text-[#121826] opacity-[0.14]"
      >
        {ghostText}
      </span>
    </Tag>
  );
}

export interface KanteInkCardProps {
  tone: RisoFillTone;
  indexLabel?: string;
  icon?: ReactNode;
  title: string;
  description?: string;
  categoryLabel?: string;
  badgeText?: string;
  onClick?: () => void;
  className?: string;
}

/**
 * White Riso content card with bold 2px ink border and color-coded hard offset shadow.
 */
export function KanteInkCard({
  tone,
  indexLabel,
  icon,
  title,
  description,
  categoryLabel,
  badgeText,
  onClick,
  className,
}: KanteInkCardProps) {
  const palette = RISO_FILL_HEX[tone];
  const Tag = onClick ? 'button' : 'div';
  const style = { '--kante-tile-ink': palette.fill } as CSSProperties;

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      data-slot="kante-ink-card"
      style={style}
      className={cn(
        'kante-ink-card flex min-w-0 flex-col gap-2.5 p-3.5 text-left',
        onClick && 'cursor-pointer',
        className,
      )}
    >
      <div className="flex w-full items-start justify-between gap-2">
        {icon ? (
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] border-[1.5px] border-[#121826] bg-[#FFFFFF] text-[#121826]">
            {icon}
          </span>
        ) : null}
        {indexLabel ? (
          <span className="font-dm-mono text-[10.5px] font-medium text-[var(--kante-ink-muted)] tabular-nums">
            {indexLabel}
          </span>
        ) : null}
      </div>

      <div className="min-w-0 space-y-1">
        <h3 className="font-riso truncate text-[15.5px] font-extrabold leading-tight tracking-[-0.025em]">
          {title}
        </h3>
        {description ? (
          <p className="line-clamp-2 text-[12px] leading-snug text-[var(--kante-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>

      {categoryLabel || badgeText ? (
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
          {categoryLabel ? (
            <span className="inline-flex items-center gap-1.5 font-dm-mono text-[10.5px] font-medium">
              <span
                className="h-2.5 w-2.5 rounded-[3px] border border-[#121826]"
                style={{ backgroundColor: palette.fill }}
                aria-hidden="true"
              />
              <span>{categoryLabel}</span>
            </span>
          ) : null}
          {badgeText ? (
            <span
              className="rounded-full border border-[#121826]/20 px-2 py-0.5 font-dm-mono text-[10px] font-medium tabular-nums"
              style={{ backgroundColor: `${palette.fill}44` }}
            >
              {badgeText}
            </span>
          ) : null}
        </div>
      ) : null}
    </Tag>
  );
}

export interface KanteSpotlightCardProps {
  tone?: RisoFillTone;
  eyebrow: string;
  headline: ReactNode;
  highlight?: string;
  ghostText: string;
  stickerText?: string;
  onStickerClick?: () => void;
  footer?: ReactNode;
  className?: string;
}

/**
 * Riso Print hero spotlight card with giant cropped watermark, inline highlighter block,
 * and optional tilted circular sticker badge overlapping the top-right corner.
 */
export function KanteSpotlightCard({
  tone = 'gold',
  eyebrow,
  headline,
  highlight,
  ghostText,
  stickerText,
  onStickerClick,
  footer,
  className,
}: KanteSpotlightCardProps) {
  const palette = RISO_FILL_HEX[tone];

  return (
    <div data-slot="kante-spotlight-card" className={cn('relative pt-3', className)}>
      {stickerText ? (
        <button
          type="button"
          onClick={onStickerClick}
          className="kante-riso-sticker absolute -right-1 -top-1 z-20 flex h-[68px] w-[68px] flex-col items-center justify-center rounded-full text-center font-dm-mono text-[9.5px] font-bold leading-[1.15] cursor-pointer"
        >
          <Zap size={12} strokeWidth={2.8} className="mb-0.5" aria-hidden="true" />
          <span>{stickerText}</span>
        </button>
      ) : null}

      <div
        className="kante-on-fill kante-halftone rounded-[24px] border-[2px] border-[#121826] p-4 shadow-[5px_5px_0_#121826]"
        style={{ backgroundColor: palette.fill }}
      >
        <div className="relative z-10 space-y-2 pr-10">
          <p className="font-dm-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#121826]/75">
            {eyebrow}
          </p>
          <div className="font-riso text-[22px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#121826]">
            {headline}{' '}
            {highlight ? (
              <span className="inline-block rounded-[4px] bg-[#FFFFFF] px-1.5 py-0.5 text-[#121826] border border-[#121826]">
                {highlight}
              </span>
            ) : null}
          </div>
        </div>

        {footer ? <div className="relative z-10 mt-3.5">{footer}</div> : null}

        <span
          aria-hidden="true"
          className="font-riso pointer-events-none absolute -bottom-7 right-2 z-0 select-none text-[106px] font-extrabold leading-none tracking-[-0.06em] text-[#121826] opacity-[0.10]"
        >
          {ghostText}
        </span>
      </div>
    </div>
  );
}

export interface KanteSpectrumSegment {
  id: string;
  label: string;
  value: number;
  color: string;
  detail?: string;
}

export interface KanteSpectrumBarProps {
  segments: KanteSpectrumSegment[];
  leftCaption?: string;
  rightCaption?: string;
  className?: string;
}

/**
 * Print registration crop-mark strip flanking a proportional flex-grow bar.
 * Hover or tap any segment to scale it up and inspect its detail inline.
 */
export function KanteSpectrumBar({
  segments,
  leftCaption,
  rightCaption,
  className,
}: KanteSpectrumBarProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeSeg = segments.find((s) => s.id === activeId) ?? null;

  return (
    <div data-slot="kante-spectrum-bar" className={cn('space-y-1.5', className)}>
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="inline-flex h-4 w-4 shrink-0 items-center justify-center font-mono text-[12px] text-[var(--kante-ink-muted)]"
        >
          ⊕
        </span>
        <div className="flex flex-1 items-center gap-1 py-1">
          {segments.map((seg) => {
            const isActive = activeId === seg.id;
            return (
              <button
                key={seg.id}
                type="button"
                aria-label={`${seg.label}: ${seg.detail ?? seg.value}`}
                onMouseEnter={() => setActiveId(seg.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(seg.id)}
                onBlur={() => setActiveId(null)}
                onClick={() => setActiveId((prev) => (prev === seg.id ? null : seg.id))}
                className="h-[14px] min-w-[6px] rounded-[4px] border border-[#121826]/20 transition-transform duration-150 cursor-pointer"
                style={{
                  flexGrow: Math.max(1, seg.value),
                  flexBasis: 0,
                  backgroundColor: seg.color,
                  transform: isActive ? 'scaleY(1.45)' : 'scaleY(1)',
                }}
              />
            );
          })}
        </div>
        <span
          aria-hidden="true"
          className="inline-flex h-4 w-4 shrink-0 items-center justify-center font-mono text-[12px] text-[var(--kante-ink-muted)]"
        >
          ⊕
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 px-6 font-dm-mono text-[10px] text-[var(--kante-ink-muted)] tabular-nums">
        <span className="truncate">
          {activeSeg ? (
            <strong className="text-[var(--kante-ink)]">
              {activeSeg.label} · {activeSeg.detail ?? activeSeg.value}
            </strong>
          ) : (
            leftCaption
          )}
        </span>
        {rightCaption ? <span className="shrink-0">{rightCaption}</span> : null}
      </div>
    </div>
  );
}

export interface KanteLeaderboardEntry {
  id: string;
  name: string;
  committee: string;
  committeeColor: string;
  points: number;
  delta?: string;
  isCurrentUser?: boolean;
}

export interface KantePodiumProps {
  topThree: [KanteLeaderboardEntry, KanteLeaderboardEntry, KanteLeaderboardEntry];
  variant?: 'hud' | 'riso';
  unit?: string;
  className?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? parts[0]?.[1] ?? '')).toUpperCase();
}

/**
 * Dribbble-inspired 2 – 1 – 3 stepped podium rendered in either
 * Hardware HUD (White/Obsidian + Doto) or Riso Print (halftone fills + ghost numerals).
 */
export function KantePodium({
  topThree,
  variant = 'hud',
  unit = 'V',
  className,
}: KantePodiumProps) {
  const [first, second, third] = topThree;
  const slots: Array<{ entry: KanteLeaderboardEntry; rank: 1 | 2 | 3; heightClass: string; fill: string }> = [
    { entry: second, rank: 2, heightClass: 'h-[76px]', fill: variant === 'riso' ? '#7B95FF' : '' },
    { entry: first, rank: 1, heightClass: 'h-[98px]', fill: variant === 'riso' ? '#FFD23F' : '#F5C518' },
    { entry: third, rank: 3, heightClass: 'h-[62px]', fill: variant === 'riso' ? '#FF9A3C' : '' },
  ];

  return (
    <div
      data-slot="kante-podium"
      className={cn('grid grid-cols-3 items-end gap-2 pt-3', className)}
    >
      {slots.map(({ entry, rank, heightClass, fill }) => {
        const isFirst = rank === 1;
        const firstName = entry.name.split(' ')[0];

        if (variant === 'riso') {
          return (
            <div key={entry.id} className="flex min-w-0 flex-col items-center gap-1.5 text-center">
              <div className="relative">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border-[2px] border-[#121826] bg-[#FFFFFF] font-riso text-[12px] font-extrabold text-[#121826] shadow-[2px_2px_0_#121826]">
                  {getInitials(entry.name)}
                </span>
                {isFirst ? (
                  <span
                    className="absolute -right-2 -top-2 inline-flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-[#121826] bg-[#FFD23F] text-[#121826]"
                    aria-hidden="true"
                  >
                    <Award size={11} strokeWidth={2.5} />
                  </span>
                ) : null}
              </div>

              <div className="min-w-0 w-full">
                <p className="font-riso truncate text-[11.5px] font-extrabold leading-tight">
                  {firstName}
                </p>
                <p className="font-dm-mono text-[10px] font-medium text-[var(--kante-ink-muted)] tabular-nums">
                  {entry.points.toLocaleString()}
                  {unit}
                </p>
              </div>

              <div
                className={cn(
                  'kante-on-fill kante-halftone flex w-full items-start justify-center rounded-t-[16px] rounded-b-[10px] border-[2px] border-[#121826] pt-2 shadow-[3px_3px_0_#121826]',
                  heightClass,
                )}
                style={{ backgroundColor: fill }}
              >
                <span className="font-riso relative z-10 text-[13px] font-extrabold text-[#121826]">
                  #{rank}
                </span>
                <span
                  aria-hidden="true"
                  className="font-riso pointer-events-none absolute -bottom-4 select-none text-[64px] font-extrabold leading-none text-[#121826] opacity-[0.16]"
                >
                  {rank}
                </span>
              </div>
            </div>
          );
        }

        // Hardware HUD variant
        return (
          <div key={entry.id} className="flex min-w-0 flex-col items-center gap-1.5 text-center">
            <div className="relative">
              <span
                className={cn(
                  'inline-flex h-10 w-10 items-center justify-center rounded-full text-[11.5px] font-bold',
                  isFirst
                    ? 'bg-[#18181A] text-[#F5C518] ring-2 ring-[#F5C518]'
                    : 'kante-hud-light',
                )}
              >
                {getInitials(entry.name)}
              </span>
              {isFirst ? (
                <span
                  className="absolute -right-1.5 -top-1.5 inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#F5C518] text-[#121826]"
                  aria-hidden="true"
                >
                  <Zap size={10} strokeWidth={2.8} />
                </span>
              ) : null}
            </div>

            <p className="w-full truncate text-[11px] font-semibold leading-tight">{firstName}</p>

            <div
              className={cn(
                'flex w-full flex-col items-center justify-between rounded-[22px] p-2.5',
                isFirst
                  ? 'border border-[#121826]/10 bg-[#F5C518] text-[#121826]'
                  : rank === 2
                    ? 'kante-hud-obsidian'
                    : 'kante-hud-light',
                heightClass,
              )}
            >
              <span
                className="font-dm-mono text-[10px] font-medium uppercase tracking-[0.04em] opacity-75"
              >
                #{rank}
              </span>
              <span className="font-doto text-[17px] font-extrabold leading-none tabular-nums">
                {entry.points.toLocaleString()}
              </span>
              <span className="font-dm-mono text-[9.5px] opacity-70">{unit}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export interface KanteRankedListProps {
  entries: KanteLeaderboardEntry[];
  startRank?: number;
  variant?: 'hud' | 'riso';
  unit?: string;
  stickySelfRank?: {
    rank: number;
    name: string;
    points: number;
    nudgeText: string;
  };
  className?: string;
}

/**
 * Mobile-clean ranked list (#4+) with strict 3-data-point rows and a pinned "Your Rank" anchor.
 */
export function KanteRankedList({
  entries,
  startRank = 4,
  variant = 'hud',
  unit = 'V',
  stickySelfRank,
  className,
}: KanteRankedListProps) {
  const isRiso = variant === 'riso';

  return (
    <div data-slot="kante-ranked-list" className={cn('space-y-2.5', className)}>
      <div
        className={cn(
          isRiso
            ? 'divide-y divide-[var(--kante-divider)] overflow-hidden rounded-[18px] border-[2px] border-[var(--kante-border)] bg-[var(--kante-surface)]'
            : 'kante-hud-light flex flex-col gap-1.5 rounded-[24px] p-2.5',
        )}
      >
        {entries.map((entry, idx) => {
          const rank = startRank + idx;
          const style = { '--kante-tile-ink': entry.committeeColor } as CSSProperties;

          if (isRiso) {
            return (
              <div
                key={entry.id}
                style={style}
                className={cn(
                  'kante-riso-row flex min-w-0 items-center justify-between gap-2.5 px-3 py-2.5',
                  entry.isCurrentUser && 'bg-[#FFD23F]/25',
                )}
              >
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <span className="w-6 shrink-0 font-dm-mono text-[11px] font-medium text-[var(--kante-ink-muted)] tabular-nums">
                    #{rank}
                  </span>
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-[3px] border border-[#121826]"
                    style={{ backgroundColor: entry.committeeColor }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-riso truncate text-[13px] font-bold leading-tight">
                      {entry.name}
                    </p>
                    <p className="truncate font-dm-mono text-[10px] text-[var(--kante-ink-muted)]">
                      {entry.committee}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-dm-mono text-[12px] font-medium tabular-nums">
                  {entry.points.toLocaleString()}
                  {unit}
                </span>
              </div>
            );
          }

          return (
            <div
              key={entry.id}
              className={cn(
                'kante-hud-pill-row flex min-w-0 items-center justify-between gap-2.5 rounded-full px-3 py-2',
                entry.isCurrentUser && 'ring-2 ring-[#F5C518]',
              )}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <span
                  className="w-5 shrink-0 font-dm-mono text-[11px] font-medium tabular-nums"
                  style={{ color: 'var(--kante-hud-light-sub)' }}
                >
                  {rank}
                </span>
                <span
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-[#121826]"
                  style={{ backgroundColor: entry.committeeColor }}
                >
                  {getInitials(entry.name)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-semibold leading-tight">{entry.name}</p>
                  <p
                    className="truncate text-[10px]"
                    style={{ color: 'var(--kante-hud-light-sub)' }}
                  >
                    {entry.committee}
                  </p>
                </div>
              </div>
              <span className="font-doto shrink-0 text-[15px] font-extrabold tabular-nums">
                {entry.points.toLocaleString()}
                <span className="ml-0.5 font-dm-mono text-[9.5px] font-medium opacity-60">
                  {unit}
                </span>
              </span>
            </div>
          );
        })}
      </div>

      {stickySelfRank ? (
        <div
          className={cn(
            'flex min-w-0 items-center justify-between gap-2 px-3.5 py-2.5',
            isRiso
              ? 'kante-on-fill rounded-[14px] border-[2px] border-[#121826] bg-[#FFD23F] shadow-[3px_3px_0_#121826]'
              : 'kante-hud-obsidian rounded-full',
          )}
        >
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={cn(
                'rounded-full px-2 py-0.5 font-dm-mono text-[10.5px] font-bold tabular-nums',
                isRiso ? 'bg-[#121826] text-[#FFD23F]' : 'bg-[#F5C518] text-[#121826]',
              )}
            >
              #{stickySelfRank.rank}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12px] font-bold leading-tight">{stickySelfRank.name}</p>
              <p className="truncate font-dm-mono text-[10px] opacity-75">
                {stickySelfRank.nudgeText}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <span className={cn(isRiso ? 'font-riso font-extrabold' : 'font-doto font-extrabold', 'text-[15px] tabular-nums')}>
              {stickySelfRank.points.toLocaleString()}
              {unit}
            </span>
            <ArrowRight size={13} aria-hidden="true" className="opacity-70" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
