import React, { useEffect, useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { AlertTriangle, X } from 'lucide-react';
import { cn } from '../utils';

export interface KanteSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  isDirty?: boolean;
  discardTitle?: string;
  discardMessage?: string;
  onDiscardConfirm?: () => void;
  children: React.ReactNode;
  className?: string;
}

export const KanteSheet: React.FC<KanteSheetProps> = ({
  open,
  onOpenChange,
  title,
  description,
  isDirty = false,
  discardTitle = 'Discard unsaved changes?',
  discardMessage = 'You have unsaved edits inside this sheet. Keep editing to preserve your work.',
  onDiscardConfirm,
  children,
  className,
}) => {
  const [confirmingDiscard, setConfirmingDiscard] = useState(false);

  useEffect(() => {
    if (!open || !isDirty) {
      setConfirmingDiscard(false);
    }
  }, [open, isDirty]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && isDirty) {
      setConfirmingDiscard(true);
      return;
    }
    setConfirmingDiscard(false);
    onOpenChange(nextOpen);
  };

  const confirmDiscard = () => {
    setConfirmingDiscard(false);
    onDiscardConfirm?.();
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-[#121826]/55 backdrop-blur-[1px]" />
        <Dialog.Viewport className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
          <Dialog.Popup
            data-slot="kante-sheet"
            className={cn(
              'kante-modal-popup w-full max-h-[90vh] overflow-y-auto rounded-b-none p-5 sm:max-w-[460px] sm:rounded-[10px]',
              className,
            )}
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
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
                className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[8px] border border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-accent)] hover:text-[var(--kante-accent-fg)] cursor-pointer sm:h-9 sm:w-9"
              >
                <X size={16} aria-hidden="true" />
              </Dialog.Close>
            </div>

            {confirmingDiscard ? (
              <div
                role="alert"
                data-slot="kante-sheet-discard-guard"
                className="mb-4 space-y-3 rounded-[8px] border-[1.5px] border-l-[4px] border-[var(--kante-border)] border-l-[#EA580C] bg-[color-mix(in_srgb,#EA580C_8%,var(--kante-surface))] p-3.5"
              >
                <div className="flex items-start gap-2.5">
                  <AlertTriangle
                    size={16}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[var(--kante-orange-text)]"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-[13px] font-bold text-[var(--kante-orange-text)]">
                      {discardTitle}
                    </p>
                    <p className="text-[12px] leading-relaxed text-[var(--kante-ink-muted)]">
                      {discardMessage}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmingDiscard(false)}
                    className="kante-btn kante-btn-surface min-h-[40px] px-3 py-1.5 text-[12px]"
                  >
                    Keep editing
                  </button>
                  <button
                    type="button"
                    onClick={confirmDiscard}
                    className="kante-btn min-h-[40px] border-[#121826] bg-[#9F1239] px-3 py-1.5 text-[12px] text-white hover:bg-[#881337]"
                  >
                    Discard changes
                  </button>
                </div>
              </div>
            ) : null}

            {children}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
