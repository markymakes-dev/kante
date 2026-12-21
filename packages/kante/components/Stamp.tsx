import React from 'react';
import { cn } from '../utils';

export type KanteTone = 'ink' | 'gold' | 'cobalt' | 'emerald' | 'orange' | 'crimson' | 'slate';

export function normalizeKanteTone(tone?: string | null): KanteTone {
  switch (tone) {
    case 'gold':
      return 'gold';
    case 'cobalt':
    case 'blue':
      return 'cobalt';
    case 'emerald':
    case 'green':
      return 'emerald';
    case 'orange':
      return 'orange';
    case 'crimson':
    case 'rose':
    case 'red':
      return 'crimson';
    case 'ink':
    case 'violet':
    case 'purple':
      return 'ink';
    case 'slate':
    default:
      return 'slate';
  }
}

export const KANTE_PIP_BG: Record<KanteTone, string> = {
  ink: 'bg-[var(--kante-ink)]',
  gold: 'bg-[#F5C518]',
  cobalt: 'bg-[#2563EB]',
  emerald: 'bg-[#047857]',
  orange: 'bg-[#EA580C]',
  crimson: 'bg-[#E11D48]',
  slate: 'bg-[#475569]',
};

const KANTE_PIP_HEX: Record<KanteTone, string> = {
  ink: '#121826',
  gold: '#F5C518',
  cobalt: '#2563EB',
  emerald: '#047857',
  orange: '#EA580C',
  crimson: '#E11D48',
  slate: '#64748B',
};

const STAMP_TEXT: Record<KanteTone, string> = {
  ink: 'text-[var(--kante-ink)]',
  gold: 'text-[var(--kante-ink)]',
  cobalt: 'text-[var(--kante-cobalt-text)]',
  emerald: 'text-[var(--kante-emerald-text)]',
  orange: 'text-[var(--kante-orange-text)]',
  crimson: 'text-[var(--kante-crimson-text)]',
  slate: 'text-[var(--kante-ink-muted)]',
};

export interface KanteSwatchLabelProps {
  tone?: string | null;
  label: React.ReactNode;
  sublabel?: React.ReactNode;
  size?: 'sm' | 'md';
  className?: string;
}

export const KanteSwatchLabel: React.FC<KanteSwatchLabelProps> = ({
  tone,
  label,
  sublabel,
  size = 'md',
  className,
}) => {
  const safeTone = normalizeKanteTone(tone);
  return (
    <div data-slot="kante-swatch-label" className={cn('min-w-0', className)}>
      <div className="flex min-w-0 items-center gap-2">
        <span
          aria-hidden="true"
          className={cn(
            'shrink-0 rounded-[2px] border border-[var(--kante-border)]',
            size === 'sm' ? 'h-[7px] w-[7px]' : 'h-[8px] w-[8px]',
            KANTE_PIP_BG[safeTone],
          )}
        />
        <span
          className={cn(
            'truncate font-semibold leading-tight text-[var(--kante-ink)]',
            size === 'sm' ? 'text-[12px]' : 'text-[12.5px]',
          )}
        >
          {label}
        </span>
      </div>
      {sublabel ? (
        <p className="mt-0.5 truncate pl-4 text-[11.5px] leading-tight text-[var(--kante-ink-muted)]">
          {sublabel}
        </p>
      ) : null}
    </div>
  );
};

export type KanteStampVariant = 'paper' | 'soft' | 'gold' | 'ink' | 'muted';

export interface KanteStampProps {
  tone?: string | null;
  variant?: KanteStampVariant;
  icon?: React.ReactNode;
  showPip?: boolean;
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export const KanteStamp: React.FC<KanteStampProps> = ({
  tone = 'slate',
  variant = 'paper',
  icon,
  showPip,
  children,
  className,
  title,
}) => {
  const safeTone = normalizeKanteTone(tone);
  const displayPip = showPip ?? ((variant === 'paper' || variant === 'soft') && !icon);
  const toneHex = KANTE_PIP_HEX[safeTone];

  const variantClasses =
    variant === 'gold'
      ? 'border-[#121826] bg-[#F5C518] text-[#121826]'
      : variant === 'ink'
        ? 'border-[var(--kante-border-emphasis)] bg-[#121826] text-[#F4F1E8]'
        : variant === 'muted'
          ? 'border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] text-[var(--kante-ink-muted)]'
          : variant === 'soft'
            ? STAMP_TEXT[safeTone]
            : cn('border-[var(--kante-border)] bg-[var(--kante-surface)]', STAMP_TEXT[safeTone]);

  const softStyle =
    variant === 'soft'
      ? {
          backgroundColor:
            safeTone === 'ink'
              ? 'var(--kante-surface-subtle)'
              : `color-mix(in srgb, ${toneHex} 12%, var(--kante-surface))`,
          borderColor:
            safeTone === 'ink'
              ? 'var(--kante-divider)'
              : `color-mix(in srgb, ${toneHex} 28%, transparent)`,
        }
      : undefined;

  return (
    <span
      data-slot="kante-stamp"
      data-variant={variant}
      title={title}
      style={softStyle}
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[4px] border px-2 py-0.5 font-mono text-[11px] font-bold leading-tight tabular-nums',
        variantClasses,
        className,
      )}
    >
      {icon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {icon}
        </span>
      ) : displayPip ? (
        <span
          aria-hidden="true"
          className={cn(
            'h-[6px] w-[6px] shrink-0 rounded-[1.5px]',
            variant === 'soft' ? '' : 'border border-[var(--kante-divider)]',
            KANTE_PIP_BG[safeTone],
          )}
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
};
