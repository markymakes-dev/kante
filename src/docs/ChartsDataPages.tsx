import { useState } from 'react';
import {
  KanteCalendar,
  KanteCodeBlock,
  KanteDataGrid,
  KanteDateRangePicker,
  KanteDiffPill,
  KanteFilterBar,
  KanteFilterChip,
  KanteStamp,
  KanteTimeline,
  type KanteDataColumn,
} from '../../packages/kante/components';
import {
  KanteBarList,
  KanteHeatmap,
  KanteRadialGauge,
  KanteSparkline,
  KanteStatCard,
  KanteTracker,
} from '../../packages/kante/charts/MicroCharts';
import {
  KanteAreaChart,
  KanteBarChart,
  KanteChartContainer,
  KanteComposedChart,
  KanteDonutChart,
  KanteLineChart,
} from '../../packages/kante/charts/Charts';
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
          <KanteStamp tone="gold">Charts &amp; Data</KanteStamp>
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

const TRACKER_DATA = Array.from({ length: 24 }, (_, i) => ({
  status: (i === 7 ? 'warn' : i === 18 ? 'down' : 'ok') as 'ok' | 'warn' | 'down',
  tooltip: i === 7 ? 'Day 8 · Degraded latency' : i === 18 ? 'Day 19 · Sync timeout' : `Day ${i + 1} · 100% operational`,
}));

const HEATMAP_DATA = Array.from({ length: 36 }, (_, i) => (i * 7 + 3) % 5);

export function MicroChartsDoc() {
  return (
    <DocShell
      title="Micro-Charts (Zero Dependencies)"
      stamps={[{ label: '0 External Deps', tone: 'emerald' }, { label: 'Pure SVG', tone: 'gold' }]}
      summary="Lightweight pure-SVG telemetry inspired by Tremor: Sparkline (line/area/bar), BarList, uptime Tracker, Heatmap, RadialGauge, and StatCard."
      preview={
        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <KanteStatCard
              label="Total Collected"
              value="₱273,809"
              delta="+14.2%"
              deltaTone="up"
              sparkline={[32, 48, 44, 62, 79, 88, 95]}
              sparklineTone="emerald"
            />
            <KanteStatCard
              label="Receipts Audited"
              value="148"
              delta="+22"
              deltaTone="up"
              sparkline={[12, 18, 22, 19, 25, 29, 23]}
              sparklineTone="cobalt"
            />
            <KanteStatCard
              label="Pending Flags"
              value="6"
              delta="-3"
              deltaTone="down"
              sparkline={[14, 12, 11, 9, 8, 7, 6]}
              sparklineTone="orange"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div className="space-y-1.5">
              <p className="font-mono text-[10.5px] font-bold uppercase text-[var(--kante-ink-muted)]">Line</p>
              <KanteSparkline data={[14, 28, 22, 40, 36, 54, 48]} variant="line" tone="cobalt" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-[10.5px] font-bold uppercase text-[var(--kante-ink-muted)]">Area</p>
              <KanteSparkline data={[20, 26, 35, 30, 48, 52, 61]} variant="area" tone="emerald" />
            </div>
            <div className="space-y-1.5">
              <p className="font-mono text-[10.5px] font-bold uppercase text-[var(--kante-ink-muted)]">Bar</p>
              <KanteSparkline data={[12, 24, 18, 30, 42, 34, 48]} variant="bar" tone="gold" />
            </div>
          </div>

          <KanteBarList
            formatValue={(v) => `₱${v.toLocaleString()}`}
            items={[
              { label: 'BSIT 4A', value: 48200, hint: '94%', tone: 'emerald' },
              { label: 'BSIS 2B', value: 39100, hint: '78%', tone: 'cobalt' },
              { label: 'BSIT 3A', value: 31400, hint: '64%', tone: 'gold' },
              { label: 'DIT 2A', value: 18500, hint: '42%', tone: 'orange' },
            ]}
          />

          <KanteTracker label="Clearance API · 24d" points={TRACKER_DATA} />

          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="w-full max-w-xs space-y-2">
              <p className="font-mono text-[10.5px] font-bold uppercase text-[var(--kante-ink-muted)]">Payment Heatmap</p>
              <KanteHeatmap values={HEATMAP_DATA} columns={12} tone="emerald" />
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <KanteRadialGauge value={78} tone="gold" label="Target" />
              <KanteRadialGauge value={92} tone="emerald" label="Uptime" />
            </div>
          </div>
        </div>
      }
      code={`<KanteStatCard label="Collected" value="₱273,809" delta="+14%" sparkline={data} />
<KanteBarList items={sections} formatValue={(v) => \`₱\${v}\`} />
<KanteTracker points={uptimeDays} />`}
      codeLabel="MicroChartsDemo.tsx"
      propsRows={[
        { prop: 'variant', type: "'line' | 'area' | 'bar'", defaultValue: "'line'", description: 'Sparkline rendering geometry.' },
        { prop: 'tone', type: 'KanteChartTone', description: 'Gold, cobalt, emerald, orange, crimson, or ink.' },
        { prop: 'columns', type: 'number', defaultValue: '12', description: 'Grid width for KanteHeatmap.' },
      ]}
    />
  );
}

