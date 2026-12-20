import React, { useId, useState } from 'react';
import { Popover } from '@base-ui/react/popover';
import { Clock } from 'lucide-react';
import { cn } from '../utils';

export interface KanteTimePickerProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (label: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

const PRESETS = [
  '8:00 AM – 12:00 PM PHT',
  '1:00 PM – 4:00 PM PHT',
  '1:00 PM – 5:00 PM PHT',
  '5:00 PM – 8:00 PM PHT',
];
const HOURS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
const MINS = ['00', '15', '30', '45'];

export const KanteTimePicker: React.FC<KanteTimePickerProps> = ({
  id,
  label,
  value,
  onChange,
  placeholder = 'Select time window (PHT)',
  disabled = false,
  className,
}) => {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const [open, setOpen] = useState(false);
  const [sh, setSh] = useState('1');
  const [sm, setSm] = useState('00');
  const [smer, setSmer] = useState<'AM' | 'PM'>('PM');
  const [eh, setEh] = useState('4');
  const [em, setEm] = useState('00');
  const [emer, setEmer] = useState<'AM' | 'PM'>('PM');

  return (
    <div data-slot="kante-time-picker" className={cn('space-y-1', className)}>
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
          className="kante-input flex h-[40px] w-full items-center gap-2 py-0 text-left cursor-pointer disabled:opacity-50"
        >
          <Clock size={14} className="shrink-0 text-[var(--kante-ink-muted)]" aria-hidden="true" />
          <span className={cn('truncate font-mono text-[13px] tabular-nums', value ? 'font-semibold' : 'text-[var(--kante-ink-muted)]')}>
            {value || placeholder}
          </span>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner sideOffset={6} align="start" className="z-[90]">
            <Popover.Popup className="kante-modal-popup w-[min(92vw,312px)] p-3 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-bold uppercase text-[var(--kante-ink-muted)]">
                  12h Event Window
                </span>
                <span className="rounded-[4px] border border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] font-bold">
                  PHT
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {PRESETS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      onChange(p);
                      setOpen(false);
                    }}
                    className={cn(
                      'rounded-[4px] border px-2 py-1 font-mono text-[10px] font-bold cursor-pointer',
                      value === p
                        ? 'border-[#121826] bg-[var(--kante-gold)] text-[#121826]'
                        : 'border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] text-[var(--kante-ink)]',
                    )}
                  >
                    {p.replace(' PHT', '')}
                  </button>
                ))}
              </div>
              <div className="space-y-2 border-t border-[var(--kante-divider)] pt-2.5">
                <div className="grid grid-cols-3 gap-1.5">
                  <select aria-label="Start hour" value={sh} onChange={(e) => setSh(e.target.value)} className="kante-input h-[34px] px-2 py-0 font-mono text-[12px]">
                    {HOURS.map((h) => <option key={h} value={h}>{h}</option>)}
                  </select>
                  <select aria-label="Start minute" value={sm} onChange={(e) => setSm(e.target.value)} className="kante-input h-[34px] px-2 py-0 font-mono text-[12px]">
                    {MINS.map((m) => <option key={m} value={m}>:{m}</option>)}
                  </select>
                  <button type="button" onClick={() => setSmer((v) => (v === 'AM' ? 'PM' : 'AM'))} className="h-[34px] rounded-[8px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] font-mono text-[12px] font-bold cursor-pointer">
                    {smer}
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <select aria-label="End hour" value={eh} onChange={(e) => setEh(e.target.value)} className="kante-input h-[34px] px-2 py-0 font-mono text-[12px]">
                    {HOURS.map((h) => <option key={h} value={h}>{h}</option>)}
                  </select>
                  <select aria-label="End minute" value={em} onChange={(e) => setEm(e.target.value)} className="kante-input h-[34px] px-2 py-0 font-mono text-[12px]">
                    {MINS.map((m) => <option key={m} value={m}>:{m}</option>)}
                  </select>
                  <button type="button" onClick={() => setEmer((v) => (v === 'AM' ? 'PM' : 'AM'))} className="h-[34px] rounded-[8px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] font-mono text-[12px] font-bold cursor-pointer">
                    {emer}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onChange(`${sh}:${sm} ${smer} – ${eh}:${em} ${emer} PHT`);
                    setOpen(false);
                  }}
                  className="kante-btn kante-btn-gold w-full py-1.5 text-[12px]"
                >
                  Apply window
                </button>
              </div>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
};
