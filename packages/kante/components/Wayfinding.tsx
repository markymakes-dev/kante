import type { ReactNode } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { ChevronLeft, ChevronRight, FileText, Folder, FolderOpen, Search, X } from 'lucide-react';
import { cn } from '../utils';
import { KanteKbd } from './Primitives';

export interface KanteBreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export function KanteBreadcrumb({
  items,
  className,
}: {
  items: KanteBreadcrumbItem[];
  className?: string;
}) {
  return (
    <nav data-slot="kante-breadcrumb" aria-label="Breadcrumb" className={className}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 font-mono text-[12px]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <span aria-hidden="true" className="text-[var(--kante-ink-muted)]">
                  /
                </span>
              ) : null}
              {isLast ? (
                <span aria-current="page" className="font-bold text-[var(--kante-ink)]">
                  {item.label}
                </span>
              ) : item.onClick ? (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="font-semibold text-[var(--kante-ink-muted)] hover:text-[var(--kante-cobalt-text)] hover:underline cursor-pointer"
                >
                  {item.label}
                </button>
              ) : (
                <a
                  href={item.href ?? '#'}
                  className="font-semibold text-[var(--kante-ink-muted)] hover:text-[var(--kante-cobalt-text)] hover:underline"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export interface KantePaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function KantePagination({
  page,
  totalPages,
  onPageChange,
  className,
}: KantePaginationProps) {
  const pages = useMemo(() => {
    const out: Array<number | 'ellipsis'> = [];
    for (let i = 1; i <= totalPages; i += 1) {
      if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) {
        out.push(i);
      } else if (out[out.length - 1] !== 'ellipsis') {
        out.push('ellipsis');
      }
    }
    return out;
  }, [page, totalPages]);

  return (
    <nav
      data-slot="kante-pagination"
      aria-label="Pagination"
      className={cn('flex flex-wrap items-center justify-between gap-2', className)}
    >
      <span className="font-mono text-[11.5px] font-semibold tabular-nums text-[var(--kante-ink-muted)]">
        Page {page} of {totalPages}
      </span>
      <div className="inline-flex items-center gap-1">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] disabled:opacity-40 cursor-pointer sm:h-9 sm:w-9"
        >
          <ChevronLeft size={15} aria-hidden="true" />
        </button>

        <div className="hidden items-center gap-1 sm:inline-flex">
          {pages.map((p, idx) =>
            p === 'ellipsis' ? (
              <span key={`e-${idx}`} className="px-1.5 font-mono text-[12px] text-[var(--kante-ink-muted)]">
                …
              </span>
            ) : (
              <button
                key={p}
                type="button"
                aria-current={p === page ? 'page' : undefined}
                onClick={() => onPageChange(p)}
                className={cn(
                  'inline-flex h-9 min-w-[36px] items-center justify-center rounded-[6px] border-[length:var(--kante-edge-width)] px-2 font-mono text-[12px] font-bold tabular-nums cursor-pointer',
                  p === page
                    ? 'border-[var(--kante-border-emphasis)] bg-[var(--kante-accent)] text-[var(--kante-accent-fg)] shadow-[var(--kante-cta-shadow)]'
                    : 'border-[var(--kante-divider)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:border-[var(--kante-border)]',
                )}
              >
                {p}
              </button>
            ),
          )}
        </div>

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] disabled:opacity-40 cursor-pointer sm:h-9 sm:w-9"
        >
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}

export interface KanteDescriptionItem {
  label: string;
  value: ReactNode;
  mono?: boolean;
}