const MONTHLY_DATA = [
  { month: 'Aug', collected: 42000, expenses: 18000, target: 45000 },
  { month: 'Sep', collected: 58000, expenses: 24000, target: 50000 },
  { month: 'Oct', collected: 51000, expenses: 22000, target: 52000 },
  { month: 'Nov', collected: 74000, expenses: 31000, target: 65000 },
  { month: 'Dec', collected: 89000, expenses: 35000, target: 80000 },
];

const DONUT_DATA = [
  { name: 'Logistics', value: 22000, color: '#F5C518' },
  { name: 'Program', value: 8000, color: '#2563EB' },
  { name: 'Food', value: 5000, color: '#047857' },
];

export function RechartsSuiteDoc() {
  const peso = (v: number | string) => `₱${Number(v).toLocaleString()}`;
  return (
    <DocShell
      title="Recharts v3 Swiss Chart Suite"
      stamps={[{ label: 'recharts@3.11.3', tone: 'cobalt' }, { label: 'Zero Violet', tone: 'gold' }]}
      summary="Accessible, responsive Recharts v3 wrappers styled strictly with Kante's 5-ink Swiss palette, semantic CSS tokens, and tabular monospace tooltips."
      preview={
        <div className="grid gap-5 lg:grid-cols-2">
          <KanteChartContainer
            title="Collections vs. Expenses"
            subtitle="Monthly cashflow (PHP)"
            legend={[
              { key: 'collected', label: 'Collected', color: '#F5C518' },
              { key: 'expenses', label: 'Expenses', color: '#2563EB' },
            ]}
          >
            <KanteBarChart
              data={MONTHLY_DATA}
              xKey="month"
              formatValue={peso}
              series={[
                { key: 'collected', label: 'Collected', color: '#F5C518' },
                { key: 'expenses', label: 'Expenses', color: '#2563EB' },
              ]}
            />
          </KanteChartContainer>

          <KanteChartContainer
            title="Paskuhan Budget Split"
            subtitle="₱35,000 declared ceiling"
          >
            <KanteDonutChart data={DONUT_DATA} formatValue={peso} />
          </KanteChartContainer>

          <KanteChartContainer title="Collection Trend" subtitle="vs. Monthly Target">
            <KanteLineChart
              data={MONTHLY_DATA}
              xKey="month"
              formatValue={peso}
              series={[
                { key: 'collected', label: 'Collected', color: '#047857' },
                { key: 'target', label: 'Target', color: '#EA580C' },
              ]}
            />
          </KanteChartContainer>

          <KanteChartContainer title="Cumulative Area" subtitle="Stacked inflows">
            <KanteAreaChart
              data={MONTHLY_DATA}
              xKey="month"
              formatValue={peso}
              series={[{ key: 'collected', label: 'Collected', color: '#2563EB' }]}
            />
          </KanteChartContainer>

          <div className="lg:col-span-2">
            <KanteChartContainer title="Composed Bar + Target Line" subtitle="Combined view">
              <KanteComposedChart
                data={MONTHLY_DATA}
                xKey="month"
                barKey="collected"
                barLabel="Collected"
                lineKey="target"
                lineLabel="Target"
                formatValue={peso}
              />
            </KanteChartContainer>
          </div>
        </div>
      }
      code={`<KanteChartContainer title="Collections vs Expenses" legend={series}>
  <KanteBarChart data={rows} xKey="month" series={series} formatValue={peso} />
</KanteChartContainer>`}
      codeLabel="RechartsSuiteDemo.tsx"
      propsRows={[
        { prop: 'series', type: 'KanteChartSeries[]', description: 'Array of { key, label, color? } defaulting to Swiss 5-ink palette.' },
        { prop: 'stacked', type: 'boolean', defaultValue: 'false', description: 'Enables stacked Bar/Area rendering.' },
        { prop: 'formatValue', type: '(val) => string', description: 'Formats tooltip and donut total values.' },
        { prop: 'height', type: 'number', defaultValue: '240', description: 'Explicit pixel height guaranteeing non-zero SVG sizing.' },
      ]}
    />
  );
}

