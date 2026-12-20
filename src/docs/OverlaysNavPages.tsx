import { useState } from 'react';
import { Copy, Edit, Info, MoreVertical, Trash2 } from 'lucide-react';
import {
  KanteAccordion,
  KanteAlertDialog,
  KanteBreadcrumb,
  KanteButton,
  KanteCollapsible,
  KanteCommandPalette,
  KanteContextMenu,
  KanteDescriptionList,
  KanteDialog,
  KanteDrawer,
  KanteDropdownMenu,
  KantePagination,
  KantePopover,
  KantePreviewCard,
  KanteStamp,
  KanteTabs,
  KanteTooltip,
  KanteTooltipProvider,
  KanteTreeView,
} from '../../packages/kante/components';
import { CodeBlock, PropsTable, type PropRow } from './CodeBlock';

function DocShell({
  title,
  stamps,
  summary,
  preview,
  code,
  codeLabel,
  propsRows,
}: {
  title: string;
  stamps: Array<{ label: string; tone?: 'gold' | 'cobalt' | 'emerald' | 'orange' | 'crimson' | 'slate' }>;
  summary: string;
  preview: React.ReactNode;
  code: string;
  codeLabel: string;
  propsRows: PropRow[];
}) {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <KanteStamp tone="gold">Overlays &amp; Nav</KanteStamp>
          {stamps.map((s) => (
            <KanteStamp key={s.label} tone={s.tone ?? 'cobalt'} showPip={false}>
              {s.label}
            </KanteStamp>
          ))}
        </div>
        <h1 className="font-display text-[30px] font-bold tracking-[-0.03em] sm:text-[38px]">
          {title}
        </h1>
        <p className="max-w-2xl text-[14.5px] leading-relaxed text-[var(--kante-ink-muted)]">
          {summary}
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="font-display text-[18px] font-bold">Live Preview</h2>
        <div className="kante-card min-w-0 max-w-full p-5 sm:p-6">{preview}</div>
      </section>
      <section className="space-y-2.5">
        <h2 className="font-display text-[18px] font-bold">Usage</h2>
        <CodeBlock code={code} label={codeLabel} language="tsx" />
      </section>
      <section className="space-y-2.5">
        <h2 className="font-display text-[18px] font-bold">Props API</h2>
        <PropsTable rows={propsRows} />
      </section>
    </div>
  );
}

export function DisclosureDoc({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <DocShell
      title="Tabs, Accordion & Collapsible"
      stamps={[{ label: '@base-ui/react', tone: 'cobalt' }, { label: 'v1.0', tone: 'emerald' }]}
      summary="Accessible disclosure primitives featuring boxed and underline Tabs, zero-padded Swiss index Accordions, and lightweight Collapsible blocks."
      preview={
        <div className="space-y-6">
          <KanteTabs
            reducedMotionOverride={reducedMotion}
            items={[
              { value: 'overview', label: 'Overview', badge: 4, content: 'Declared budget across 4 active campus events totals ₱85,000.00.' },
              { value: 'allocations', label: 'Allocations', content: 'Logistics holds ₱22,000.00 for Paskuhan stage, lighting, and logistics.' },
              { value: 'audit', label: 'Audit Trail', content: 'Every receipt upload stores SHA-256 hash and officer timestamp.' },
            ]}
          />
          <KanteAccordion
            defaultValue={['01']}
            items={[
              { value: '01', title: 'Who can declare a new event?', content: 'Governor and Admin roles declare events and initial ceilings; Finance disburses committee allocations.' },
              { value: '02', title: 'Why zero violet/purple in Kante?', content: 'Kante commits strictly to a 5-ink Swiss palette (Gold, Cobalt, Emerald, Orange, Crimson) with AAA/AA contrast.' },
            ]}
          />
          <KanteCollapsible trigger="Show technical migration note">
            All 4 LevelUpSIDS surfaces share <code>tokens.css</code> with zero <code>!important</code> dark-mode overrides.
          </KanteCollapsible>
        </div>
      }
      code={`<KanteTabs variant="boxed" items={tabItems} />
<KanteAccordion defaultValue={['01']} items={faqItems} />
<KanteCollapsible trigger="More details">Content</KanteCollapsible>`}
      codeLabel="DisclosureDemo.tsx"
      propsRows={[
        { prop: 'variant', type: "'boxed' | 'underline'", defaultValue: "'boxed'", description: 'Tabs visual indicator mode.' },
        { prop: 'multiple', type: 'boolean', defaultValue: 'false', description: 'Allow multiple Accordion panels open at once.' },
        { prop: 'indexLabel', type: 'string', description: 'Optional override for 01/02/03 Swiss badge.' },
      ]}
    />
  );
}

