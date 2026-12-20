import type { ReactNode } from 'react';
import { AlertDialog } from '@base-ui/react/alert-dialog';
import { ContextMenu } from '@base-ui/react/context-menu';
import { Dialog } from '@base-ui/react/dialog';
import { Drawer } from '@base-ui/react/drawer';
import { Menu } from '@base-ui/react/menu';
import { Popover } from '@base-ui/react/popover';
import { PreviewCard } from '@base-ui/react/preview-card';
import { Tooltip } from '@base-ui/react/tooltip';
import { X } from 'lucide-react';
import { cn } from '../utils';

export interface KanteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

const MODAL_SIZE = {
  sm: 'w-[min(92vw,380px)]',
  md: 'w-[min(92vw,480px)]',
  lg: 'w-[min(94vw,640px)]',
};

export function KanteDialog({
  open,
  onOpenChange,
  title,
  description,
  footer,
  size = 'md',
  children,
}: KanteDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[70] bg-[#121826]/45 backdrop-blur-[1.5px]" />
        <Dialog.Popup
          data-slot="kante-dialog"
          className={cn(
            'kante-modal-popup fixed left-1/2 top-1/2 z-[71] max-h-[88dvh] -translate-x-1/2 -translate-y-1/2 overflow-hidden flex flex-col',
            MODAL_SIZE[size],
          )}
        >
          <div className="flex shrink-0 items-start justify-between gap-3 border-b-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] px-4 py-3.5">
            <div className="min-w-0">
              <Dialog.Title className="font-display text-[16px] font-bold text-[var(--kante-ink)]">
                {title}
              </Dialog.Title>
              {description ? (
                <Dialog.Description className="mt-0.5 text-[12.5px] text-[var(--kante-ink-muted)]">
                  {description}
                </Dialog.Description>
              ) : null}
            </div>
            <Dialog.Close
              aria-label="Close dialog"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-accent)] hover:text-[var(--kante-accent-fg)] cursor-pointer"
            >
              <X size={15} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">{children}</div>
          {footer ? (
            <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] px-4 py-3">
              {footer}
            </div>
          ) : null}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export interface KanteAlertDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
}

