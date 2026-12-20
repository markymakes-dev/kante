import React, { useId, useMemo, useState } from 'react';
import { Popover } from '@base-ui/react/popover';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from '../utils';

export interface KanteDatePickerProps {
  id?: string;
  label?: string;
  value: string | null;
  onChange: (isoDate: string | null) => void;
  min?: string;
  max?: string;
  placeholder?: string;
  clearable?: boolean;
  disabled?: boolean;
  className?: string;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function toIso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatReadable(iso: string | null): string {
  if (!iso) return '';
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return iso;
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).format(
    new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])),
  );
}

export const KanteDatePicker: React.FC<KanteDatePickerProps> = ({
  id,
  label,
  value,
  onChange,
  min,
  max,
  placeholder = 'Select date',
  clearable = true,
  disabled = false,
  className,
}) => {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const inputId = `${fieldId}-exact`;
  const today = useMemo(() => new Date(), []);
  const todayIso = useMemo(() => toIso(today), [today]);

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'calendar' | 'input'>('calendar');
  const [viewYear, setViewYear] = useState(() => today.getFullYear());
  const [viewMonth, setViewMonth] = useState(() => today.getMonth());

  const presets = useMemo(
    () => [
      { id: 'today', label: 'Today', iso: todayIso },
      { id: 'tomorrow', label: 'Tomorrow', iso: toIso(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)) },
      { id: 'p3', label: '+3d', iso: toIso(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3)) },
      { id: 'p7', label: '+7d', iso: toIso(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7)) },
    ],
    [today, todayIso],
  );

  const cells = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1).getDay();
    const total = new Date(viewYear, viewMonth + 1, 0).getDate();
    const list: Array<{ iso: string; day: number; inMonth: boolean }> = [];
    for (let i = first - 1; i >= 0; i--) {
      const d = new Date(viewYear, viewMonth, -i);
      list.push({ iso: toIso(d), day: d.getDate(), inMonth: false });
    }
    for (let d = 1; d <= total; d++) {
      list.push({ iso: toIso(new Date(viewYear, viewMonth, d)), day: d, inMonth: true });
    }
    while (list.length < 42) {
      const d = new Date(viewYear, viewMonth, total + (list.length - first - total) + 1);
      list.push({ iso: toIso(d), day: d.getDate(), inMonth: false });
    }
    return list;
  }, [viewYear, viewMonth]);

  const monthLabel = useMemo(
    () => new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(new Date(viewYear, viewMonth, 1)),
    [viewYear, viewMonth],
  );

  const stepMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  return (
    <div data-slot="kante-date-picker" className={cn('space-y-1', className)}>
      {label ? (
        <label htmlFor={fieldId} className="block text-[12.5px] font-bold text-[var(--kante-ink)]">
          {label}
        </label>
      ) : null}
      <Popover.Root open={open} onOpenChange={(next) => !disabled && setOpen(next)}>
        <div className="relative flex items-center">
          <Popover.Trigger
            id={fieldId}
            type="button"
            disabled={disabled}
            className={cn(
              'kante-input flex h-[40px] w-full items-center justify-between gap-2 py-0 text-left cursor-pointer disabled:opacity-50',
              clearable && value && !disabled && 'pr-9',
            )}
          >
            <span className="inline-flex min-w-0 items-center gap-2">
              <Calendar size={14} className="shrink-0 text-[var(--kante-ink-muted)]" aria-hidden="true" />
              <span className={cn('truncate font-mono text-[13px] tabular-nums', value ? 'font-semibold' : 'text-[var(--kante-ink-muted)]')}>
                {formatReadable(value) || placeholder}
              </span>
            </span>
          </Popover.Trigger>
          {clearable && value && !disabled ? (
            <button
              type="button"
              aria-label="Clear date"
              onClick={() => onChange(null)}
              className="absolute right-2 inline-flex h-6 w-6 items-center justify-center rounded-[4px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] text-[var(--kante-ink)] hover:bg-[var(--kante-gold)] hover:text-[#121826] cursor-pointer"
            >
              <X size={12} aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <Popover.Portal>
          <Popover.Positioner sideOffset={6} align="start" className="z-[90]">
            <Popover.Popup className="kante-modal-popup w-[min(92vw,312px)] p-3 space-y-3">
              <div className="flex items-center justify-between">
                <div className="grid grid-cols-2 rounded-[6px] border border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] p-0.5 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setMode('calendar')}
                    className={cn('rounded-[4px] px-2.5 py-1 cursor-pointer', mode === 'calendar' ? 'bg-[var(--kante-gold)] text-[#121826]' : 'text-[var(--kante-ink-muted)]')}
                  >
                    Calendar
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('input')}
                    className={cn('rounded-[4px] px-2.5 py-1 cursor-pointer', mode === 'input' ? 'bg-[var(--kante-gold)] text-[#121826]' : 'text-[var(--kante-ink-muted)]')}
                  >
                    Input
                  </button>
                </div>
                <span className="font-mono text-[10px] font-bold text-[var(--kante-ink-muted)]">PHT</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {presets.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onChange(p.iso);
                      setOpen(false);
                    }}
                    className={cn(
                      'rounded-[4px] border px-2 py-0.5 font-mono text-[10.5px] font-bold cursor-pointer',
                      value === p.iso
                        ? 'border-[#121826] bg-[var(--kante-gold)] text-[#121826]'
                        : 'border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] text-[var(--kante-ink)]',
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {mode === 'calendar' ? (
                <div className="space-y-2 border-t border-[var(--kante-divider)] pt-2.5">
                  <div className="flex items-center justify-between">
                    <button type="button" aria-label="Previous month" onClick={() => stepMonth(-1)} className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] cursor-pointer">
                      <ChevronLeft size={14} aria-hidden="true" />
                    </button>
                    <span className="font-display text-[13px] font-bold">{monthLabel}</span>
                    <button type="button" aria-label="Next month" onClick={() => stepMonth(1)} className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] cursor-pointer">
                      <ChevronRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="grid grid-cols-7 gap-0.5 text-center font-mono text-[10px] font-bold text-[var(--kante-ink-muted)]">
                    {WEEKDAYS.map((w) => <span key={w}>{w}</span>)}
                  </div>
                  <div className="grid grid-cols-7 gap-0.5">
                    {cells.map((cell) => {
                      const isSelected = value === cell.iso;
                      const out = Boolean((min && cell.iso < min) || (max && cell.iso > max));
                      return (
                        <button
                          key={cell.iso}
                          type="button"
                          disabled={out}
                          onClick={() => {
                            onChange(cell.iso);
                            setOpen(false);
                          }}
                          className={cn(
                            'flex h-8 w-full items-center justify-center rounded-[6px] font-mono text-[11.5px] font-semibold tabular-nums cursor-pointer disabled:opacity-30',
                            isSelected
                              ? 'border-[1.5px] border-[#121826] bg-[var(--kante-gold)] font-bold text-[#121826]'
                              : cell.iso === todayIso
                                ? 'border border-[var(--kante-border)] bg-[var(--kante-surface-subtle)]'
                                : cell.inMonth
                                  ? 'hover:bg-[var(--kante-surface-subtle)]'
                                  : 'text-[var(--kante-ink-muted)]/50',
                          )}
                        >
                          {cell.day}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="border-t border-[var(--kante-divider)] pt-2.5">
                  <label htmlFor={inputId} className="mb-1 block font-mono text-[10.5px] font-bold text-[var(--kante-ink-muted)]">
                    Exact date
                  </label>
                  <input
                    id={inputId}
                    type="date"
                    value={value ?? ''}
                    min={min}
                    max={max}
                    onChange={(e) => onChange(e.target.value.trim() || null)}
                    className="kante-input h-[38px] font-mono text-[13px]"
                  />
                </div>
              )}
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
};
