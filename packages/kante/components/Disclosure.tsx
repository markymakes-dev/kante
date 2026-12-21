import type { ReactNode } from 'react';
import { useId } from 'react';
import { Accordion } from '@base-ui/react/accordion';
import { Collapsible } from '@base-ui/react/collapsible';
import { Tabs } from '@base-ui/react/tabs';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../utils';
import { resolveKanteTransition } from '../motion';

export interface KanteTabItem {
  value: string;
  label: ReactNode;
  badge?: string | number;
  icon?: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface KanteTabsProps {
  items: KanteTabItem[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  variant?: 'boxed' | 'underline';
  reducedMotionOverride?: boolean;
  className?: string;
}

export function KanteTabs({
  items,
  defaultValue,
  value,
  onValueChange,
  variant = 'boxed',
  reducedMotionOverride,
  className,
}: KanteTabsProps) {
  const id = useId();
  const sysReduced = useReducedMotion();
  const reduced = reducedMotionOverride ?? sysReduced;
  const fallback = defaultValue ?? items[0]?.value;

  return (
    <Tabs.Root
      data-slot="kante-tabs"
      value={value}
      defaultValue={value === undefined ? fallback : undefined}
      onValueChange={(next) => onValueChange?.(String(next))}
      className={cn('space-y-3', className)}
    >
      <Tabs.List
        className={cn(
          'relative flex max-w-full items-center gap-1 overflow-x-auto',
          variant === 'boxed'
            ? 'rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] p-1'
            : 'border-b-[length:var(--kante-edge-width)] border-[var(--kante-divider)]',
        )}
      >
        {items.map((item) => (
          <Tabs.Tab
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={cn(
              'relative inline-flex min-h-[38px] shrink-0 items-center gap-2 whitespace-nowrap px-3.5 py-1.5 text-[13px] font-bold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed',
              variant === 'boxed'
                ? 'rounded-[6px] text-[var(--kante-ink-muted)] data-[active]:border-[length:var(--kante-edge-width)] data-[active]:border-[var(--kante-border-emphasis)] data-[active]:bg-[var(--kante-accent)] data-[active]:text-[var(--kante-accent-fg)] data-[active]:shadow-[var(--kante-cta-shadow)]'
                : 'border-b-[2.5px] border-transparent text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)] data-[active]:border-[var(--kante-accent)] data-[active]:text-[var(--kante-ink)]',
            )}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge !== undefined ? (
              <span className="rounded-[4px] border border-[var(--kante-divider)] bg-[var(--kante-surface)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--kante-ink)]">
                {item.badge}
              </span>
            ) : null}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      {items.map((item) => (
        <Tabs.Panel
          key={`${id}-${item.value}`}
          value={item.value}
          render={(panelProps) => (
            <motion.div
              {...(panelProps as Record<string, unknown>)}
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={resolveKanteTransition('effectsDefault', reduced)}
              className="rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] p-4 text-[13.5px] text-[var(--kante-ink)]"
            >
              {item.content}
            </motion.div>
          )}
        />
      ))}
    </Tabs.Root>
  );
}

export interface KanteAccordionItem {
  value: string;
  title: ReactNode;
  content: ReactNode;
  indexLabel?: string;
}

export interface KanteAccordionProps {
  items: KanteAccordionItem[];
  defaultValue?: string[];
  multiple?: boolean;
  className?: string;
}

export function KanteAccordion({
  items,
  defaultValue,
  multiple = false,
  className,
}: KanteAccordionProps) {
  return (
    <Accordion.Root
      data-slot="kante-accordion"
      multiple={multiple}
      defaultValue={defaultValue}
      className={cn(
        'divide-y divide-[var(--kante-divider)] overflow-hidden rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] shadow-[var(--kante-surface-shadow-sm)]',
        className,
      )}
    >
      {items.map((item, idx) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.Header className="m-0">
            <Accordion.Trigger className="group flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--kante-surface-subtle)] cursor-pointer">
              <span className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-6 min-w-[26px] shrink-0 items-center justify-center rounded-[4px] border border-[var(--kante-border)] bg-[var(--kante-accent)] px-1 font-mono text-[10.5px] font-bold text-[var(--kante-accent-fg)]">
                  {item.indexLabel ?? String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-[14px] font-bold text-[var(--kante-ink)]">
                  {item.title}
                </span>
              </span>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="shrink-0 text-[var(--kante-ink-muted)] transition-transform duration-200 group-data-[panel-open]:rotate-180"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="overflow-hidden border-t border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)]/55 px-4 py-3.5 text-[13px] leading-relaxed text-[var(--kante-ink-muted)]">
            {item.content}
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

export interface KanteCollapsibleProps {
  trigger: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
  className?: string;
}

export function KanteCollapsible({
  trigger,
  defaultOpen = false,
  children,
  className,
}: KanteCollapsibleProps) {
  return (
    <Collapsible.Root
      data-slot="kante-collapsible"
      defaultOpen={defaultOpen}
      className={cn(
        'overflow-hidden rounded-[8px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)]',
        className,
      )}
    >
      <Collapsible.Trigger className="group flex min-h-[44px] w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-[13px] font-bold text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)] cursor-pointer">
        <span>{trigger}</span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className="shrink-0 text-[var(--kante-ink-muted)] transition-transform duration-150 group-data-[panel-open]:rotate-180"
        />
      </Collapsible.Trigger>
      <Collapsible.Panel className="border-t border-[var(--kante-divider)] px-3.5 py-3 text-[13px] text-[var(--kante-ink-muted)]">
        {children}
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
