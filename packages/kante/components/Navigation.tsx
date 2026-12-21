import React, { useState } from 'react';
import { Popover } from '@base-ui/react/popover';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { CloudOff, LogOut } from 'lucide-react';
import { cn } from '../utils';
import { resolveKanteTransition } from '../motion';
import { KanteStamp, KanteSwatchLabel } from './Stamp';

export interface KanteNavItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export interface KanteAppBarProps {
  title: string;
  subtitle?: string;
  isOnline?: boolean;
  initials: string;
  accountName: string;
  accountMeta: string;
  groupLabel?: string;
  groupTone?: string;
  onSignOut?: () => void;
  className?: string;
}

export const KanteAppBar: React.FC<KanteAppBarProps> = ({
  title,
  subtitle,
  isOnline = true,
  initials,
  accountName,
  accountMeta,
  groupLabel,
  groupTone = 'cobalt',
  onSignOut,
  className,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <header
      data-slot="kante-app-bar"
      className={cn(
        'flex h-[56px] items-center justify-between gap-3 border-b-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-paper)]/94 px-4 backdrop-blur-md',
        className,
      )}
    >
      <div className="flex min-w-0 items-baseline gap-2.5">
        <h2 className="truncate font-display text-[19px] font-bold tracking-[-0.025em] text-[var(--kante-ink)]">
          {title}
        </h2>
        {subtitle ? (
          <span className="truncate font-mono text-[11px] font-medium text-[var(--kante-ink-muted)]">
            {subtitle}
          </span>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {isOnline ? (
          <span title="Online" aria-label="Online" className="inline-flex h-7 items-center px-1">
            <span
              aria-hidden="true"
              className="h-[8px] w-[8px] rounded-[2px] border border-[var(--kante-border)] bg-[#047857]"
            />
          </span>
        ) : (
          <KanteStamp tone="orange" icon={<CloudOff size={11} />}>
            Offline
          </KanteStamp>
        )}

        <Popover.Root open={open} onOpenChange={setOpen}>
          <Popover.Trigger
            type="button"
            aria-label={`Account menu for ${accountName}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] font-display text-[12px] font-bold text-[var(--kante-ink)] shadow-[var(--kante-btn-shadow)] transition-colors hover:bg-[var(--kante-gold)] hover:text-[#121826] cursor-pointer"
          >
            {initials}
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner side="bottom" align="end" sideOffset={8} className="z-50">
              <Popover.Popup className="kante-modal-popup w-[240px] p-3.5 space-y-2.5">
                <div className="space-y-1">
                  <p className="font-display text-[14px] font-bold text-[var(--kante-ink)]">
                    {accountName}
                  </p>
                  {groupLabel ? <KanteSwatchLabel tone={groupTone} label={groupLabel} size="sm" /> : null}
                  <p className="font-mono text-[11px] text-[var(--kante-ink-muted)]">{accountMeta}</p>
                </div>
                {onSignOut ? (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onSignOut();
                    }}
                    className="flex w-full items-center justify-between rounded-[8px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] px-2.5 py-1.5 text-[12px] font-bold text-[var(--kante-ink)] hover:border-[#9F1239] hover:text-[var(--kante-crimson-text)] cursor-pointer"
                  >
                    <span>Sign out</span>
                    <LogOut size={13} aria-hidden="true" />
                  </button>
                ) : null}
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </div>
    </header>
  );
};

export interface KanteFloatingDockProps {
  items: KanteNavItem[];
  activeKey: string;
  onSelect: (key: string) => void;
  layoutId?: string;
  reducedMotionOverride?: boolean;
  ariaLabel?: string;
  className?: string;
}

export const KanteFloatingDock: React.FC<KanteFloatingDockProps> = ({
  items,
  activeKey,
  onSelect,
  layoutId = 'kante-dock-active',
  reducedMotionOverride,
  ariaLabel = 'Primary navigation',
  className,
}) => {
  const sysReduced = useReducedMotion();
  const reducedMotion = reducedMotionOverride ?? sysReduced;

  return (
    <LayoutGroup id={layoutId}>
      <nav
        data-slot="kante-floating-dock"
        aria-label={ariaLabel}
        className={cn('kante-dock mx-auto grid max-w-[440px] grid-cols-5 items-center gap-1 p-1.5', className)}
      >
        {items.map((item) => {
          const active = activeKey === item.key;
          return (
            <button
              key={item.key}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => onSelect(item.key)}
              className={cn(
                'relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-[11px] px-1 py-1.5 text-[10px] font-bold leading-none transition-colors cursor-pointer',
                active ? 'text-[var(--kante-accent-fg)]' : 'text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)]',
              )}
            >
              {active ? (
                <motion.span
                  layoutId={layoutId}
                  aria-hidden="true"
                  transition={resolveKanteTransition('spatialDefault', reducedMotion)}
                  className="absolute inset-0 rounded-[10px] border-[1.5px] border-[#121826] bg-[var(--kante-accent)]"
                />
              ) : null}
              <span className="relative z-10 inline-flex items-center justify-center">{item.icon}</span>
              <span className="relative z-10 truncate">{item.label}</span>
              {item.badge ? (
                <span className="absolute right-2 top-1 z-20 rounded-[4px] border border-[#121826] bg-[#9F1239] px-1 py-0.5 font-mono text-[9px] font-bold leading-none text-white tabular-nums">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>
    </LayoutGroup>
  );
};

export interface KanteRailNavProps {
  items: KanteNavItem[];
  activeKey: string;
  onSelect: (key: string) => void;
  layoutId?: string;
  reducedMotionOverride?: boolean;
  ariaLabel?: string;
  className?: string;
}

export const KanteRailNav: React.FC<KanteRailNavProps> = ({
  items,
  activeKey,
  onSelect,
  layoutId = 'kante-rail-active',
  reducedMotionOverride,
  ariaLabel = 'Rail navigation',
  className,
}) => {
  const sysReduced = useReducedMotion();
  const reducedMotion = reducedMotionOverride ?? sysReduced;

  return (
    <LayoutGroup id={layoutId}>
      <nav data-slot="kante-rail-nav" aria-label={ariaLabel} className={cn('space-y-1', className)}>
        {items.map((item) => {
          const active = activeKey === item.key;
          return (
            <button
              key={item.key}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => onSelect(item.key)}
              className={cn(
                'relative flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[8px] px-3 py-2 text-[13.5px] font-bold transition-colors cursor-pointer sm:min-h-[38px]',
                active
                  ? 'text-[var(--kante-accent-fg)]'
                  : 'text-[var(--kante-ink-muted)] hover:bg-[var(--kante-surface-subtle)] hover:text-[var(--kante-ink)]',
              )}
            >
              {active ? (
                <motion.span
                  layoutId={layoutId}
                  aria-hidden="true"
                  transition={resolveKanteTransition('spatialDefault', reducedMotion)}
                  className="absolute inset-0 rounded-[8px] border-[length:var(--kante-edge-width)] border-[var(--kante-border-emphasis)] bg-[var(--kante-accent)] shadow-[var(--kante-cta-shadow)]"
                />
              ) : null}
              <span className="relative z-10 flex items-center gap-2.5">
                {item.icon}
                <span>{item.label}</span>
              </span>
              {item.badge ? (
                <span className="relative z-10 rounded-[4px] border border-[#121826] bg-[#9F1239] px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none text-white tabular-nums">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>
    </LayoutGroup>
  );
};
