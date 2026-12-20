import React, { useId, useMemo, useState } from 'react';
import { Popover } from '@base-ui/react/popover';
import { Check, ChevronDown, Search } from 'lucide-react';
import { cn } from '../utils';
import { KANTE_PIP_BG, normalizeKanteTone } from './Stamp';
import { KanteSheet } from './Sheet';

export interface KanteSelectOption {
  value: string;
  label: string;
  sublabel?: string;
  tone?: string | null;
}

export interface KanteSelectProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: KanteSelectOption[];
  placeholder?: string;
  searchable?: boolean;
  disabled?: boolean;
  className?: string;
}

export const KanteSelect: React.FC<KanteSelectProps> = ({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = 'Select option',
  searchable,
  disabled = false,
  className,
}) => {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const searchId = `${fieldId}-search`;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const useSheet = searchable ?? options.length > 8;
  const selected = options.find((o) => o.value === value) ?? null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) || (o.sublabel?.toLowerCase().includes(q) ?? false),
    );
  }, [options, query]);

  const select = (next: string) => {
    onChange(next);
    setQuery('');
    setOpen(false);
  };

  const rows =
    filtered.length === 0 ? (
      <p className="px-3 py-4 text-center text-[12.5px] text-[var(--kante-ink-muted)]">
        No matches found.
      </p>
    ) : (
      <div className="divide-y divide-[var(--kante-divider)]">
        {filtered.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => select(opt.value)}
              className={cn(
                'flex w-full items-center justify-between gap-2.5 px-3 py-2.5 text-left transition-colors cursor-pointer',
                active
                  ? 'bg-[color-mix(in_srgb,var(--kante-gold)_20%,var(--kante-surface))] text-[var(--kante-ink)]'
                  : 'text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]',
              )}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                {opt.tone ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-[8px] w-[8px] shrink-0 rounded-[2px] border border-[var(--kante-border)]',
                      KANTE_PIP_BG[normalizeKanteTone(opt.tone)],
                    )}
                  />
                ) : null}
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold leading-tight">{opt.label}</p>
                  {opt.sublabel ? (
                    <p className="mt-0.5 truncate font-mono text-[11px] leading-tight text-[var(--kante-ink-muted)]">
                      {opt.sublabel}
                    </p>
                  ) : null}
                </div>
              </div>
              {active ? <Check size={15} className="shrink-0" aria-hidden="true" /> : null}
            </button>
          );
        })}
      </div>
    );

  const triggerInner = (
    <>
      <span className="flex min-w-0 items-center gap-2">
        {selected?.tone ? (
          <span
            aria-hidden="true"
            className={cn(
              'h-[8px] w-[8px] shrink-0 rounded-[2px] border border-[var(--kante-border)]',
              KANTE_PIP_BG[normalizeKanteTone(selected.tone)],
            )}
          />
        ) : null}
        <span
          className={cn(
            'truncate text-[13px]',
            selected ? 'font-semibold text-[var(--kante-ink)]' : 'text-[var(--kante-ink-muted)]',
          )}
        >
          {selected ? selected.label : placeholder}
        </span>
      </span>
      <ChevronDown size={15} className="shrink-0 text-[var(--kante-ink-muted)]" aria-hidden="true" />
    </>
  );

  if (useSheet) {
    return (
      <div data-slot="kante-select" className={cn('space-y-1', className)}>
        {label ? (
          <label htmlFor={fieldId} className="block text-[12.5px] font-bold text-[var(--kante-ink)]">
            {label}
          </label>
        ) : null}
        <button
          id={fieldId}
          type="button"
          disabled={disabled}
          onClick={() => setOpen(true)}
          className="kante-input flex h-[40px] w-full items-center justify-between gap-2 py-0 text-left cursor-pointer disabled:opacity-50"
        >
          {triggerInner}
        </button>
        <KanteSheet
          open={open}
          onOpenChange={(next) => {
            if (!next) setQuery('');
            setOpen(next);
          }}
          title={label || placeholder}
        >
          <div className="space-y-3">
            <div className="relative">
              <Search
                size={14}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--kante-ink-muted)]"
              />
              <input
                id={searchId}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search options…"
                className="kante-input h-[38px] pl-9 text-[13px]"
              />
            </div>
            <div className="overflow-hidden rounded-[10px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)]">
              {rows}
            </div>
          </div>
        </KanteSheet>
      </div>
    );
  }

  return (
    <div data-slot="kante-select" className={cn('space-y-1', className)}>
      {label ? (
        <label htmlFor={fieldId} className="block text-[12.5px] font-bold text-[var(--kante-ink)]">
          {label}
        </label>
      ) : null}
      <Popover.Root open={open} onOpenChange={(next) => !disabled && setOpen(next)}>
        <Popover.Trigger
          id={fieldId}
          type="button"
          disabled={disabled}
          className="kante-input flex h-[40px] w-full items-center justify-between gap-2 py-0 text-left cursor-pointer disabled:opacity-50"
        >
          {triggerInner}
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner sideOffset={6} align="start" className="z-[90]">
            <Popover.Popup className="kante-modal-popup w-[min(92vw,320px)] max-h-[300px] overflow-y-auto">
              {rows}
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
};
