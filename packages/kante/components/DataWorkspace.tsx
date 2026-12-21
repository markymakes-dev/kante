import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import {
  flexRender,
  type ColumnFiltersState,
  type PaginationState,
  type RowData,
  type RowSelectionState,
  type SortingState,
} from '@tanstack/react-table';
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useLegacyTable,
  type LegacyColumnDef,
} from '@tanstack/react-table/legacy';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Search,
  X,
} from 'lucide-react';
import { cn } from '../utils';
import { KanteStamp, type KanteTone } from './Stamp';

export type { LegacyColumnDef as KanteDataColumn };

export interface KanteDataGridProps<TData extends RowData> {
  data: TData[];
  columns: LegacyColumnDef<TData, any>[];
  searchPlaceholder?: string;
  pageSize?: number;
  enableSelection?: boolean;
  enableCsvExport?: boolean;
  csvFilename?: string;
  emptyMessage?: string;
  onSelectionChange?: (rows: TData[]) => void;
  className?: string;
}

export function KanteDataGrid<TData extends Record<string, any>>({
  data,
  columns,
  searchPlaceholder = 'Search rows…',
  pageSize = 6,
  enableSelection = true,
  enableCsvExport = true,
  csvFilename = 'kante-export.csv',
  emptyMessage = 'No matching records found.',
  onSelectionChange,
  className,
}: KanteDataGridProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize,
  });

  const mergedColumns = useMemo<LegacyColumnDef<TData, any>[]>(() => {
    if (!enableSelection) return columns;
    const selectCol: LegacyColumnDef<TData, any> = {
      id: '__kante_select',
      header: ({ table }) => (
        <input
          type="checkbox"
          aria-label="Select all visible rows"
          checked={table.getIsAllPageRowsSelected()}
          onChange={table.getToggleAllPageRowsSelectedHandler()}
          className="h-4 w-4 accent-[var(--kante-accent)] cursor-pointer"
        />
      ),
      cell: ({ row }) => (
        <input
          type="checkbox"
          aria-label={`Select row ${row.id}`}
          checked={row.getIsSelected()}
          onChange={row.getToggleSelectedHandler()}
          className="h-4 w-4 accent-[var(--kante-accent)] cursor-pointer"
        />
      ),
      enableSorting: false,
    };
    return [selectCol, ...columns];
  }, [columns, enableSelection]);

  const table = useLegacyTable({
    data,
    columns: mergedColumns,
    state: { sorting, globalFilter, columnFilters, rowSelection, pagination },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: (updater) => {
      setRowSelection((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        if (onSelectionChange) {
          const picked = data.filter((_, idx) => Boolean(next[String(idx)]));
          onSelectionChange(picked);
        }
        return next;
      });
    },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const visibleRows = table.getRowModel().rows;
  const selectedCount = Object.values(rowSelection).filter(Boolean).length;
  const totalFiltered = table.getFilteredRowModel().rows.length;

  const exportCsv = () => {
    const keys = Object.keys(data[0] ?? {});
    if (keys.length === 0) return;
    const rowsToExport = table.getFilteredRowModel().rows.map((r) => r.original);
    const csvLines = [
      keys.join(','),
      ...rowsToExport.map((row) =>
        keys
          .map((k) => {
            const val = String(row[k] ?? '');
            return val.includes(',') || val.includes('"') || val.includes('\n')
              ? `"${val.replace(/"/g, '""')}"`
              : val;
          })
          .join(','),
      ),
    ];
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = csvFilename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div data-slot="kante-data-grid" className={cn('space-y-3', className)}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="relative min-w-0 flex-1 sm:max-w-xs">
          <Search
            size={15}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--kante-ink-muted)]"
          />
          <input
            type="text"
            value={globalFilter}
            onChange={(e) => {
              setGlobalFilter(e.target.value);
              setPagination((p) => ({ ...p, pageIndex: 0 }));
            }}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="kante-input h-[40px] pl-9 text-[13px]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {selectedCount > 0 ? (
            <KanteStamp tone="gold" showPip={false}>
              {selectedCount} selected
            </KanteStamp>
          ) : null}
          {enableCsvExport ? (
            <button
              type="button"
              onClick={exportCsv}
              className="kante-btn kante-btn-surface min-h-[40px] px-3 py-1.5 text-[12px]"
            >
              <Download size={14} aria-hidden="true" />
              <span>Export CSV</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden max-w-full overflow-x-auto rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] shadow-[var(--kante-surface-shadow-sm)] sm:block">
        <table className="w-full border-collapse text-left text-[12.5px]">
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr
                key={hg.id}
                className="border-b-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]"
              >
                {hg.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  const dir = header.column.getIsSorted();
                  return (
                    <th key={header.id} className="whitespace-nowrap px-3.5 py-2.5">
                      {header.isPlaceholder ? null : canSort ? (
                        <button
                          type="button"
                          onClick={header.column.getToggleSortingHandler()}
                          className="inline-flex items-center gap-1 uppercase text-inherit hover:text-[var(--kante-ink)] cursor-pointer"
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {dir === 'asc' ? (
                            <ArrowUp size={12} aria-hidden="true" />
                          ) : dir === 'desc' ? (
                            <ArrowDown size={12} aria-hidden="true" />
                          ) : (
                            <ArrowUpDown size={12} aria-hidden="true" className="opacity-45" />
                          )}
                        </button>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-[var(--kante-divider)]">
            {visibleRows.length === 0 ? (
              <tr>
                <td
                  colSpan={mergedColumns.length}
                  className="px-4 py-8 text-center text-[13px] text-[var(--kante-ink-muted)]"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              visibleRows.map((row) => (
                <tr
                  key={row.id}
                  data-selected={row.getIsSelected() ? 'true' : undefined}
                  className={cn(
                    'transition-colors hover:bg-[var(--kante-surface-subtle)]',
                    row.getIsSelected() &&
                      'bg-[color-mix(in_srgb,var(--kante-accent)_14%,var(--kante-surface))]',
                  )}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="whitespace-nowrap px-3.5 py-[var(--kante-cell-py)] text-[var(--kante-ink)]">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Fallback */}
      <div className="space-y-2 sm:hidden">
        {visibleRows.length === 0 ? (
          <div className="rounded-[10px] border border-[var(--kante-border)] bg-[var(--kante-surface)] p-5 text-center text-[13px] text-[var(--kante-ink-muted)]">
            {emptyMessage}
          </div>
        ) : (
          visibleRows.map((row) => (
            <div
              key={row.id}
              className="rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] p-3.5 shadow-[var(--kante-surface-shadow-sm)] space-y-2"
            >
              {row
                .getVisibleCells()
                .filter((c) => c.column.id !== '__kante_select')
                .map((cell) => (
                  <div key={cell.id} className="flex items-center justify-between gap-3 text-[12.5px]">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
                      {typeof cell.column.columnDef.header === 'string'
                        ? cell.column.columnDef.header
                        : cell.column.id}
                    </span>
                    <span className="truncate font-semibold text-[var(--kante-ink)]">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </span>
                  </div>
                ))}
            </div>
          ))
        )}
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11.5px] text-[var(--kante-ink-muted)]">
        <span className="tabular-nums">
          {totalFiltered === 0
            ? '0 rows'
            : `Page ${table.state.pagination.pageIndex + 1} of ${Math.max(1, table.getPageCount())} · ${totalFiltered} rows`}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
            aria-label="Previous page"
            className="kante-btn kante-btn-surface h-[38px] w-[38px] p-0"
          >
            <ChevronLeft size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
            aria-label="Next page"
            className="kante-btn kante-btn-surface h-[38px] w-[38px] p-0"
          >
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export interface KanteFilterChipProps {
  label: string;
  active?: boolean;
  count?: number;
  onClick?: () => void;
  onRemove?: () => void;
}

export function KanteFilterChip({ label, active, count, onClick, onRemove }: KanteFilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      data-slot="kante-filter-chip"
      className={cn(
        'inline-flex min-h-[36px] items-center gap-1.5 rounded-[6px] border-[length:var(--kante-edge-width)] px-2.5 py-1 font-mono text-[11.5px] font-bold transition-colors cursor-pointer',
        active
          ? 'border-[var(--kante-border-emphasis)] bg-[var(--kante-accent)] text-[var(--kante-accent-fg)] shadow-[var(--kante-cta-shadow)]'
          : 'border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink-muted)] hover:border-[var(--kante-border-emphasis)] hover:text-[var(--kante-ink)]',
      )}
    >
      <span>{label}</span>
      {count !== undefined ? (
        <span className="rounded-[3px] bg-black/10 px-1 py-0.5 text-[10px] leading-none tabular-nums">
          {count}
        </span>
      ) : null}
      {onRemove ? (
        <span
          role="button"
          tabIndex={0}
          aria-label={`Remove ${label}`}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.stopPropagation();
              onRemove();
            }
          }}
          className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] hover:bg-black/15"
        >
          <X size={11} aria-hidden="true" />
        </span>
      ) : null}
    </button>
  );
}

export function KanteFilterBar({
  children,
  onReset,
  className,
}: {
  children: ReactNode;
  onReset?: () => void;
  className?: string;
}) {
  return (
    <div
      data-slot="kante-filter-bar"
      className={cn('flex flex-wrap items-center gap-2', className)}
    >
      {children}
      {onReset ? (
        <button
          type="button"
          onClick={onReset}
          className="ml-auto inline-flex min-h-[36px] items-center gap-1 rounded-[6px] px-2 font-mono text-[11px] font-bold text-[var(--kante-ink-muted)] hover:bg-[var(--kante-surface-subtle)] hover:text-[var(--kante-ink)] cursor-pointer"
        >
          <X size={12} aria-hidden="true" />
          Reset filters
        </button>
      ) : null}
    </div>
  );
}

export interface KanteTimelineEvent {
  id: string;
  actor: string;
  action: string;
  timestamp: string;
  tone?: KanteTone;
  detail?: ReactNode;
}

export function KanteTimeline({
  events,
  className,
}: {
  events: KanteTimelineEvent[];
  className?: string;
}) {
  const pipColor: Record<string, string> = {
    gold: '#F5C518',
    cobalt: '#2563EB',
    emerald: '#047857',
    orange: '#EA580C',
    crimson: '#9F1239',
    ink: 'var(--kante-ink)',
    muted: 'var(--kante-ink-muted)',
  };

  return (
    <ol data-slot="kante-timeline" className={cn('m-0 list-none space-y-0 p-0', className)}>
      {events.map((ev, idx) => {
        const isLast = idx === events.length - 1;
        return (
          <li key={ev.id} className="relative flex gap-3.5 pb-5 last:pb-0">
            {!isLast ? (
              <span
                aria-hidden="true"
                className="absolute left-[7px] top-4 bottom-0 w-[1.5px] bg-[var(--kante-divider)]"
              />
            ) : null}
            <span
              aria-hidden="true"
              style={{ backgroundColor: pipColor[ev.tone ?? 'cobalt'] }}
              className="mt-1 h-4 w-4 shrink-0 rounded-[4px] border-[1.5px] border-[#121826]"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[13.5px] text-[var(--kante-ink)]">
                  <strong>{ev.actor}</strong>{' '}
                  <span className="text-[var(--kante-ink-muted)]">{ev.action}</span>
                </p>
                <span className="font-mono text-[10.5px] text-[var(--kante-ink-muted)] tabular-nums">
                  {ev.timestamp}
                </span>
              </div>
              {ev.detail ? <div className="text-[12.5px]">{ev.detail}</div> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function KanteDiffPill({ before, after }: { before: string; after: string }) {
  return (
    <span
      data-slot="kante-diff-pill"
      className="inline-flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-bold tabular-nums"
    >
      <span className="rounded-[4px] border border-[color-mix(in_srgb,#9F1239_32%,transparent)] bg-[color-mix(in_srgb,#9F1239_14%,var(--kante-surface))] px-1.5 py-0.5 text-[var(--kante-crimson-text)] line-through">
        {before}
      </span>
      <span aria-hidden="true" className="text-[var(--kante-ink-muted)]">→</span>
      <span className="rounded-[4px] border border-[color-mix(in_srgb,#047857_32%,transparent)] bg-[color-mix(in_srgb,#047857_14%,var(--kante-surface))] px-1.5 py-0.5 text-[var(--kante-emerald-text)]">
        {after}
      </span>
    </span>
  );
}

export interface KanteCalendarProps {
  selected?: Date;
  onSelect?: (date: Date) => void;
  rangeStart?: Date | null;
  rangeEnd?: Date | null;
  className?: string;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function KanteCalendar({
  selected,
  onSelect,
  rangeStart,
  rangeEnd,
  className,
}: KanteCalendarProps) {
  const base = selected ?? rangeStart ?? new Date();
  const [viewYear, setViewYear] = useState(base.getFullYear());
  const [viewMonth, setViewMonth] = useState(base.getMonth());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) =>
    i < firstDay ? null : new Date(viewYear, viewMonth, i - firstDay + 1),
  );

  const sameDay = (a?: Date | null, b?: Date | null) =>
    Boolean(
      a &&
        b &&
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate(),
    );

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };
  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div
      data-slot="kante-calendar"
      className={cn(
        'w-full max-w-[304px] rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] p-3 shadow-[var(--kante-surface-shadow-sm)]',
        className,
      )}
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Previous month"
          className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--kante-divider)] hover:bg-[var(--kante-surface-subtle)] cursor-pointer"
        >
          <ChevronLeft size={14} aria-hidden="true" />
        </button>
        <span className="font-display text-[13.5px] font-bold text-[var(--kante-ink)]">
          {monthLabel}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          aria-label="Next month"
          className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--kante-divider)] hover:bg-[var(--kante-surface-subtle)] cursor-pointer"
        >
          <ChevronRight size={14} aria-hidden="true" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] font-bold uppercase text-[var(--kante-ink-muted)]">
        {WEEKDAYS.map((w) => (
          <div key={w} className="py-1">
            {w}
          </div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((day, idx) => {
          if (!day) return <div key={`empty-${idx}`} />;
          const isSelected = sameDay(day, selected) || sameDay(day, rangeStart) || sameDay(day, rangeEnd);
          const inRange =
            rangeStart &&
            rangeEnd &&
            day.getTime() > rangeStart.getTime() &&
            day.getTime() < rangeEnd.getTime();
          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => onSelect?.(day)}
              className={cn(
                'flex h-9 w-full items-center justify-center rounded-[6px] font-mono text-[12px] font-bold tabular-nums transition-colors cursor-pointer',
                isSelected
                  ? 'border-[1.5px] border-[#121826] bg-[var(--kante-accent)] text-[var(--kante-accent-fg)]'
                  : inRange
                    ? 'bg-[color-mix(in_srgb,var(--kante-accent)_22%,var(--kante-surface))] text-[var(--kante-ink)]'
                    : 'text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]',
              )}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function KanteDateRangePicker({
  start,
  end,
  onChange,
  className,
}: {
  start: Date | null;
  end: Date | null;
  onChange: (range: { start: Date | null; end: Date | null }) => void;
  className?: string;
}) {
  const handlePick = (d: Date) => {
    if (!start || (start && end)) {
      onChange({ start: d, end: null });
    } else if (d.getTime() < start.getTime()) {
      onChange({ start: d, end: start });
    } else {
      onChange({ start, end: d });
    }
  };

  return (
    <div data-slot="kante-date-range-picker" className={cn('space-y-2.5', className)}>
      <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px] font-bold text-[var(--kante-ink)]">
        <span className="rounded-[6px] border border-[var(--kante-border)] bg-[var(--kante-surface)] px-2.5 py-1">
          {start ? start.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Start date'}
        </span>
        <span className="text-[var(--kante-ink-muted)]">→</span>
        <span className="rounded-[6px] border border-[var(--kante-border)] bg-[var(--kante-surface)] px-2.5 py-1">
          {end ? end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'End date'}
        </span>
      </div>
      <KanteCalendar rangeStart={start} rangeEnd={end} onSelect={handlePick} />
    </div>
  );
}

export function KanteCodeBlock({
  code,
  label,
  language = 'tsx',
  className,
}: {
  code: string;
  label?: string;
  language?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div
      data-slot="kante-code-block"
      className={cn(
        'min-w-0 max-w-full overflow-hidden rounded-[10px] border-[1.5px] border-[var(--kante-border)] bg-[#0E1117] text-[#F4F1E8]',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/15 bg-[#161B26] px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <KanteStamp variant="gold" showPip={false}>
            {language.toUpperCase()}
          </KanteStamp>
          {label ? (
            <span className="truncate font-mono text-[11.5px] text-[#94A3B8]">{label}</span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-[6px] border border-white/20 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-bold text-[#F4F1E8] transition-colors hover:bg-[#F5C518] hover:text-[#121826] cursor-pointer"
        >
          {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="kante-scrollbar m-0 max-w-full overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-[#E2E8F0]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