export function KanteAlertDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = true,
  onConfirm,
}: KanteAlertDialogProps) {
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-[80] bg-[#121826]/50 backdrop-blur-[1.5px]" />
        <AlertDialog.Popup
          data-slot="kante-alert-dialog"
          className="kante-modal-popup fixed left-1/2 top-1/2 z-[81] w-[min(92vw,420px)] -translate-x-1/2 -translate-y-1/2 p-5 space-y-4"
        >
          <div className="space-y-1.5">
            <AlertDialog.Title className="font-display text-[17px] font-bold text-[var(--kante-ink)]">
              {title}
            </AlertDialog.Title>
            <AlertDialog.Description className="text-[13px] leading-relaxed text-[var(--kante-ink-muted)]">
              {description}
            </AlertDialog.Description>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <AlertDialog.Close className="kante-btn kante-btn-surface min-h-[40px] px-4 py-2 text-[13px]">
              {cancelLabel}
            </AlertDialog.Close>
            <button
              type="button"
              onClick={() => {
                onConfirm();
                onOpenChange(false);
              }}
              className={cn(
                'kante-btn min-h-[40px] px-4 py-2 text-[13px]',
                danger
                  ? 'border-[#121826] bg-[#9F1239] text-white hover:bg-[#881337]'
                  : 'kante-btn-accent',
              )}
            >
              {confirmLabel}
            </button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

export interface KanteMenuItemDef {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

export interface KanteDropdownMenuProps {
  trigger: ReactNode;
  items: Array<KanteMenuItemDef | { type: 'separator'; id: string } | { type: 'label'; id: string; text: string }>;
  align?: 'start' | 'end' | 'center';
}

export function KanteDropdownMenu({
  trigger,
  items,
  align = 'end',
}: KanteDropdownMenuProps) {
  return (
    <Menu.Root>
      <Menu.Trigger
        render={
          <button
            type="button"
            className="kante-btn kante-btn-surface min-h-[40px] px-3 py-1.5 text-[13px]"
          >
            {trigger}
          </button>
        }
      />
      <Menu.Portal>
        <Menu.Positioner sideOffset={6} align={align} className="z-[90]">
          <Menu.Popup
            data-slot="kante-menu"
            className="kante-modal-popup min-w-[210px] p-1.5 space-y-0.5"
          >
            {items.map((item) => {
              if ('type' in item && item.type === 'separator') {
                return <Menu.Separator key={item.id} className="my-1 h-px bg-[var(--kante-divider)]" />;
              }
              if ('type' in item && item.type === 'label') {
                return (
                  <div
                    key={item.id}
                    className="px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]"
                  >
                    {item.text}
                  </div>
                );
              }
              const entry = item as KanteMenuItemDef;
              return (
                <Menu.Item
                  key={entry.id}
                  disabled={entry.disabled}
                  onClick={entry.onSelect}
                  className={cn(
                    'flex min-h-[36px] items-center justify-between gap-3 rounded-[6px] px-2.5 py-1.5 text-[13px] font-semibold outline-none cursor-pointer data-[disabled]:opacity-45 data-[disabled]:cursor-not-allowed',
                    entry.danger
                      ? 'text-[var(--kante-crimson-text)] data-[highlighted]:bg-[color-mix(in_srgb,var(--kante-crimson)_14%,var(--kante-surface))]'
                      : 'text-[var(--kante-ink)] data-[highlighted]:bg-[color-mix(in_srgb,var(--kante-accent)_22%,var(--kante-surface))]',
                  )}
                >
                  <span className="inline-flex items-center gap-2">
                    {entry.icon}
                    <span>{entry.label}</span>
                  </span>
                  {entry.shortcut ? (
                    <span className="font-mono text-[10.5px] font-bold text-[var(--kante-ink-muted)]">
                      {entry.shortcut}
                    </span>
                  ) : null}
                </Menu.Item>
              );
            })}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

export interface KanteContextMenuProps {
  children: ReactNode;
  items: KanteMenuItemDef[];
}

export function KanteContextMenu({ children, items }: KanteContextMenuProps) {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger className="block">{children}</ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Positioner className="z-[90]">
          <ContextMenu.Popup
            data-slot="kante-context-menu"
            className="kante-modal-popup min-w-[190px] p-1.5 space-y-0.5"
          >
            {items.map((entry) => (
              <ContextMenu.Item
                key={entry.id}
                disabled={entry.disabled}
                onClick={entry.onSelect}
                className={cn(
                  'flex min-h-[34px] items-center justify-between gap-2 rounded-[6px] px-2.5 py-1.5 text-[12.5px] font-semibold outline-none cursor-pointer',
                  entry.danger
                    ? 'text-[var(--kante-crimson-text)] data-[highlighted]:bg-[color-mix(in_srgb,var(--kante-crimson)_14%,var(--kante-surface))]'
                    : 'text-[var(--kante-ink)] data-[highlighted]:bg-[color-mix(in_srgb,var(--kante-accent)_22%,var(--kante-surface))]',
                )}
              >
                <span className="inline-flex items-center gap-2">
                  {entry.icon}
                  <span>{entry.label}</span>
                </span>
                {entry.shortcut ? (
                  <span className="font-mono text-[10px] text-[var(--kante-ink-muted)]">
                    {entry.shortcut}
                  </span>
                ) : null}
              </ContextMenu.Item>
            ))}
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}

export function KanteTooltipProvider({ children }: { children: ReactNode }) {
  return <Tooltip.Provider delay={180}>{children}</Tooltip.Provider>;
}

export interface KanteTooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
}

export function KanteTooltip({ content, children, side = 'top' }: KanteTooltipProps) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={<span className="inline-flex">{children}</span>} />
      <Tooltip.Portal>
        <Tooltip.Positioner side={side} sideOffset={8} className="z-[95]">
          <Tooltip.Popup
            data-slot="kante-tooltip"
            className="rounded-[6px] border-[1.5px] border-[#121826] bg-[#121826] px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#F4F1E8] shadow-[2px_2px_0_var(--kante-accent)]"
          >
            {content}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

export interface KantePopoverProps {
  trigger: ReactNode;
  children: ReactNode;
  align?: 'start' | 'end' | 'center';
}

export function KantePopover({ trigger, children, align = 'start' }: KantePopoverProps) {
  return (
    <Popover.Root>
      <Popover.Trigger render={<span className="inline-flex">{trigger}</span>} />
      <Popover.Portal>
        <Popover.Positioner sideOffset={8} align={align} className="z-[85]">
          <Popover.Popup
            data-slot="kante-popover"
            className="kante-modal-popup w-[min(92vw,300px)] p-4 text-[13px]"
          >
            {children}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

export interface KantePreviewCardProps {
  trigger: ReactNode;
  children: ReactNode;
}

export function KantePreviewCard({ trigger, children }: KantePreviewCardProps) {
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger
        render={
          <span className="cursor-pointer underline decoration-[#2563EB] decoration-2 underline-offset-2 font-semibold text-[var(--kante-cobalt-text)]">
            {trigger}
          </span>
        }
      />
      <PreviewCard.Portal>
        <PreviewCard.Positioner sideOffset={8} className="z-[85]">
          <PreviewCard.Popup
            data-slot="kante-preview-card"
            className="kante-modal-popup w-[min(92vw,280px)] p-3.5 text-[12.5px]"
          >
            {children}
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}

export interface KanteDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
}

export function KanteDrawer({
  open,
  onOpenChange,
  title,
  description,
  children,
}: KanteDrawerProps) {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} swipeDirection="down">
      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-[75] bg-[#121826]/45 backdrop-blur-[1.5px]" />
        <Drawer.Viewport className="fixed inset-0 z-[76] flex items-end justify-center">
          <Drawer.Popup
            data-slot="kante-drawer"
            className="w-full max-w-[540px] max-h-[85dvh] overflow-y-auto rounded-t-[16px] border-x-[1.5px] border-t-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)] p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[0_-4px_0_var(--kante-shadow)]"
          >
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-[2px] bg-[var(--kante-divider)]" />
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <Drawer.Title className="font-display text-[16px] font-bold text-[var(--kante-ink)]">
                  {title}
                </Drawer.Title>
                {description ? (
                  <Drawer.Description className="mt-0.5 text-[12.5px] text-[var(--kante-ink-muted)]">
                    {description}
                  </Drawer.Description>
                ) : null}
              </div>
              <Drawer.Close
                aria-label="Close drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] text-[var(--kante-ink)] cursor-pointer"
              >
                <X size={15} aria-hidden="true" />
              </Drawer.Close>
            </div>
            <Drawer.Content>{children}</Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
