import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { useState } from 'react';
import { Avatar } from '@base-ui/react/avatar';
import { Button } from '@base-ui/react/button';
import { ScrollArea } from '@base-ui/react/scroll-area';
import { Separator } from '@base-ui/react/separator';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { cn } from '../utils';
import { resolveKanteTransition } from '../motion';

export type KanteButtonVariant = 'accent' | 'gold' | 'surface' | 'ink' | 'danger' | 'ghost';
export type KanteButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface KanteButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: KanteButtonVariant;
  size?: KanteButtonSize;
  loading?: boolean;
  full?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  focusableWhenDisabled?: boolean;
}

const BTN_VARIANTS: Record<KanteButtonVariant, string> = {
  accent:
    'border-[#121826]/80 bg-[var(--kante-accent)] text-[var(--kante-accent-fg)] shadow-[var(--kante-cta-shadow)] hover:bg-[var(--kante-accent-hover)]',
  gold:
    'border-[#121826]/80 bg-[var(--kante-gold)] text-[#121826] shadow-[var(--kante-cta-shadow)] hover:bg-[var(--kante-gold-hover)]',
  surface:
    'border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] shadow-[var(--kante-btn-shadow)] hover:bg-[var(--kante-surface-subtle)]',
  ink:
    'border-[var(--kante-border-emphasis)] bg-[#121826] text-[#F4F1E8] shadow-[var(--kante-btn-shadow)] hover:bg-[#1E293B]',
  danger:
    'border-[#121826]/80 bg-[#9F1239] text-[#FFFFFF] shadow-[var(--kante-btn-shadow)] hover:bg-[#881337]',
  ghost:
    'border-transparent bg-transparent text-[var(--kante-ink)] shadow-none hover:bg-[var(--kante-surface-subtle)]',
};

const BTN_SIZES: Record<KanteButtonSize, string> = {
  sm: 'min-h-[36px] px-3 py-1.5 text-[12.5px] gap-1.5',
  md: 'min-h-[42px] px-4 py-2 text-[13.5px] gap-2 sm:min-h-[40px]',
  lg: 'min-h-[48px] px-5 py-2.5 text-[14.5px] gap-2.5',
  icon: 'h-[44px] w-[44px] p-0 sm:h-[38px] sm:w-[38px]',
};

export function KanteButton({
  variant = 'accent',
  size = 'md',
  loading = false,
  full = false,
  leftIcon,
  rightIcon,
  disabled,
  focusableWhenDisabled,
  className,
  children,
  type = 'button',
  ...props
}: KanteButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  return (
    <Button
      data-slot="kante-button"
      type={type}
      disabled={isDisabled}
      focusableWhenDisabled={focusableWhenDisabled}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-[8px] border-[length:var(--kante-edge-width)] font-bold leading-none select-none cursor-pointer transition-[transform,box-shadow,background-color] duration-120 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none disabled:opacity-45 disabled:cursor-not-allowed disabled:shadow-none disabled:active:translate-x-0 disabled:active:translate-y-0',
        BTN_VARIANTS[variant],
        BTN_SIZES[size],
        full && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="kante-spin inline-block h-3.5 w-3.5 rounded-full border-2 border-current border-t-transparent"
        />
      ) : (
        leftIcon
      )}
      {children}
      {!loading ? rightIcon : null}
    </Button>
  );
}

export interface KanteButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  attached?: boolean;
}