interface StudentRow {
  code: string;
  name: string;
  section: string;
  paid: number;
  status: 'Cleared' | 'Partial' | 'Pending';
}

const SAMPLE_ROWS: StudentRow[] = [
  { code: '7K4M9P', name: 'Amolo, Micko James', section: 'BSIT 3A', paid: 1214, status: 'Cleared' },
  { code: '3X8L2D', name: 'Anos, Kyra Sydney', section: 'BSIT 3A', paid: 1214, status: 'Cleared' },
  { code: '9P2W5Q', name: 'Alfeche, Jay', section: 'BSIS 2A', paid: 850, status: 'Partial' },
  { code: '4M7N1R', name: 'Abel, Rheymond', section: 'DIT 2A', paid: 350, status: 'Pending' },
  { code: '6T3H8K', name: 'Babano, Kyle Dempo', section: 'BSIT 2B', paid: 1214, status: 'Cleared' },
  { code: '2B5C9V', name: 'Baldomero, Barbie', section: 'BSIT 4A', paid: 607, status: 'Partial' },
  { code: '8F1J4Z', name: 'Ballenas, Rainier', section: 'BSIS 2A', paid: 0, status: 'Pending' },
  { code: '5Q6G3W', name: 'Adlit, Howell Grey', section: 'BSIT 3B', paid: 1214, status: 'Cleared' },
];

const COLUMNS: KanteDataColumn<StudentRow, any>[] = [
  { accessorKey: 'code', header: 'Code', cell: ({ getValue }) => <span className="font-mono font-bold">{String(getValue())}</span> },
  { accessorKey: 'name', header: 'Student' },
  { accessorKey: 'section', header: 'Section', cell: ({ getValue }) => <span className="font-mono text-[12px]">{String(getValue())}</span> },
  { accessorKey: 'paid', header: 'Paid', cell: ({ getValue }) => <span className="font-mono font-bold tabular-nums">₱{Number(getValue()).toLocaleString()}</span> },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ getValue }) => {
      const s = String(getValue());
      return <KanteStamp tone={s === 'Cleared' ? 'emerald' : s === 'Partial' ? 'cobalt' : 'orange'}>{s}</KanteStamp>;
    },
  },
];

