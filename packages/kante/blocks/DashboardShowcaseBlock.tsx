import { useMemo, useState } from 'react';
import {
  CalendarDays,
  CreditCard,
  Eye,
  FileCheck2,
  LayoutGrid,
  Lock,
  LogOut,
  Plus,
  ShieldAlert,
  Sun,
  Tag,
  Users,
  Award,
} from 'lucide-react';
import { cn } from '../utils';
import { KanteAvatar, KanteButton, KanteCopyButton } from '../components/Primitives';
import { KanteStamp } from '../components/Stamp';
import { KanteMeter } from '../components/Meter';
import { KanteSheet } from '../components/Sheet';
import {
  KanteDataGrid,
  KanteDiffPill,
  KanteFilterBar,
  KanteFilterChip,
  type KanteDataColumn,
} from '../components/DataWorkspace';
import { KanteBarList, KanteStatCard } from '../charts/MicroCharts';
import { KanteBarChart, KanteChartContainer } from '../charts/Charts';

export type ShowcaseStatus = 'Cleared' | 'Pending' | 'Fee Exempt';

interface StudentLedgerRow {
  id: string;
  name: string;
  role: string;
  section: string;
  code: string;
  paid: number;
  balance: number;
  demerits: number;
  status: ShowcaseStatus;
  committee: string;
}

const STUDENT_ROWS: StudentLedgerRow[] = [
  {
    id: 'st-1',
    name: 'Ababa, Felix C. Jr.',
    role: 'Regular Student',
    section: 'BSIT 3A',
    code: '6AE-TG4',
    paid: 500,
    balance: 1064,
    demerits: 0,
    status: 'Pending',
    committee: 'Member',
  },
  {
    id: 'st-2',
    name: 'Ababon, Jay J.',
    role: 'Regular Student',
    section: 'BSIT 4C',
    code: 'XBR-PSG',
    paid: 1214,
    balance: 0,
    demerits: 0,
    status: 'Cleared',
    committee: 'Member',
  },
  {
    id: 'st-3',
    name: 'Aballe, Alex Beron',
    role: 'Regular Student',
    section: 'BSIT 1A',
    code: 'VAS-CLD',
    paid: 1200,
    balance: 364,
    demerits: 0,
    status: 'Pending',
    committee: 'Member',
  },
  {
    id: 'st-4',
    name: 'Añabeza, Mark Lloyd J.',
    role: 'Governor',
    section: 'BSIT 2B',
    code: 'MLJ-GOV',
    paid: 0,
    balance: 0,
    demerits: 0,
    status: 'Fee Exempt',
    committee: 'Executive Committee',
  },
  {
    id: 'st-5',
    name: 'Amolo, Micko James A.',
    role: 'Committee Member',
    section: 'BSIT 3A',
    code: 'MJA-TEC',
    paid: 350,
    balance: 0,
    demerits: 0,
    status: 'Cleared',
    committee: 'Technical Affairs',
  },
  {
    id: 'st-6',
    name: 'Anos, Kyra Sydney L.',
    role: 'ExeCom Officer',
    section: 'BSIT 3A',
    code: 'KSL-SEC',
    paid: 0,
    balance: 0,
    demerits: 0,
    status: 'Fee Exempt',
    committee: 'Secretariat',
  },
  {
    id: 'st-7',
    name: 'Alfeche, Jay A.',
    role: 'Committee Member',
    section: 'BSIS 2A',
    code: 'JAY-LOG',
    paid: 1214,
    balance: 0,
    demerits: 0,
    status: 'Cleared',
    committee: 'Logistics',
  },
  {
    id: 'st-8',
    name: 'Adlit, Howell Grey',
    role: 'Committee Member',
    section: 'BSIT 3B',
    code: 'HGA-SOC',
    paid: 850,
    balance: 364,
    demerits: 2,
    status: 'Pending',
    committee: 'Socio-Cultural',
  },
];

const MONTHLY_COLLECTIONS = [
  { month: 'Aug', collected: 92400, target: 140000 },
  { month: 'Sep', collected: 128500, target: 155000 },
  { month: 'Oct', collected: 114200, target: 165000 },
  { month: 'Nov', collected: 136800, target: 185000 },
  { month: 'Dec', collected: 72764, target: 145000 },
];

