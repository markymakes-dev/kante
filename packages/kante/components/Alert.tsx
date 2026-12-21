import React from 'react';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { cn } from '../utils';

export type KanteAlertTone = 'info' | 'success' | 'warning' | 'danger';

export interface KanteAlertProps {
  tone?: KanteAlertTone;
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const ALERT_STYLES: Record<KanteAlertTone, { border: string; accent: string; icon: React.ReactNode }> = {
  info: {
    border: 'border-l-[#2563EB]',
    accent: 'text-[var(--kante-cobalt-text)]',
    icon: <Info size={16} aria-hidden="true" />,
  },
  success: {
    border: 'border-l-[#047857]',
    accent: 'text-[var(--kante-emerald-text)]',
    icon: <CheckCircle2 size={16} aria-hidden="true" />,
  },
  warning: {
    border: 'border-l-[#EA580C]',
    accent: 'text-[var(--kante-orange-text)]',
    icon: <AlertTriangle size={16} aria-hidden="true" />,
  },
  danger: {
    border: 'border-l-[#E11D48]',
    accent: 'text-[var(--kante-crimson-text)]',
    icon: <XCircle size={16} aria-hidden="true" />,
  },
};

export const KanteAlert: React.FC<KanteAlertProps> = ({
  tone = 'info',
  title,
  children,
  className,
}) => {
  const style = ALERT_STYLES[tone];
  return (
    <div
      data-slot="kante-alert"
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-2.5 rounded-[8px] border-[length:var(--kante-edge-width)] border-l-[4px] border-[var(--kante-border)] bg-[var(--kante-surface)] px-3.5 py-2.5 text-[13px] text-[var(--kante-ink)]',
        style.border,
        className,
      )}
    >
      <span className={cn('mt-0.5 shrink-0', style.accent)}>{style.icon}</span>
      <div className="min-w-0 space-y-0.5">
        {title ? <p className={cn('font-semibold leading-snug', style.accent)}>{title}</p> : null}
        <div className="text-[12.5px] leading-relaxed text-[var(--kante-ink-muted)]">{children}</div>
      </div>
    </div>
  );
};