export function KanteDescriptionList({
  items,
  columns = 2,
  className,
}: {
  items: KanteDescriptionItem[];
  columns?: 1 | 2;
  className?: string;
}) {
  return (
    <dl
      data-slot="kante-description-list"
      className={cn(
        'm-0 grid overflow-hidden rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)]',
        columns === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1',
        className,
      )}
    >
      {items.map((item, idx) => (
        <div
          key={`${item.label}-${idx}`}
          className={cn(
            'border-b border-[var(--kante-divider)] px-4 py-3 last:border-b-0',
            columns === 2 && idx % 2 === 0 && 'sm:border-r sm:border-[var(--kante-divider)]',
          )}
        >
          <dt className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
            {item.label}
          </dt>
          <dd
            className={cn(
              'mt-1 text-[13.5px] font-semibold text-[var(--kante-ink)]',
              item.mono && 'font-mono tabular-nums',
            )}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export interface KanteTreeNode {
  id: string;
  label: string;
  meta?: string;
  children?: KanteTreeNode[];
}

export function KanteTreeView({
  nodes,
  defaultExpanded = [],
  onSelect,
  className,
}: {
  nodes: KanteTreeNode[];
  defaultExpanded?: string[];
  onSelect?: (node: KanteTreeNode) => void;
  className?: string;
}) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(defaultExpanded));
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderBranch = (list: KanteTreeNode[], depth: number) =>
    list.map((node) => {
      const hasChildren = Boolean(node.children?.length);
      const isOpen = expanded.has(node.id);
      const isSelected = selectedId === node.id;

      return (
        <li key={node.id} role="treeitem" aria-expanded={hasChildren ? isOpen : undefined}>
          <button
            type="button"
            onClick={() => {
              setSelectedId(node.id);
              if (hasChildren) toggle(node.id);
              onSelect?.(node);
            }}
            style={{ paddingLeft: `${depth * 18 + 10}px` }}
            className={cn(
              'flex min-h-[36px] w-full items-center justify-between gap-2 rounded-[6px] pr-3 py-1.5 text-left text-[13px] font-semibold transition-colors cursor-pointer',
              isSelected
                ? 'bg-[color-mix(in_srgb,var(--kante-accent)_22%,var(--kante-surface))] text-[var(--kante-ink)]'
                : 'text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]',
            )}
          >
            <span className="inline-flex min-w-0 items-center gap-2">
              {hasChildren ? (
                isOpen ? (
                  <FolderOpen size={15} className="shrink-0 text-[var(--kante-accent)]" aria-hidden="true" />
                ) : (
                  <Folder size={15} className="shrink-0 text-[var(--kante-ink-muted)]" aria-hidden="true" />
                )
              ) : (
                <FileText size={14} className="shrink-0 text-[var(--kante-ink-muted)]" aria-hidden="true" />
              )}
              <span className="truncate">{node.label}</span>
            </span>
            {node.meta ? (
              <span className="shrink-0 font-mono text-[10.5px] text-[var(--kante-ink-muted)]">
                {node.meta}
              </span>
            ) : null}
          </button>
          {hasChildren && isOpen ? (
            <ul role="group" className="m-0 list-none space-y-0.5 p-0">
              {renderBranch(node.children!, depth + 1)}
            </ul>
          ) : null}
        </li>
      );
    });

  return (
    <ul
      data-slot="kante-tree-view"
      role="tree"
      className={cn(
        'm-0 list-none space-y-0.5 rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] p-2',
        className,
      )}
    >
      {renderBranch(nodes, 0)}
    </ul>
  );
}

export interface KanteCommandItem {
  id: string;
  label: string;
  description?: string;
  group: string;
  shortcut?: string;
  onSelect: () => void;
}

export function KanteCommandPalette({
  open,
  onOpenChange,
  items,
  placeholder = 'Search commands or pages…',
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: KanteCommandItem[];
  placeholder?: string;
}) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        (i.description?.toLowerCase().includes(q) ?? false),
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, KanteCommandItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[100] bg-[#121826]/45 backdrop-blur-[1.5px]" />
        <Dialog.Popup
          data-slot="kante-command-palette"
          className="kante-modal-popup fixed left-1/2 top-[12%] z-[101] w-[min(94vw,540px)] -translate-x-1/2 overflow-hidden"
        >
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <div className="flex items-center gap-2.5 border-b-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] px-4 py-3">
            <Search size={16} className="shrink-0 text-[var(--kante-ink-muted)]" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIdx(0);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActiveIdx((i) => Math.max(0, i - 1));
                } else if (e.key === 'Enter' && filtered[activeIdx]) {
                  e.preventDefault();
                  filtered[activeIdx].onSelect();
                  onOpenChange(false);
                }
              }}
              placeholder={placeholder}
              className="w-full bg-transparent text-[14px] font-medium text-[var(--kante-ink)] outline-none placeholder:text-[var(--kante-ink-muted)]"
            />
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Close command palette"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--kante-divider)] text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)] cursor-pointer"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="max-h-[340px] overflow-y-auto kante-scrollbar p-2">
            {grouped.length === 0 ? (
              <p className="py-8 text-center text-[13px] text-[var(--kante-ink-muted)]">
                No commands match &ldquo;{query}&rdquo;.
              </p>
            ) : (
              grouped.map(([group, list]) => (
                <div key={group} className="mb-2 last:mb-0">
                  <p className="px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
                    {group}
                  </p>
                  <div className="space-y-0.5">
                    {list.map((item) => {
                      const flatIdx = filtered.indexOf(item);
                      const active = flatIdx === activeIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIdx(flatIdx)}
                          onClick={() => {
                            item.onSelect();
                            onOpenChange(false);
                          }}
                          className={cn(
                            'flex w-full items-center justify-between gap-2 rounded-[6px] px-3 py-2 text-left cursor-pointer',
                            active
                              ? 'bg-[color-mix(in_srgb,var(--kante-accent)_24%,var(--kante-surface))] text-[var(--kante-ink)]'
                              : 'text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]',
                          )}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-bold">{item.label}</p>
                            {item.description ? (
                              <p className="truncate text-[11.5px] text-[var(--kante-ink-muted)]">
                                {item.description}
                              </p>
                            ) : null}
                          </div>
                          {item.shortcut ? <KanteKbd>{item.shortcut}</KanteKbd> : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