export function DialogsDoc() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <DocShell
      title="Dialog, AlertDialog & Drawer"
      stamps={[{ label: '@base-ui/react', tone: 'cobalt' }, { label: 'Focus Trap', tone: 'gold' }]}
      summary="Modal layers built on Base UI with Escape dismissal, backdrop click handling, destructive AlertDialog confirmation, and mobile-first swipeable Drawer."
      preview={
        <div className="flex flex-wrap gap-2.5">
          <KanteButton variant="accent" onClick={() => setDialogOpen(true)}>Open Dialog</KanteButton>
          <KanteButton variant="danger" onClick={() => setAlertOpen(true)}>Open AlertDialog</KanteButton>
          <KanteButton variant="surface" onClick={() => setDrawerOpen(true)}>Open Drawer</KanteButton>

          <KanteDialog
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            title="Edit Fee Collection"
            description="Changes preserve existing student payment receipts."
            footer={
              <>
                <KanteButton variant="surface" size="sm" onClick={() => setDialogOpen(false)}>Cancel</KanteButton>
                <KanteButton variant="gold" size="sm" onClick={() => setDialogOpen(false)}>Save</KanteButton>
              </>
            }
          >
            <p className="text-[13px] text-[var(--kante-ink-muted)]">
              Updating this collection notifies 666 enrolled CIDS students on the next ledger refresh.
            </p>
          </KanteDialog>

          <KanteAlertDialog
            open={alertOpen}
            onOpenChange={setAlertOpen}
            title="Delete draft allocation?"
            description="This action permanently removes the uncommitted Paskuhan line item."
            confirmLabel="Delete item"
            danger
            onConfirm={() => setAlertOpen(false)}
          />

          <KanteDrawer
            open={drawerOpen}
            onOpenChange={setDrawerOpen}
            title="Quick Actions"
            description="Swipe down on touch devices to close."
          >
            <div className="space-y-2 py-2">
              <KanteButton variant="gold" full onClick={() => setDrawerOpen(false)}>Log New Expense</KanteButton>
              <KanteButton variant="surface" full onClick={() => setDrawerOpen(false)}>Scan Receipt QR</KanteButton>
            </div>
          </KanteDrawer>
        </div>
      }
      code={`<KanteDialog open={open} onOpenChange={setOpen} title="Edit Fee">...</KanteDialog>
<KanteAlertDialog danger title="Delete item?" onConfirm={handleDelete} />
<KanteDrawer open={drawer} onOpenChange={setDrawer} title="Quick Actions">...</KanteDrawer>`}
      codeLabel="DialogsDemo.tsx"
      propsRows={[
        { prop: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Max width preset for KanteDialog.' },
        { prop: 'danger', type: 'boolean', defaultValue: 'false', description: 'Renders crimson confirm button in AlertDialog.' },
        { prop: 'footer', type: 'ReactNode', description: 'Action bar slot anchored below Dialog body.' },
      ]}
    />
  );
}

