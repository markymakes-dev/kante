import React, { useId } from 'react';
import { Switch } from '@base-ui/react/switch';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../utils';
import { resolveKanteTransition } from '../motion';

export interface KanteToggleProps {
  id?: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  reducedMotionOverride?: boolean;
  className?: string;
}

export const KanteToggle: React.FC<KanteToggleProps> = ({
  id,
  label,
  description,
  checked,
  onCheckedChange,
  disabled = false,
  reducedMotionOverride,
  className,
}) => {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const sysReduced = useReducedMotion();
  const reduced = reducedMotionOverride ?? sysReduced;

  return (
    <div
      data-slot="kante-toggle"
      className={cn(
        'flex min-h-[44px] items-center justify-between gap-4 rounded-[8px] border border-[var(--kante-divider)] bg-[var(--kante-surface)] px-3.5 py-2.5',
        disabled && 'opacity-50',
        className,
      )}
    >
      <div className="min-w-0">
        <label
          htmlFor={fieldId}
          className={cn(
            'block text-[13px] font-bold leading-snug text-[var(--kante-ink)]',
            !disabled && 'cursor-pointer',
          )}
        >
          {label}
        </label>
        {description ? (
          <p className="mt-0.5 text-[11.5px] leading-snug text-[var(--kante-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>

      <Switch.Root
        id={fieldId}
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        data-slot="kante-toggle-track"
        className={cn(
          'relative inline-flex h-[28px] w-[48px] shrink-0 items-center rounded-[6px] border-[1.5px] p-[2px] transition-colors cursor-pointer disabled:cursor-not-allowed',
          checked
            ? 'border-[#121826] bg-[var(--kante-accent)]'
            : 'border-[var(--kante-border)] bg-[var(--kante-surface-subtle)]',
          'data-[checked]:border-[#121826]',
        )}
      >
        <Switch.Thumb
          data-slot="kante-toggle-thumb"
          render={(thumbProps) => (
            <motion.span
              {...(thumbProps as Record<string, unknown>)}
              layout
              transition={resolveKanteTransition('spatialFast', reduced)}
              className={cn(
                'block h-[20px] w-[20px] rounded-[4px] border-[1.5px] border-[#121826] bg-[#FFFFFF] shadow-[1px_1px_0_#121826]',
                checked ? 'translate-x-[20px]' : 'translate-x-0',
              )}
            />
          )}
        />
      </Switch.Root>
    </div>
  );
};