export function KanteButtonGroup({
  attached = true,
  className,
  children,
  ...props
}: KanteButtonGroupProps) {
  return (
    <div
      data-slot="kante-button-group"
      role="group"
      className={cn(
        'inline-flex max-w-full flex-wrap items-stretch',
        attached
          ? 'overflow-hidden rounded-[8px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] shadow-[var(--kante-btn-shadow)] divide-x divide-[var(--kante-border)] [&>*]:rounded-none [&>*]:border-0 [&>*]:shadow-none'
          : 'gap-2',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface KanteCopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  size?: 'sm' | 'md';
  variant?: 'surface' | 'accent' | 'ghost';
  className?: string;
  reducedMotionOverride?: boolean;
}

export function KanteCopyButton({
  value,
  label,
  copiedLabel = 'Copied',
  size = 'sm',
  variant = 'surface',
  className,
  reducedMotionOverride,
}: KanteCopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const sysReduced = useReducedMotion();
  const reduced = reducedMotionOverride ?? sysReduced;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      data-slot="kante-copy-button"
      type="button"
      onClick={() => void handleCopy()}
      aria-label={copied ? copiedLabel : label ? `Copy ${label}` : 'Copy to clipboard'}
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-[6px] border-[length:var(--kante-edge-width)] font-mono font-bold transition-colors cursor-pointer',
        size === 'sm' ? 'min-h-[32px] px-2.5 text-[11px]' : 'min-h-[40px] px-3 text-[12px]',
        variant === 'accent'
          ? 'border-[#121826]/80 bg-[var(--kante-accent)] text-[var(--kante-accent-fg)]'
          : variant === 'ghost'
            ? 'border-transparent bg-transparent text-[var(--kante-ink-muted)] hover:bg-[var(--kante-surface-subtle)] hover:text-[var(--kante-ink)]'
            : 'border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]',
        className,
      )}
    >
      <motion.span
        key={copied ? 'check' : 'copy'}
        initial={reduced ? false : { scale: 0.72, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
        className="inline-flex items-center"
      >
        {copied ? (
          <Check size={13} className="text-[var(--kante-emerald-text)]" aria-hidden="true" />
        ) : (
          <Copy size={13} aria-hidden="true" />
        )}
      </motion.span>
      <span aria-live="polite">{copied ? copiedLabel : (label ?? 'Copy')}</span>
    </button>
  );
}

export interface KanteCardProps extends HTMLAttributes<HTMLDivElement> {
  topBar?: boolean;
  chamfer?: boolean;
  interactive?: boolean;
  elevation?: 'none' | 'sm' | 'md' | 'lg';
}

export function KanteCard({
  topBar = false,
  chamfer = false,
  interactive = false,
  elevation = 'md',
  className,
  children,
  ...props
}: KanteCardProps) {
  const shadowClass =
    elevation === 'none'
      ? ''
      : elevation === 'sm'
        ? 'shadow-[var(--kante-surface-shadow-sm)]'
        : elevation === 'lg'
          ? 'shadow-[var(--kante-overlay-shadow)]'
          : 'shadow-[var(--kante-surface-shadow-md)]';

  return (
    <div
      data-slot="kante-card"
      className={cn(
        'min-w-0 overflow-hidden rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)]',
        shadowClass,
        chamfer && 'kante-chamfer',
        interactive &&
          'transition-[transform,box-shadow,border-color] duration-150 hover:border-[var(--kante-border-emphasis)] hover:-translate-y-[1px]',
        className,
      )}
      {...props}
    >
      {topBar ? (
        <div className="h-[6px] w-full border-b-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-accent)]" />
      ) : null}
      {children}
    </div>
  );
}

export function KanteCardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="kante-card-header"
      className={cn(
        'flex flex-wrap items-start justify-between gap-2 border-b border-[var(--kante-divider)] px-4 py-3.5 sm:px-5',
        className,
      )}
      {...props}
    />
  );
}

export function KanteCardBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="kante-card-body"
      className={cn('p-4 sm:p-5', className)}
      {...props}
    />
  );
}

export function KanteCardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="kante-card-footer"
      className={cn(
        'flex flex-wrap items-center justify-between gap-2 border-t border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] px-4 py-3 sm:px-5',
        className,
      )}
      {...props}
    />
  );
}

export interface KanteKbdProps extends HTMLAttributes<HTMLElement> {
  keys?: string[];
}

export function KanteKbd({ keys, className, children, ...props }: KanteKbdProps) {
  if (keys && keys.length > 0) {
    return (
      <span data-slot="kante-kbd" className={cn('inline-flex items-center gap-1', className)}>
        {keys.map((k, idx) => (
          <kbd
            key={`${k}-${idx}`}
            className="inline-flex min-w-[22px] items-center justify-center rounded-[4px] border border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] px-1.5 py-0.5 font-mono text-[10.5px] font-bold leading-none text-[var(--kante-ink)] shadow-[var(--kante-surface-shadow-sm)]"
          >
            {k}
          </kbd>
        ))}
      </span>
    );
  }
  return (
    <kbd
      data-slot="kante-kbd"
      className={cn(
        'inline-flex min-w-[22px] items-center justify-center rounded-[4px] border border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] px-1.5 py-0.5 font-mono text-[10.5px] font-bold leading-none text-[var(--kante-ink)] shadow-[var(--kante-surface-shadow-sm)]',
        className,
      )}
      {...props}
    >
      {children}
    </kbd>
  );
}

export interface KanteSeparatorProps {
  orientation?: 'horizontal' | 'vertical';
  label?: string;
  strong?: boolean;
  className?: string;
}