export function MenusTooltipsDoc() {
  const [lastAction, setLastAction] = useState('None yet');

  return (
    <DocShell
      title="Menus, Tooltip, Popover & PreviewCard"
      stamps={[{ label: '@base-ui/react', tone: 'cobalt' }, { label: 'v1.0', tone: 'emerald' }]}
      summary="Floating contextual layers with crisp 1.5px edges, hard offset shadows, keyboard shortcuts, right-click ContextMenu, and hover PreviewCard."
      preview={
        <KanteTooltipProvider>
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <KanteDropdownMenu
                trigger={
                  <span className="inline-flex items-center gap-1.5">
                    Actions <MoreVertical size={14} aria-hidden="true" />
                  </span>
                }
                items={[
                  { type: 'label', id: 'lbl', text: 'Record options' },
                  { id: 'edit', label: 'Edit entry', icon: <Edit size={14} />, shortcut: 'E', onSelect: () => setLastAction('Edited entry') },
                  { id: 'dup', label: 'Duplicate', icon: <Copy size={14} />, onSelect: () => setLastAction('Duplicated entry') },
                  { type: 'separator', id: 'sep' },
                  { id: 'del', label: 'Delete', icon: <Trash2 size={14} />, danger: true, onSelect: () => setLastAction('Deleted entry') },
                ]}
              />

              <KanteTooltip content="Syncs with Cloudflare D1 edge replica">
                <KanteButton variant="surface" size="sm" leftIcon={<Info size={14} />}>Hover Tooltip</KanteButton>
              </KanteTooltip>

              <KantePopover trigger="Open Popover">
                <div className="space-y-1.5 text-[12.5px]">
                  <p className="font-bold">Clearance Rule</p>
                  <p className="text-[var(--kante-ink-muted)]">Required collections block signing after Dec 18.</p>
                </div>
              </KantePopover>

              <KantePreviewCard trigger="Hover @kante">
                <div className="space-y-1">
                  <p className="font-display text-[14px] font-bold">Kante Design System</p>
                  <p className="text-[12px] text-[var(--kante-ink-muted)]">Swiss Neo-Brutalist Expressive UI for React 19.</p>
                </div>
              </KantePreviewCard>
            </div>

            <KanteContextMenu
              items={[
                { id: 'ctx-copy', label: 'Copy reference ID', onSelect: () => setLastAction('Copied via ContextMenu') },
                { id: 'ctx-del', label: 'Void transaction', danger: true, onSelect: () => setLastAction('Voided via ContextMenu') },
              ]}
            >
              <div className="rounded-[8px] border border-dashed border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] p-4 text-center font-mono text-[12px] text-[var(--kante-ink-muted)]">
                Right-click anywhere in this box for ContextMenu · Last action: <strong className="text-[var(--kante-ink)]">{lastAction}</strong>
              </div>
            </KanteContextMenu>
          </div>
        </KanteTooltipProvider>
      }
      code={`<KanteDropdownMenu trigger="Actions" items={menuItems} />
<KanteTooltip content="Edge synced"><KanteButton>Info</KanteButton></KanteTooltip>
<KantePopover trigger="Details">Popover content</KantePopover>`}
      codeLabel="MenusTooltipsDemo.tsx"
      propsRows={[
        { prop: 'items', type: 'KanteMenuItemDef[]', description: 'Supports icons, shortcuts, separators, labels, and danger styling.' },
        { prop: 'side', type: "'top' | 'bottom' | 'left' | 'right'", defaultValue: "'top'", description: 'Tooltip placement relative to trigger.' },
        { prop: 'align', type: "'start' | 'center' | 'end'", defaultValue: "'start'", description: 'Horizontal alignment for DropdownMenu & Popover.' },
      ]}
    />
  );
}

