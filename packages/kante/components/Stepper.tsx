import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../utils';

export interface KanteStepItem {
  key: string;
  label: string;
  detail?: string;
}

export interface KanteStepperProps {
  steps: KanteStepItem[];
  currentIndex: number;
  onSelect?: (index: number) => void;
  ariaLabel?: string;
  className?: string;
}

export const KanteStepper: React.FC<KanteStepperProps> = ({
  steps,
  currentIndex,
  onSelect,
  ariaLabel = 'Workflow steps',
  className,
}) => {
  return (
    <nav
      data-slot="kante-stepper"
      aria-label={ariaLabel}
      className={cn('w-full max-w-full overflow-x-auto pb-1', className)}
    >
      <ol className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-stretch">
        {steps.map((step, index) => {
          const status =
            index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'upcoming';
          const interactive = Boolean(onSelect);
          const content = (
            <>
              <span
                aria-hidden="true"
                className={cn(
                  'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] border-[1.5px] font-mono text-[11px] font-bold tabular-nums',
                  status === 'done'
                    ? 'border-[#121826] bg-[#047857] text-white'
                    : status === 'current'
                      ? 'border-[#121826] bg-[var(--kante-accent)] text-[var(--kante-accent-fg)]'
                      : 'border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] text-[var(--kante-ink-muted)]',
                )}
              >
                {status === 'done' ? <Check size={13} strokeWidth={2.8} /> : index + 1}
              </span>
              <span className="min-w-0 text-left">
                <span
                  className={cn(
                    'block truncate text-[12.5px] font-bold leading-tight',
                    status === 'upcoming'
                      ? 'text-[var(--kante-ink-muted)]'
                      : 'text-[var(--kante-ink)]',
                  )}
                >
                  {step.label}
                </span>
                {step.detail ? (
                  <span className="mt-0.5 block truncate font-mono text-[10.5px] leading-tight text-[var(--kante-ink-muted)]">
                    {step.detail}
                  </span>
                ) : null}
              </span>
            </>
          );

          const frameClass = cn(
            'flex min-h-[44px] w-full min-w-0 items-center gap-2.5 rounded-[8px] border-[1.5px] px-3 py-2 transition-colors',
            status === 'current'
              ? 'border-[var(--kante-border)] bg-[var(--kante-surface)] shadow-[2px_2px_0_var(--kante-shadow)]'
              : status === 'done'
                ? 'border-[var(--kante-border)] bg-[color-mix(in_srgb,#047857_8%,var(--kante-surface))]'
                : 'border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)]',
            interactive && 'cursor-pointer hover:border-[var(--kante-border)]',
          );

          return (
            <li key={step.key} className="min-w-0 flex-1">
              {interactive ? (
                <button
                  type="button"
                  aria-current={status === 'current' ? 'step' : undefined}
                  onClick={() => onSelect?.(index)}
                  className={frameClass}
                >
                  {content}
                </button>
              ) : (
                <div aria-current={status === 'current' ? 'step' : undefined} className={frameClass}>
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
