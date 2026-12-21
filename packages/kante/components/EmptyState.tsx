import React from 'react';
import { cn } from '../utils';

export interface KanteEmptyStateProps {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export const KanteEmptyState: React.FC<KanteEmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  className,
}) => {
  return (
    <div
      data-slot="kante-empty-state"
      className={cn(
        'flex flex-col items-center justify-center rounded-[10px] border-[length:var(--kante-edge-width)] border-dashed border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] px-5 py-10 text-center',
        className,
      )}
    >
      {icon ? (
        <div
          aria-hidden="true"
          className="kante-chamfer mb-4 inline-flex h-12 w-12 items-center justify-center border-[1.5px] border-[#121826] bg-[var(--kante-accent)] text-[var(--kante-accent-fg)]"
        >
          {icon}
        </div>
      ) : null}

      <h3 className="font-display text-[17px] font-bold tracking-[-0.02em] text-[var(--kante-ink)]">
        {title}
      </h3>
      {description ? (
        <p className="mt-1.5 max-w-[36ch] text-[13px] leading-relaxed text-[var(--kante-ink-muted)]">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-5 flex flex-wrap items-center justify-center gap-2">{action}</div> : null}
    </div>
  );
};
