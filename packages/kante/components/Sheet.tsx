import React from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { X } from 'lucide-react';
import { cn } from '../utils';

export interface KanteSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const KanteSheet: React.FC<KanteSheetProps> = ({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
}) => {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-[#121826]/55 backdrop-blur-[1px]" />
        <Dialog.Viewport className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
          <Dialog.Popup
            className={cn(
              'kante-modal-popup w-full max-h-[90vh] overflow-y-auto rounded-b-none p-5 sm:max-w-[460px] sm:rounded-[10px]',
              className,
            )}
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="space-y-1">
                <Dialog.Title className="font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--kante-ink)]">
                  {title}
                </Dialog.Title>
                {description ? (
                  <Dialog.Description className="text-[13px] text-[var(--kante-ink-muted)]">
                    {description}
                  </Dialog.Description>
                ) : null}
              </div>
              <Dialog.Close
                type="button"
                aria-label="Close sheet"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-gold)] hover:text-[#121826] cursor-pointer"
              >
                <X size={15} aria-hidden="true" />
              </Dialog.Close>
            </div>
            {children}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