const NAV_GROUPS = [
  {
    title: 'Daily operations',
    items: [
      { id: 'overview', label: 'Overview', icon: LayoutGrid },
      { id: 'students', label: 'Students', icon: Users },
      { id: 'sanctions', label: 'Sanctions', icon: ShieldAlert },
      { id: 'slips', label: 'Access slips', icon: FileCheck2 },
    ],
  },
  {
    title: 'Treasury & programs',
    items: [
      { id: 'collections', label: 'Collections', icon: Tag },
      { id: 'events', label: 'Events & budgets', icon: CalendarDays },
      { id: 'committees', label: 'Committees', icon: Award },
    ],
  },
] as const;

function statusTone(status: ShowcaseStatus): 'emerald' | 'orange' | 'cobalt' {
  if (status === 'Cleared') return 'emerald';
  if (status === 'Pending') return 'orange';
  return 'cobalt';
}

function formatPeso(val: number): string {
  return `₱${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export interface KanteDashboardShowcaseBlockProps {
  className?: string;
}

export function KanteDashboardShowcaseBlock({ className }: KanteDashboardShowcaseBlockProps) {
  const [activeNav, setActiveNav] = useState<string>('students');
  const [statusFilter, setStatusFilter] = useState<'All' | ShowcaseStatus>('All');
  const [inspectStudent, setInspectStudent] = useState<StudentLedgerRow | null>(null);
  const [paymentSheetOpen, setPaymentSheetOpen] = useState(false);

  const filteredRows = useMemo(() => {
    if (statusFilter === 'All') return STUDENT_ROWS;
    return STUDENT_ROWS.filter((r) => r.status === statusFilter);
  }, [statusFilter]);

  const counts = useMemo(
    () => ({
      All: STUDENT_ROWS.length,
      Cleared: STUDENT_ROWS.filter((r) => r.status === 'Cleared').length,
      Pending: STUDENT_ROWS.filter((r) => r.status === 'Pending').length,
      'Fee Exempt': STUDENT_ROWS.filter((r) => r.status === 'Fee Exempt').length,
    }),
    [],
  );

  const columns = useMemo<KanteDataColumn<StudentLedgerRow, any>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Student',
        cell: ({ row }) => (
          <div className="min-w-0">
            <p className="truncate font-semibold text-[var(--kante-ink)]">{row.original.name}</p>
            <p className="truncate font-mono text-[10.5px] text-[var(--kante-ink-muted)]">
              {row.original.committee} · {row.original.role}
            </p>
          </div>
        ),
      },
      {
        accessorKey: 'section',
        header: 'Section',
        cell: ({ row }) => (
          <KanteStamp variant="muted" showPip={false}>
            {row.original.section}
          </KanteStamp>
        ),
      },
      {
        accessorKey: 'code',
        header: 'Access code',
        enableSorting: false,
        cell: ({ row }) => (
          <KanteCopyButton
            value={row.original.code}
            label={row.original.code}
            copiedLabel="Copied"
            size="sm"
            variant="surface"
          />
        ),
      },
      {
        accessorKey: 'paid',
        header: 'Paid',
        cell: ({ row }) => (
          <span className="font-mono text-[12px] font-bold tabular-nums text-[var(--kante-emerald-text)]">
            {row.original.paid === 0 && row.original.status === 'Fee Exempt'
              ? '—'
              : formatPeso(row.original.paid)}
          </span>
        ),
      },
      {
        accessorKey: 'balance',
        header: 'Balance',
        cell: ({ row }) => (
          <span className="font-mono text-[12px] tabular-nums text-[var(--kante-ink-muted)]">
            {row.original.status === 'Fee Exempt' ? 'Exempt' : formatPeso(row.original.balance)}
          </span>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Clearance',
        cell: ({ row }) => (
          <KanteStamp variant="soft" tone={statusTone(row.original.status)}>
            {row.original.status}
          </KanteStamp>
        ),
      },
      {
        id: 'actions',
        header: '',
        enableSorting: false,
        cell: ({ row }) => (
          <KanteButton
            variant="ghost"
            size="sm"
            onClick={() => setInspectStudent(row.original)}
            aria-label={`Inspect ${row.original.name}`}
            className="px-2"
          >
            <Eye size={14} aria-hidden="true" />
            <span className="hidden xl:inline">Inspect</span>
          </KanteButton>
        ),
      },
    ],
    [],
  );

  const activeNavLabel =
    NAV_GROUPS.flatMap((g) => [...g.items] as Array<{ id: string; label: string }>).find(
      (i) => i.id === activeNav,
    )?.label ?? 'Students';

  return (
    <div
      data-slot="kante-dashboard-showcase-block"
      className={cn(
        'overflow-hidden rounded-[12px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-paper)] shadow-[var(--kante-surface-shadow-md)]',
        className,
      )}
    >
      <div className="flex min-w-0 flex-col lg:flex-row">
        {/* Left Sidebar (Desktop) */}
        <aside className="hidden w-[228px] shrink-0 flex-col justify-between border-r border-[var(--kante-divider)] bg-[var(--kante-surface)] lg:flex">
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto kante-scrollbar p-3.5">
            <div className="flex items-center gap-2.5 px-1">
              <span
                aria-hidden="true"
                className="kante-chamfer inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#121826]/70 bg-[var(--kante-gold)] font-mono text-[13px] font-bold text-[#121826]"
              >
                K
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-[14.5px] font-bold leading-tight text-[var(--kante-ink)]">
                  LevelUpSIDS
                </p>
                <span className="inline-block font-mono text-[9.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
                  Console
                </span>
              </div>
            </div>

            <nav aria-label="Console preview navigation" className="space-y-4">
              {NAV_GROUPS.map((group) => (
                <div key={group.title} className="space-y-1">
                  <p className="px-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
                    {group.title}
                  </p>
                  <ul className="m-0 list-none space-y-0.5 p-0">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = activeNav === item.id;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => setActiveNav(item.id)}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                              'flex min-h-[34px] w-full items-center gap-2 rounded-[7px] px-2.5 py-1.5 text-left text-[12.5px] transition-colors cursor-pointer',
                              active
                                ? 'border border-[#121826]/65 bg-[var(--kante-accent)] font-bold text-[var(--kante-accent-fg)] shadow-[var(--kante-cta-shadow)]'
                                : 'border border-transparent font-medium text-[var(--kante-ink-muted)] hover:bg-[var(--kante-surface-subtle)] hover:text-[var(--kante-ink)]',
                            )}
                          >
                            <Icon size={14} aria-hidden="true" className="shrink-0" />
                            <span className="truncate">{item.label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          {/* 2-Row Staff Footer (matches LevelUpSIDS v3.6.1 fix) */}
          <div className="space-y-2.5 border-t border-[var(--kante-divider)] p-3">
            <div className="flex items-center gap-2.5 px-1">
              <KanteAvatar name="Mark Lloyd" size="sm" status="online" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12.5px] font-bold leading-tight text-[var(--kante-ink)]">
                  Mark Lloyd Añabeza
                </p>
                <p className="truncate font-mono text-[10px] font-medium text-[var(--kante-ink-muted)]">
                  Governor · Admin
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1 rounded-[7px] bg-[var(--kante-surface-subtle)] p-1">
              {[
                { label: 'Appearance', icon: Sun },
                { label: 'Security', icon: Lock },
                { label: 'Sign out', icon: LogOut },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.label}
                    type="button"
                    aria-label={action.label}
                    title={action.label}
                    className="inline-flex h-[30px] items-center justify-center rounded-[5px] text-[var(--kante-ink-muted)] transition-colors hover:bg-[var(--kante-surface)] hover:text-[var(--kante-ink)] cursor-pointer"
                  >
                    <Icon size={13} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Mobile Header Strip */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--kante-divider)] bg-[var(--kante-surface)] px-3.5 py-2.5 lg:hidden">
          <div className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="kante-chamfer inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[#121826]/70 bg-[var(--kante-gold)] font-mono text-[12px] font-bold text-[#121826]"
            >
              K
            </span>
            <span className="truncate font-display text-[14px] font-bold text-[var(--kante-ink)]">
              LevelUpSIDS Console
            </span>
          </div>
          <KanteAvatar name="Mark Lloyd" size="sm" status="online" />
        </div>

        {/* Main Operational Pane */}
        <div className="min-w-0 flex-1 space-y-4 bg-[var(--kante-paper)] p-3.5 sm:p-5">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--kante-divider)] pb-3.5">
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-mono text-[11px] font-medium text-[var(--kante-ink-muted)]">
                  Console / <span className="font-bold text-[var(--kante-ink)]">{activeNavLabel}</span>
                </p>
                <KanteStamp variant="muted" showPip={false}>
                  AY 2026-2027
                </KanteStamp>
              </div>
              <h3 className="font-display text-[20px] font-bold tracking-[-0.02em] text-[var(--kante-ink)] sm:text-[22px]">
                Students &amp; Collections Ledger
              </h3>
            </div>
            <KanteButton
              variant="gold"
              size="sm"
              leftIcon={<Plus size={14} aria-hidden="true" />}
              onClick={() => setPaymentSheetOpen(true)}
            >
              Record payment
            </KanteButton>
          </div>

          {/* 4 KPI Stat Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <KanteStatCard
              label="Total Collected"
              value="₱544,664"
              delta="+14.2%"
              deltaTone="up"
              hint="56% of ₱974,558 net target"
              sparkline={[42, 58, 54, 71, 86, 94, 112]}
              sparklineTone="emerald"
            />
            <KanteStatCard
              label="Remaining Balance"
              value="₱429,894"
              delta="-6.4%"
              deltaTone="down"
              hint="587 pending balances"
              sparkline={[120, 112, 108, 96, 89, 82, 76]}
              sparklineTone="orange"
            />
            <KanteStatCard
              label="Clearance Rate"
              value="56.2%"
              delta="+8.1%"
              deltaTone="up"
              hint="353 / 628 students cleared"
              sparkline={[32, 39, 44, 48, 52, 54, 56]}
              sparklineTone="cobalt"
            />
            <KanteStatCard
              label="Event Budgets"
              value="₱85,000"
              delta="3 active"
              deltaTone="flat"
              hint="Paskuhan · IT Week · Acq."
              sparkline={[20, 20, 50, 50, 85, 85, 85]}
              sparklineTone="gold"
            />
          </div>

          {/* Analytics Row */}
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-12">
            <KanteChartContainer
              className="xl:col-span-7"
              title="Monthly Collections vs. Target"
              subtitle="First semester treasury pacing (₱)"
              height={210}
              legend={[
                { key: 'collected', label: 'Collected', color: '#047857' },
                { key: 'target', label: 'Target', color: '#2563EB' },
              ]}
            >
              <KanteBarChart
                data={MONTHLY_COLLECTIONS}
                xKey="month"
                height={210}
                series={[
                  { key: 'collected', label: 'Collected', color: '#047857' },
                  { key: 'target', label: 'Target', color: '#2563EB' },
                ]}
                formatValue={(v) => `₱${Number(v).toLocaleString()}`}
              />
            </KanteChartContainer>

            <div className="kante-card-sm flex flex-col justify-between gap-4 p-4 xl:col-span-5">
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-display text-[14.5px] font-bold text-[var(--kante-ink)]">
                      Paskuhan Budget Allocation
                    </h4>
                    <p className="font-mono text-[11px] text-[var(--kante-ink-muted)] tabular-nums">
                      ₱35,000 declared · ₱5,000 reserve
                    </p>
                  </div>
                  <KanteStamp variant="soft" tone="emerald">
                    On Track
                  </KanteStamp>
                </div>
                <KanteMeter
                  total={35000}
                  ariaLabel="Paskuhan budget allocation"
                  showLegend
                  segments={[
                    { value: 22000, tone: 'cobalt', label: 'Logistics ₱22k' },
                    { value: 8000, tone: 'gold', label: 'Food ₱8k' },
                    { value: 5000, tone: 'slate', label: 'Reserve ₱5k' },
                  ]}
                />
              </div>

              <div className="space-y-2 border-t border-[var(--kante-divider)] pt-3">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
                  Active Event Envelopes
                </p>
                <KanteBarList
                  formatValue={(v) => `₱${v.toLocaleString()}`}
                  items={[
                    { label: 'Paskuhan 2026', value: 35000, tone: 'gold' },
                    { label: 'IT Week Symposium', value: 30000, tone: 'cobalt' },
                    { label: 'Acquaintance Night', value: 20000, tone: 'emerald' },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* Ledger Table Section */}
          <div className="space-y-3 pt-1">
            <KanteFilterBar onReset={statusFilter !== 'All' ? () => setStatusFilter('All') : undefined}>
              {(['All', 'Cleared', 'Pending', 'Fee Exempt'] as const).map((status) => (
                <KanteFilterChip
                  key={status}
                  label={status}
                  count={counts[status]}
                  active={statusFilter === status}
                  onClick={() => setStatusFilter(status)}
                />
              ))}
            </KanteFilterBar>

            <KanteDataGrid
              data={filteredRows}
              columns={columns}
              searchPlaceholder="Filter students, section, or access code…"
              pageSize={6}
              csvFilename="sids-ledger-preview.csv"
            />
          </div>
        </div>
      </div>

      {/* Inspect Student Drawer */}
      <KanteSheet
        open={Boolean(inspectStudent)}
        onOpenChange={(open) => {
          if (!open) setInspectStudent(null);
        }}
        title={inspectStudent?.name ?? 'Student record'}
        description={
          inspectStudent
            ? `${inspectStudent.section} · ${inspectStudent.committee} · ${inspectStudent.code}`
            : undefined
        }
      >
        {inspectStudent ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-[8px] border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] p-3.5">
              <div>
                <p className="font-mono text-[10.5px] font-bold uppercase text-[var(--kante-ink-muted)]">
                  Clearance Status
                </p>
                <div className="mt-1">
                  <KanteStamp variant="soft" tone={statusTone(inspectStudent.status)}>
                    {inspectStudent.status}
                  </KanteStamp>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-[10.5px] font-bold uppercase text-[var(--kante-ink-muted)]">
                  Remaining Balance
                </p>
                <p className="mt-0.5 font-mono text-[16px] font-bold tabular-nums text-[var(--kante-ink)]">
                  {inspectStudent.status === 'Fee Exempt' ? 'Exempt' : formatPeso(inspectStudent.balance)}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
                Recent Audit Change
              </p>
              <div className="rounded-[8px] border border-[var(--kante-divider)] bg-[var(--kante-surface)] p-3 space-y-2">
                <p className="text-[12.5px] text-[var(--kante-ink)]">
                  Treasurer recorded installment payment
                </p>
                <KanteDiffPill before="₱500.00" after={formatPeso(Math.max(500, inspectStudent.paid))} />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <KanteButton variant="surface" size="sm" onClick={() => setInspectStudent(null)}>
                Close
              </KanteButton>
              <KanteButton
                variant="gold"
                size="sm"
                leftIcon={<CreditCard size={14} aria-hidden="true" />}
                onClick={() => {
                  setInspectStudent(null);
                  setPaymentSheetOpen(true);
                }}
              >
                Add payment
              </KanteButton>
            </div>
          </div>
        ) : null}
      </KanteSheet>

      {/* Quick Record Payment Drawer */}
      <KanteSheet
        open={paymentSheetOpen}
        onOpenChange={setPaymentSheetOpen}
        title="Record payment"
        description="Preview drawer showing overlay elevation inside Workspace vs. Expressive mode."
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="showcase-pay-amt" className="block font-mono text-[11px] font-bold uppercase text-[var(--kante-ink-muted)]">
              Amount (₱)
            </label>
            <input
              id="showcase-pay-amt"
              type="text"
              inputMode="decimal"
              defaultValue="350.00"
              className="kante-input font-mono font-bold tabular-nums"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="showcase-pay-note" className="block font-mono text-[11px] font-bold uppercase text-[var(--kante-ink-muted)]">
              Receipt reference
            </label>
            <input
              id="showcase-pay-note"
              type="text"
              placeholder="e.g. OR-2026-0418"
              className="kante-input"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <KanteButton variant="surface" size="sm" onClick={() => setPaymentSheetOpen(false)}>
              Cancel
            </KanteButton>
            <KanteButton variant="gold" size="sm" onClick={() => setPaymentSheetOpen(false)}>
              Confirm entry
            </KanteButton>
          </div>
        </div>
      </KanteSheet>
    </div>
  );
}

export interface KanteSurfaceCompareCardProps {
  mode: 'expressive' | 'workspace';
  title: string;
  subtitle: string;
}

export function KanteSurfaceCompareCard({ mode, title, subtitle }: KanteSurfaceCompareCardProps) {
  const miniRows = [
    { name: 'Ababon, Jay J.', section: 'BSIT 4C', paid: '₱1,214.00', status: 'Cleared' as const },
    { name: 'Ababa, Felix C.', section: 'BSIT 3A', paid: '₱500.00', status: 'Pending' as const },
    { name: 'Anos, Kyra S.', section: 'BSIT 3A', paid: 'Exempt', status: 'Fee Exempt' as const },
  ];

  return (
    <div
      data-surface={mode}
      data-slot="kante-surface-compare-card"
      className="space-y-3 rounded-[12px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-paper)] p-4 shadow-[var(--kante-surface-shadow-md)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--kante-divider)] pb-3">
        <div>
          <p className="font-display text-[16px] font-bold text-[var(--kante-ink)]">{title}</p>
          <p className="text-[12px] text-[var(--kante-ink-muted)]">{subtitle}</p>
        </div>
        <KanteStamp variant={mode === 'workspace' ? 'soft' : 'gold'} tone={mode === 'workspace' ? 'emerald' : 'ink'} showPip={mode === 'workspace'}>
          data-surface=&quot;{mode}&quot;
        </KanteStamp>
      </div>

      {/* Mini KPI Pair */}
      <div className="grid grid-cols-2 gap-2.5">
        <KanteStatCard
          label="Collected"
          value="₱544.6k"
          delta="+14.2%"
          deltaTone="up"
          sparkline={[38, 44, 52, 61, 74, 82]}
          sparklineTone="emerald"
        />
        <KanteStatCard
          label="Pending"
          value="₱429.8k"
          delta="-6.4%"
          deltaTone="down"
          sparkline={[88, 82, 74, 68, 61, 55]}
          sparklineTone="orange"
        />
      </div>

      {/* Toolbar Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <KanteFilterChip label="All" count={8} active />
          <KanteFilterChip label="Pending" count={3} />
        </div>
        <div className="flex items-center gap-1.5">
          <KanteButton variant="surface" size="sm">Export</KanteButton>
          <KanteButton variant="gold" size="sm">Record</KanteButton>
        </div>
      </div>

      {/* Mini Table */}
      <div className="overflow-x-auto rounded-[10px] border-[length:var(--kante-edge-width)] border-[var(--kante-border)] bg-[var(--kante-surface)] shadow-[var(--kante-surface-shadow-sm)]">
        <table className="w-full min-w-[320px] border-collapse text-left text-[12px]">
          <thead>
            <tr className="border-b border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
              <th className="px-3 py-2">Student</th>
              <th className="px-3 py-2">Paid</th>
              <th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--kante-divider)]">
            {miniRows.map((row) => (
              <tr key={row.name}>
                <td className="px-3 py-[var(--kante-cell-py)]">
                  <p className="font-semibold text-[var(--kante-ink)]">{row.name}</p>
                  <p className="font-mono text-[10px] text-[var(--kante-ink-muted)]">{row.section}</p>
                </td>
                <td className="px-3 py-[var(--kante-cell-py)] font-mono font-bold tabular-nums text-[var(--kante-emerald-text)]">
                  {row.paid}
                </td>
                <td className="px-3 py-[var(--kante-cell-py)]">
                  <KanteStamp
                    variant={mode === 'workspace' ? 'soft' : 'paper'}
                    tone={statusTone(row.status)}
                  >
                    {row.status}
                  </KanteStamp>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
