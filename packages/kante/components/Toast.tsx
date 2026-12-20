import type { ReactNode } from 'react';
import { Toast } from '@base-ui/react/toast';
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from 'lucide-react';
import { cn } from '../utils';

export type KanteToastTone = 'info' | 'success' | 'warning' | 'danger';

export interface KanteToastOptions {
  description?: string;
  tone?: KanteToastTone;
  action?: { label: string; onClick: () => void };
  timeout?: number;
}

const TOAST_STRIPE: Record<KanteToastTone, string> = {
  info: 'border-l-[#2563EB]',
  success: 'border-l-[#047857]',
  warning: 'border-l-[#EA580C]',
  danger: 'border-l-[#9F1239]',
};

function ToastIcon({ tone }: { tone: KanteToastTone }) {
  if (tone === 'success') {
    return <CheckCircle2 size={16} className="shrink-0 text-[var(--kante-emerald-text)]" aria-hidden="true" />;
  }
  if (tone === 'warning') {
    return <TriangleAlert size={16} className="shrink-0 text-[var(--kante-orange-text)]" aria-hidden="true" />;
  }
  if (tone === 'danger') {
    return <AlertCircle size={16} className="shrink-0 text-[var(--kante-crimson-text)]" aria-hidden="true" />;
  }
  return <Info size={16} className="shrink-0 text-[var(--kante-cobalt-text)]" aria-hidden="true" />;
}

function ToastList() {
  const { toasts } = Toast.useToastManager();
  return (
    <Toast.Portal>
      <Toast.Viewport
        data-slot="kante-toast-viewport"
        className="pointer-events-none fixed bottom-4 right-4 z-[120] flex w-[min(92vw,360px)] flex-col gap-2 outline-none"
      >
        {toasts.map((toast) => {
          const tone = ((toast.data as { tone?: KanteToastTone } | undefined)?.tone ??
            (toast.type as KanteToastTone | undefined) ??
            'info') as KanteToastTone;
          const safeTone: KanteToastTone = TOAST_STRIPE[tone] ? tone : 'info';

          return (
            <Toast.Root
              key={toast.id}
              toast={toast}
              data-slot="kante-toast"
              className={cn(
                'pointer-events-auto flex items-start justify-between gap-3 rounded-[10px] border-[1.5px] border-l-[4px] border-[var(--kante-border)] bg-[var(--kante-surface)] p-3.5 text-[var(--kante-ink)] shadow-[var(--kante-shadow-md)]',
                TOAST_STRIPE[safeTone],
              )}
            >
              <div className="flex min-w-0 items-start gap-2.5">
                <ToastIcon tone={safeTone} />
                <div className="min-w-0 space-y-0.5">
                  <Toast.Title className="block text-[13px] font-bold leading-snug text-[var(--kante-ink)]" />
                  <Toast.Description className="block text-[12px] leading-snug text-[var(--kante-ink-muted)]" />
                  {toast.actionProps ? (
                    <Toast.Action className="mt-2 inline-flex min-h-[28px] items-center rounded-[4px] border border-[#121826] bg-[var(--kante-accent)] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[var(--kante-accent-fg)] cursor-pointer" />
                  ) : null}
                </div>
              </div>
              <Toast.Close
                aria-label="Dismiss notification"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border border-[var(--kante-divider)] text-[var(--kante-ink-muted)] hover:bg-[var(--kante-surface-subtle)] hover:text-[var(--kante-ink)] cursor-pointer"
              >
                <X size={13} aria-hidden="true" />
              </Toast.Close>
            </Toast.Root>
          );
        })}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

export function KanteToastProvider({ children }: { children: ReactNode }) {
  return (
    <Toast.Provider timeout={4500} limit={4}>
      {children}
      <ToastList />
    </Toast.Provider>
  );
}

export function useKanteToast() {
  const manager = Toast.useToastManager();

  const push = (title: string, opts: KanteToastOptions = {}) =>
    manager.add({
      title,
      description: opts.description,
      type: opts.tone ?? 'info',
      timeout: opts.timeout ?? 4500,
      data: { tone: opts.tone ?? 'info' },
      actionProps: opts.action
        ? {
            children: opts.action.label,
            onClick: opts.action.onClick,
          }
        : undefined,
    });

  return {
    add: push,
    info: (title: string, opts?: Omit<KanteToastOptions, 'tone'>) =>
      push(title, { ...opts, tone: 'info' }),
    success: (title: string, opts?: Omit<KanteToastOptions, 'tone'>) =>
      push(title, { ...opts, tone: 'success' }),
    warning: (title: string, opts?: Omit<KanteToastOptions, 'tone'>) =>
      push(title, { ...opts, tone: 'warning' }),
    error: (title: string, opts?: Omit<KanteToastOptions, 'tone'>) =>
      push(title, { ...opts, tone: 'danger' }),
    promise: <T,>(
      promise: Promise<T>,
      labels: { loading: string; success: string; error: string },
    ) =>
      manager.promise(promise, {
        loading: { title: labels.loading, type: 'info', data: { tone: 'info' } },
        success: () => ({ title: labels.success, type: 'success', data: { tone: 'success' } }),
        error: () => ({ title: labels.error, type: 'danger', data: { tone: 'danger' } }),
      }),
    close: manager.close,
  };
}