export function WayfindingDoc() {
  const [page, setPage] = useState(2);

  return (
    <DocShell
      title="Breadcrumb, Pagination, DescriptionList & Tree"
      stamps={[{ label: 'Wayfinding', tone: 'gold' }, { label: 'v1.0', tone: 'emerald' }]}
      summary="Structural orientation components for deep dashboards, audit detail panels, hierarchical file explorers, and paginated ledger views."
      preview={
        <div className="space-y-6">
          <KanteBreadcrumb
            items={[
              { label: 'Console', onClick: () => {} },
              { label: 'Events', onClick: () => {} },
              { label: 'Paskuhan 2026' },
            ]}
          />
          <KanteDescriptionList
            items={[
              { label: 'Event Code', value: 'EVT-2026-PKH', mono: true },
              { label: 'Declared Budget', value: '₱35,000.00', mono: true },
              { label: 'Owner', value: 'Governor · Admin' },
              { label: 'Status', value: <KanteStamp tone="emerald">Active</KanteStamp> },
            ]}
          />
          <KanteTreeView
            defaultExpanded={['pkg']}
            nodes={[
              {
                id: 'pkg',
                label: 'packages/kante',
                meta: 'v1.0',
                children: [
                  { id: 'comp', label: 'components/', meta: '20 files' },
                  { id: 'icons', label: 'icons/AnimatedIcons.tsx', meta: '16 SVG' },
                  { id: 'charts', label: 'charts/', meta: '11 wrappers' },
                ],
              },
            ]}
          />
          <KantePagination page={page} totalPages={9} onPageChange={setPage} />
        </div>
      }
      code={`<KanteBreadcrumb items={crumbs} />
<KanteDescriptionList items={specs} columns={2} />
<KanteTreeView nodes={tree} defaultExpanded={['pkg']} />
<KantePagination page={page} totalPages={9} onPageChange={setPage} />`}
      codeLabel="WayfindingDemo.tsx"
      propsRows={[
        { prop: 'columns', type: '1 | 2', defaultValue: '2', description: 'Responsive column count for DescriptionList.' },
        { prop: 'defaultExpanded', type: 'string[]', description: 'Node IDs opened on initial TreeView mount.' },
        { prop: 'totalPages', type: 'number', description: 'Total page count with automatic ellipsis windowing.' },
      ]}
    />
  );
}

export function CommandPaletteDoc() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState('None');

  return (
    <DocShell
      title="CommandPalette"
      stamps={[{ label: 'Cmd / Ctrl + K', tone: 'gold' }, { label: '@base-ui/react/dialog', tone: 'cobalt' }]}
      summary="Fast grouped command launcher with live fuzzy filtering, arrow-key navigation, keyboard shortcut hints, and instant Escape dismissal."
      preview={
        <div className="flex flex-wrap items-center gap-3">
          <KanteButton variant="accent" onClick={() => setOpen(true)}>
            Launch CommandPalette (⌘K)
          </KanteButton>
          <span className="font-mono text-[12px] text-[var(--kante-ink-muted)]">
            Last selected: <strong className="text-[var(--kante-ink)]">{picked}</strong>
          </span>
          <KanteCommandPalette
            open={open}
            onOpenChange={setOpen}
            items={[
              { id: '1', group: 'Actions', label: 'Create new event', shortcut: 'N', onSelect: () => setPicked('Create new event') },
              { id: '2', group: 'Actions', label: 'Export ledger CSV', shortcut: 'E', onSelect: () => setPicked('Export ledger CSV') },
              { id: '3', group: 'Navigate', label: 'Open Finance Overview', onSelect: () => setPicked('Finance Overview') },
              { id: '4', group: 'Navigate', label: 'Jump to Tokens', onSelect: () => setPicked('Tokens') },
            ]}
          />
        </div>
      }
      code={`<KanteCommandPalette
  open={open}
  onOpenChange={setOpen}
  items={[{ id: '1', group: 'Actions', label: 'New event', shortcut: 'N', onSelect }]}
/>`}
      codeLabel="CommandPaletteDemo.tsx"
      propsRows={[
        { prop: 'open / onOpenChange', type: 'boolean / fn', description: 'Controlled modal state.' },
        { prop: 'items', type: 'KanteCommandItem[]', description: 'Flat array automatically grouped by `group` string.' },
      ]}
    />
  );
}
