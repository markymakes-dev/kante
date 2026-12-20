import React, { useId } from 'react';
import { NumberField } from '@base-ui/react/number-field';
import { Minus, Plus } from 'lucide-react';
import { cn } from '../utils';

export interface KanteNumberFieldProps {
  id?: string;
  label?: string;
  hint?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  value: number | null;
  onChange: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  showSteppers?: boolean;
  disabled?: boolean;
  error?: string | boolean;
  className?: string;
}

/**
 * KanteNumberField — Null-safe numeric/currency input built on Base UI NumberField.
 * Zero-Backspace Contract:
 * - Never coerces `null` to `0` inside `onValueChange` (Backspace clears `0` cleanly).
 * - Auto-selects `"0"` on focus so typing immediately replaces zero.
 * - Uses `inputMode="decimal"` and `max-w-full min-w-0` for mobile ergonomics.
 */
export const KanteNumberField: React.FC<KanteNumberFieldProps> = ({
  id,
  label,
  hint,
  prefix,
  suffix,
  value,
  onChange,
  min,
  max,
  step = 1,
  placeholder = '0',
  showSteppers = true,
  disabled = false,
  error = false,
  className,
}) => {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorMessage = typeof error === 'string' && error.length > 0 ? error : undefined;
  const errorId = errorMessage ? `${fieldId}-error` : undefined;
  const hasError = Boolean(error);

  return (
    <div data-slot="kante-number-field" className={cn('min-w-0 max-w-full space-y-1.5', className)}>
      {label ? (
        <label htmlFor={fieldId} className="block text-[12.5px] font-bold text-[var(--kante-ink)]">
          {label}
        </label>
      ) : null}

      <NumberField.Root
        value={value}
        onValueChange={(next) => {
          onChange(next ?? null);
        }}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        className="w-full max-w-full min-w-0"
      >
        <NumberField.Group
          data-slot="kante-number-field-group"
          className={cn(
            'flex w-full max-w-full min-w-0 items-stretch overflow-hidden rounded-[8px] border-[1.5px] bg-[var(--kante-surface)] transition-shadow',
            hasError ? 'border-[#9F1239]' : 'border-[var(--kante-border)]',
            'focus-within:shadow-[0_0_0_3px_var(--kante-accent-ring,var(--kante-gold))]',
            disabled && 'opacity-50',
          )}
        >
          {showSteppers ? (
            <NumberField.Decrement
              type="button"
              aria-label={label ? `Decrease ${label}` : 'Decrease value'}
              className="flex min-h-[44px] min-w-[40px] shrink-0 items-center justify-center border-r border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] text-[var(--kante-ink)] transition-colors hover:bg-[var(--kante-accent)] hover:text-[var(--kante-accent-fg)] disabled:opacity-40 cursor-pointer sm:min-h-[38px]"
            >
              <Minus size={14} aria-hidden="true" />
            </NumberField.Decrement>
          ) : null}

          <div className="flex min-w-0 flex-1 items-center">
            {prefix ? (
              <span
                aria-hidden="true"
                className="shrink-0 select-none pl-3 font-mono text-[13.5px] font-bold text-[var(--kante-ink-muted)]"
              >
                {prefix}
              </span>
            ) : null}

            <NumberField.Input
              id={fieldId}
              inputMode="decimal"
              placeholder={placeholder}
              aria-invalid={hasError || undefined}
              aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
              onFocus={(e) => {
                if (value === 0 || e.currentTarget.value === '0') {
                  e.currentTarget.select();
                }
              }}
              className={cn(
                'h-[44px] w-full max-w-full min-w-0 flex-1 bg-transparent px-3 font-mono text-[14px] font-semibold tabular-nums text-[var(--kante-ink)] placeholder:text-[var(--kante-ink-muted)]/60 focus:outline-none focus-visible:outline-none sm:h-[38px]',
                Boolean(prefix) && 'pl-1.5',
                Boolean(suffix) && 'pr-1.5',
              )}
            />

            {suffix ? (
              <span
                aria-hidden="true"
                className="shrink-0 select-none pr-3 font-mono text-[12px] font-semibold text-[var(--kante-ink-muted)]"
              >
                {suffix}
              </span>
            ) : null}
          </div>

          {showSteppers ? (
            <NumberField.Increment
              type="button"
              aria-label={label ? `Increase ${label}` : 'Increase value'}
              className="flex min-h-[44px] min-w-[40px] shrink-0 items-center justify-center border-l border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] text-[var(--kante-ink)] transition-colors hover:bg-[var(--kante-accent)] hover:text-[var(--kante-accent-fg)] disabled:opacity-40 cursor-pointer sm:min-h-[38px]"
            >
              <Plus size={14} aria-hidden="true" />
            </NumberField.Increment>
          ) : null}
        </NumberField.Group>
      </NumberField.Root>

      {errorMessage ? (
        <p id={errorId} role="alert" className="text-[11.5px] font-semibold text-[var(--kante-crimson-text)]">
          {errorMessage}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11.5px] text-[var(--kante-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
};