export function DataGridDoc() {
  const [filter, setFilter] = useState<'All' | 'Cleared' | 'Partial' | 'Pending'>('All');
  const filtered = filter === 'All' ? SAMPLE_ROWS : SAMPLE_ROWS.filter((r) => r.status === filter);

  return (
    <DocShell
      title="DataGrid & FilterBar"
      stamps={[{ label: '@tanstack/react-table v9', tone: 'cobalt' }, { label: 'CSV + Mobile Cards', tone: 'emerald' }]}
      summary="Full-featured TanStack Table v9 DataGrid with global search, column sorting, pagination, row selection, CSV export, FilterBar chips, and automatic mobile card fallback."
      preview={
        <div className="space-y-4">
          <KanteFilterBar onReset={filter !== 'All' ? () => setFilter('All') : undefined}>
            {(['All', 'Cleared', 'Partial', 'Pending'] as const).map((status) => (
              <KanteFilterChip
                key={status}
                label={status}
                active={filter === status}
                count={status === 'All' ? SAMPLE_ROWS.length : SAMPLE_ROWS.filter((r) => r.status === status).length}
                onClick={() => setFilter(status)}
              />
            ))}
          </KanteFilterBar>
          <KanteDataGrid data={filtered} columns={COLUMNS} pageSize={5} csvFilename="cids-ledger.csv" />
        </div>
      }
      code={`<KanteDataGrid
  data={students}
  columns={columns}
  pageSize={6}
  enableSelection
  enableCsvExport
/>`}
      codeLabel="DataGridDemo.tsx"
      propsRows={[
        { prop: 'data / columns', type: 'TData[] / KanteDataColumn[]', description: 'Row array and TanStack column definitions.' },
        { prop: 'enableSelection', type: 'boolean', defaultValue: 'true', description: 'Prepends multi-select checkbox column.' },
        { prop: 'enableCsvExport', type: 'boolean', defaultValue: 'true', description: 'Exports filtered rows as RFC-4180 CSV.' },
        { prop: 'pageSize', type: 'number', defaultValue: '6', description: 'Rows per page.' },
      ]}
    />
  );
}

export function TimelineCalendarDoc() {
  const [date, setDate] = useState(new Date(2026, 11, 18));
  const [range, setRange] = useState<{ start: Date | null; end: Date | null }>({
    start: new Date(2026, 11, 10),
    end: new Date(2026, 11, 18),
  });

  return (
    <DocShell
      title="Timeline, Calendar & CodeBlock"
      stamps={[{ label: 'Audit Ready', tone: 'gold' }, { label: 'v1.0', tone: 'emerald' }]}
      summary="Audit-friendly Timeline with inline DiffPill comparisons, standalone Calendar & DateRangePicker grids, and copy-enabled KanteCodeBlock."
      preview={
        <div className="space-y-6">
          <KanteTimeline
            events={[
              {
                id: '1',
                actor: 'Governor',
                action: 'declared Paskuhan 2026 budget ceiling',
                timestamp: 'Dec 01 · 09:15',
                tone: 'gold',
                detail: <KanteDiffPill before="₱0.00" after="₱35,000.00" />,
              },
              {
                id: '2',
                actor: 'Finance',
                action: 'disbursed Logistics allocation',
                timestamp: 'Dec 03 · 14:40',
                tone: 'cobalt',
                detail: <KanteDiffPill before="Unallocated" after="₱22,000.00" />,
              },
              {
                id: '3',
                actor: 'Audit Lead',
                action: 'verified 12 official receipts',
                timestamp: 'Dec 11 · 17:02',
                tone: 'emerald',
              },
            ]}
          />

          <div className="grid gap-5 border-t border-[var(--kante-divider)] pt-5 md:grid-cols-2">
            <KanteCalendar selected={date} onSelect={setDate} />
            <KanteDateRangePicker start={range.start} end={range.end} onChange={setRange} />
          </div>

          <KanteCodeBlock
            label="registry-install.sh"
            language="bash"
            code="npx shadcn@latest add https://kante.levelupsids.bond/registry.json"
          />
        </div>
      }
      code={`<KanteTimeline events={auditEvents} />
<KanteDiffPill before="₱0.00" after="₱35,000.00" />
<KanteDateRangePicker start={start} end={end} onChange={setRange} />`}
      codeLabel="TimelineCalendarDemo.tsx"
      propsRows={[
        { prop: 'events', type: 'KanteTimelineEvent[]', description: 'Chronological items with actor, action, tone, and detail slot.' },
        { prop: 'before / after', type: 'string', description: 'Inline DiffPill comparison badges.' },
        { prop: 'start / end', type: 'Date | null', description: 'Controlled DateRangePicker bounds.' },
      ]}
    />
  );
}