export function KanteSeparator({
  orientation = 'horizontal',
  label,
  strong = false,
  className,
}: KanteSeparatorProps) {
  if (orientation === 'vertical') {
    return (
      <Separator
        data-slot="kante-separator"
        orientation="vertical"
        className={cn(
          'inline-block self-stretch shrink-0',
          strong ? 'w-[1.5px] bg-[var(--kante-border)]' : 'w-px bg-[var(--kante-divider)]',
          className,
        )}
      />
    );
  }

  if (label) {
    return (
      <div
        data-slot="kante-separator"
        role="separator"
        className={cn('flex items-center gap-3', className)}
      >
        <span
          className={cn(
            'h-px flex-1',
            strong ? 'h-[1.5px] bg-[var(--kante-border)]' : 'bg-[var(--kante-divider)]',
          )}
        />
        <span className="shrink-0 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
          {label}
        </span>
        <span
          className={cn(
            'h-px flex-1',
            strong ? 'h-[1.5px] bg-[var(--kante-border)]' : 'bg-[var(--kante-divider)]',
          )}
        />
      </div>
    );
  }

  return (
    <Separator
      data-slot="kante-separator"
      orientation="horizontal"
      className={cn(
        'w-full shrink-0',
        strong ? 'h-[1.5px] bg-[var(--kante-border)]' : 'h-px bg-[var(--kante-divider)]',
        className,
      )}
    />
  );
}

export interface KanteAvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'online' | 'busy' | 'away' | 'offline';
  chamfer?: boolean;
  className?: string;
}

const AVATAR_SIZE = {
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-10 w-10 text-[12.5px]',
  lg: 'h-12 w-12 text-[14.5px]',
};

const AVATAR_STATUS = {
  online: 'bg-[#047857]',
  busy: 'bg-[#9F1239]',
  away: 'bg-[#EA580C]',
  offline: 'bg-[#64748B]',
};

function getInitials(name: string): string {
  return (
    name
      .split(/[\s,]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'K'
  );
}

export function KanteAvatar({
  name,
  src,
  size = 'md',
  status,
  chamfer = false,
  className,
}: KanteAvatarProps) {
  return (
    <span data-slot="kante-avatar" className={cn('relative inline-flex shrink-0', className)}>
      <Avatar.Root
        className={cn(
          'inline-flex items-center justify-center overflow-hidden rounded-[8px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] font-display font-bold tracking-[-0.02em] text-[var(--kante-ink)] shadow-[var(--kante-surface-shadow-sm)]',
          AVATAR_SIZE[size],
          chamfer && 'kante-chamfer',
        )}
      >
        {src ? <Avatar.Image src={src} alt={name} className="h-full w-full object-cover" /> : null}
        <Avatar.Fallback className="inline-flex h-full w-full items-center justify-center">
          {getInitials(name)}
        </Avatar.Fallback>
      </Avatar.Root>
      {status ? (
        <span
          aria-label={`Status: ${status}`}
          className={cn(
            'absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-[2px] border-[1.5px] border-[var(--kante-surface)]',
            AVATAR_STATUS[status],
          )}
        />
      ) : null}
    </span>
  );
}

export interface KanteAvatarGroupProps {
  items: Array<{ name: string; src?: string }>;
  max?: number;
  size?: 'sm' | 'md';
  className?: string;
}

export function KanteAvatarGroup({ items, max = 4, size = 'sm', className }: KanteAvatarGroupProps) {
  const visible = items.slice(0, max);
  const overflow = Math.max(0, items.length - visible.length);

  return (
    <div data-slot="kante-avatar-group" className={cn('inline-flex items-center -space-x-2', className)}>
      {visible.map((item, idx) => (
        <KanteAvatar
          key={`${item.name}-${idx}`}
          name={item.name}
          src={item.src}
          size={size}
          className="ring-2 ring-[var(--kante-paper)] rounded-[8px]"
        />
      ))}
      {overflow > 0 ? (
        <span
          className={cn(
            'relative z-10 inline-flex items-center justify-center rounded-[8px] border-[1.5px] border-[#121826] bg-[var(--kante-accent)] font-mono font-bold text-[var(--kante-accent-fg)] ring-2 ring-[var(--kante-paper)]',
            size === 'sm' ? 'h-8 px-2 text-[10.5px]' : 'h-10 px-2.5 text-[11.5px]',
          )}
        >
          +{overflow}
        </span>
      ) : null}
    </div>
  );
}

export interface KanteScrollAreaProps {
  children: ReactNode;
  maxHeight?: number | string;
  className?: string;
}

export function KanteScrollArea({
  children,
  maxHeight = 260,
  className,
}: KanteScrollAreaProps) {
  return (
    <ScrollArea.Root
      data-slot="kante-scroll-area"
      className={cn(
        'relative overflow-hidden rounded-[8px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)]',
        className,
      )}
    >
      <ScrollArea.Viewport
        style={{ maxHeight }}
        className="h-full w-full overscroll-contain p-3"
      >
        <ScrollArea.Content>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar
        orientation="vertical"
        className="m-1 flex w-2 justify-center rounded-[2px] bg-[var(--kante-surface-subtle)] opacity-90 transition-opacity"
      >
        <ScrollArea.Thumb className="w-full rounded-[2px] bg-[var(--kante-ink-muted)] hover:bg-[var(--kante-accent)]" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
