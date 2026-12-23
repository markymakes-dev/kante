import { useMemo, useState } from 'react';
import {
  Award,
  Bell,
  CalendarCheck,
  CheckSquare,
  Flame,
  Landmark,
  QrCode,
  Receipt,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import {
  KanteActionPill,
  KanteBentoTile,
  KanteCommitteeFundCard,
  KanteDetachedDock,
  KanteDotHeatmap,
  KanteFloatingClaim,
  KanteGoalRingCard,
  KanteHexBoltMark,
  KanteHudDial,
  KanteHudMetricPill,
  KanteHudStatusGroup,
  KanteInkCard,
  KanteModuleEmptyState,
  KantePodium,
  KanteQuickLauncher,
  KanteRankedList,
  KanteSpectrumBar,
  KanteSpotlightCard,
  KanteStamp,
  KanteUpcomingCard,
  type ClaimPromoState,
  type KanteLeaderboardEntry,
  type KanteSpectrumSegment,
} from '../../packages/kante/components';
import { CodeBlock } from './CodeBlock';

type LabKitId = 'sids' | 'hud' | 'riso';
type LabViewMode = 'all' | LabKitId;
type LabScreen = 'home' | 'leaderboard' | 'empty';
type LabBoardScope = 'month' | 'semester' | 'committees';
type FloatingClaimMode = 'floating' | 'collapsed' | 'claimed';

const CANONICAL_TRACK: KanteSpectrumSegment[] = [
  { id: 'starter', label: 'Starter', value: 20, color: '#CBD5E1', detail: '0% fee off · 0V' },
  { id: 'explorer', label: 'Explorer', value: 20, color: '#4FD3DC', detail: '20% fee off · 500V' },
  { id: 'builder', label: 'Builder', value: 20, color: '#F5C518', detail: '40% fee off · 1,000V' },
  { id: 'catalyst', label: 'Catalyst', value: 20, color: '#FF9A3C', detail: '60% fee off · 1,500V' },
  { id: 'pioneer', label: 'Pioneer', value: 20, color: '#7B95FF', detail: '80% fee off · 2,000V' },
  { id: 'champion', label: 'Champion', value: 20, color: '#3CCF8E', detail: '100% waived · 2,500V' },
];

const COMMITTEE_SPECTRUM: KanteSpectrumSegment[] = [
  { id: 'logistics', label: 'Logistics', value: 32, color: '#3CCF8E', detail: '4,820V · 14 members' },
  { id: 'tech', label: 'Technical Affairs', value: 28, color: '#7B95FF', detail: '4,210V · 12 members' },
  { id: 'socio', label: 'Socio-Cultural', value: 24, color: '#FF9A3C', detail: '3,640V · 15 members' },
  { id: 'finance', label: 'Finance & Docs', value: 19, color: '#F5C518', detail: '2,910V · 9 members' },
  { id: 'secretariat', label: 'Secretariat', value: 15, color: '#4FD3DC', detail: '2,280V · 8 members' },
];

const HEATMAP_LEVELS = [
  0, 1, 2, 0, 3, 4, 2, 1, 3, 4,
  1, 3, 4, 2, 1, 0, 3, 4, 2, 3,
  2, 4, 3, 1, 2, 3, 4, 2, 1, 2,
  0, 2, 3, 4, 3, 2, 1, 3, 4, 3,
  1, 2, 4, 3, 4, 2, 3, 4, 2, 4,
  2, 3, 1, 4, 2, 3, 4, 3, 4, 4,
  3, 4, 2, 3, 4, 4, 2, 4, 3, 4,
];

const MONTH_TOP3: [KanteLeaderboardEntry, KanteLeaderboardEntry, KanteLeaderboardEntry] = [
  { id: 'm1', name: 'Mikko Amolo', committee: 'Technical Affairs', committeeColor: '#7B95FF', points: 640 },
  { id: 'm2', name: 'Claire Reyes', committee: 'Logistics', committeeColor: '#3CCF8E', points: 590 },
  { id: 'm3', name: 'Paolo Santos', committee: 'Socio-Cultural', committeeColor: '#FF9A3C', points: 520 },
];

const MONTH_REST: KanteLeaderboardEntry[] = [
  { id: 'm4', name: 'Andrea Lim', committee: 'Logistics', committeeColor: '#3CCF8E', points: 485 },
  { id: 'm5', name: 'Jay Alfeche', committee: 'Finance & Docs', committeeColor: '#F5C518', points: 460 },
  { id: 'm6', name: 'Kim Mendoza', committee: 'Secretariat', committeeColor: '#4FD3DC', points: 410 },
];

const SEM_TOP3: [KanteLeaderboardEntry, KanteLeaderboardEntry, KanteLeaderboardEntry] = [
  { id: 's1', name: 'Claire Reyes', committee: 'Logistics', committeeColor: '#3CCF8E', points: 2540 },
  { id: 's2', name: 'Mikko Amolo', committee: 'Technical Affairs', committeeColor: '#7B95FF', points: 2380 },
  { id: 's3', name: 'Andrea Lim', committee: 'Logistics', committeeColor: '#3CCF8E', points: 2150 },
];

const SEM_REST: KanteLeaderboardEntry[] = [
  { id: 's4', name: 'Paolo Santos', committee: 'Socio-Cultural', committeeColor: '#FF9A3C', points: 1920 },
  { id: 's5', name: 'Kim Mendoza', committee: 'Secretariat', committeeColor: '#4FD3DC', points: 1760 },
  { id: 's6', name: 'Jay Alfeche', committee: 'Finance & Docs', committeeColor: '#F5C518', points: 1640 },
];

const COMMITTEE_RANKED: KanteLeaderboardEntry[] = [
  { id: 'c1', name: 'Logistics Committee', committee: '14 members · Co-op', committeeColor: '#3CCF8E', points: 4820 },
  { id: 'c2', name: 'Technical Affairs', committee: '12 members · Co-op', committeeColor: '#7B95FF', points: 4210 },
  { id: 'c3', name: 'Socio-Cultural', committee: '15 members · Co-op', committeeColor: '#FF9A3C', points: 3640 },
  { id: 'c4', name: 'Finance & Docs', committee: '9 members · Co-op', committeeColor: '#F5C518', points: 2910 },
  { id: 'c5', name: 'Secretariat', committee: '8 members · Co-op', committeeColor: '#4FD3DC', points: 2280 },
];

const SNIPPET_MODULES = `import {
  KanteHexBoltMark,
  KanteQuickLauncher,
  KanteGoalRingCard,
  KanteCommitteeFundCard,
  KanteUpcomingCard,
  KanteActionPill,
  KanteModuleEmptyState,
  KanteDetachedDock,
  KanteFloatingClaim,
} from './packages/kante/components';

<div className="kante-sids-canvas p-4 space-y-3">
  <KanteGoalRingCard
    title="Your Progress"
    percent={58}
    currentText="1,450V"
    targetText="of 2,500V"
    caption="Builder · 40% fee off · 50V to next step"
  />
  <KanteCommitteeFundCard
    committeeName="Logistics"
    bankLabel="LandBank •••4821"
    statusLabel="Active"
    transferredAmount={10000}
    expensesAmount={6200}
    recentExpenses={expenses}
  />
  <KanteDetachedDock
    variant="sids"
    activeSlot="home"
    pageCount={4}
    activePageIndex={0}
    searchPlaceholder="Search tasks & crew"
  />
</div>`;

const SNIPPET_HUD_RISO = `// Kit A (Hardware HUD) & Kit B (Riso Print) remain available
import { KanteHudDial, KanteDotHeatmap, KanteHudStatusGroup } from './packages/kante/components';
import { KanteSpotlightCard, KanteBentoTile, KanteInkCard } from './packages/kante/components';`;

interface SparkPickerProps {
  variant: LabKitId;
  onPick: (award: number) => void;
  onClose: () => void;
}

function MiniSparkPicker({ variant, onPick, onClose }: SparkPickerProps) {
  const isRiso = variant === 'riso';
  const isSids = variant === 'sids';
  const sparks = [
    { id: 1, reward: 15, label: 'Spark 1' },
    { id: 2, reward: 20, label: 'Spark 2' },
    { id: 3, reward: 10, label: 'Spark 3' },
  ];

  return (
    <div
      className={`kante-anim-pop absolute inset-x-3 bottom-[84px] z-30 p-3.5 ${
        isRiso
          ? 'rounded-[20px] border-[2px] border-[#121826] bg-[var(--kante-surface)] shadow-[5px_5px_0_#121826]'
          : isSids
            ? 'kante-sids-navy rounded-[26px] shadow-[0_14px_32px_rgba(0,0,0,0.4)]'
            : 'kante-hud-obsidian rounded-[26px] shadow-[0_14px_32px_rgba(0,0,0,0.4)]'
      }`}
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <p className={`text-[12.5px] font-bold ${isRiso ? 'font-riso' : ''}`}>
          Pick today&apos;s Daily Spark
        </p>
        <button
          type="button"
          onClick={onClose}
          className="font-dm-mono text-[10px] underline opacity-75 cursor-pointer"
        >
          Close
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {sparks.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onPick(s.reward)}
            className={`flex flex-col items-center justify-center gap-1 py-3 text-center cursor-pointer transition-transform hover:scale-[1.03] active:scale-95 ${
              isRiso
                ? 'rounded-[14px] border-[2px] border-[#121826] bg-[#FFD23F] text-[#121826] shadow-[2px_2px_0_#121826]'
                : 'rounded-[18px] bg-[#F5C518] text-[#121826]'
            }`}
          >
            <Sparkles size={15} strokeWidth={2.4} aria-hidden="true" />
            <span className="font-dm-mono text-[10px] font-bold">{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

interface PhonePreviewProps {
  variant: LabKitId;
  screen: LabScreen;
  onChangeScreen: (next: LabScreen) => void;
  boardScope: LabBoardScope;
  onChangeBoardScope: (next: LabBoardScope) => void;
  floatingMode: FloatingClaimMode;
  volts: number;
  claimedToday: boolean;
  sparkAward: number | null;
  sparkOpen: boolean;
  onOpenSpark: () => void;
  onCloseSpark: () => void;
  onClaimSpark: (amount: number) => void;
  onDismissFloating: () => void;
  onExpandFloating: () => void;
}

function CrewPhonePreview({
  variant,
  screen,
  onChangeScreen,
  boardScope,
  onChangeBoardScope,
  floatingMode,
  volts,
  claimedToday,
  sparkAward,
  sparkOpen,
  onOpenSpark,
  onCloseSpark,
  onClaimSpark,
  onDismissFloating,
  onExpandFloating,
}: PhonePreviewProps) {
  const isRiso = variant === 'riso';
  const isSids = variant === 'sids';
  const floatingState: ClaimPromoState =
    claimedToday || floatingMode === 'claimed'
      ? 'claimed'
      : floatingMode === 'collapsed'
        ? 'collapsed'
        : 'unclaimed';

  const activeTop3 = boardScope === 'month' ? MONTH_TOP3 : SEM_TOP3;
  const activeRest = boardScope === 'month' ? MONTH_REST : SEM_REST;
  const pageIdx = screen === 'home' ? 0 : screen === 'empty' ? 1 : 3;
  const activeSlot: 'menu' | 'home' = screen === 'home' ? 'home' : 'menu';
  const pct = Math.min(100, Math.round((volts / 2500) * 100));

  const kitBadge = isSids ? 'Kit C · Recommended' : isRiso ? 'Kit B' : 'Kit A';
  const kitTitle = isSids
    ? 'SIDS Modules'
    : isRiso
      ? 'Riso Print (free300)'
      : 'Hardware HUD (Devlets)';
  const kitMeta = isSids ? 'Navy + Gold + Doto' : isRiso ? 'Bricolage + DM Mono' : 'Doto + Inter';
  const canvasClass = isSids
    ? 'kante-sids-canvas'
    : isRiso
      ? 'kante-riso-paper'
      : 'kante-dot-canvas';
  const podiumVariant: 'hud' | 'riso' = isRiso ? 'riso' : 'hud';

  return (
    <div className="mx-auto w-full max-w-[380px] min-w-0">
      {/* Frame Label */}
      <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
        <div className="flex min-w-0 items-center gap-2">
          <KanteStamp variant={isSids || isRiso ? 'gold' : 'ink'} showPip={false}>
            {kitBadge}
          </KanteStamp>
          <span className="truncate font-display text-[14px] font-bold">{kitTitle}</span>
        </div>
        <span className="hidden shrink-0 font-dm-mono text-[10px] text-[var(--kante-ink-muted)] sm:inline">
          {kitMeta}
        </span>
      </div>

      {/* Simulated Mobile Shell */}
      <div
        className={`relative flex min-h-[700px] flex-col justify-between overflow-hidden rounded-[32px] border-[2px] border-[var(--kante-border)] ${canvasClass}`}
      >
        {/* Top App Bar */}
        <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-3.5">
          <div className="flex min-w-0 items-center gap-2">
            {isSids ? (
              <KanteHexBoltMark size={26} />
            ) : (
              <span
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center font-dm-mono text-[11px] font-bold ${
                  isRiso
                    ? 'rounded-[8px] border-[2px] border-[#121826] bg-[#F5C518] text-[#121826] shadow-[2px_2px_0_#121826]'
                    : 'kante-hud-obsidian rounded-[9px]'
                }`}
              >
                S
              </span>
            )}
            <span
              className={`truncate text-[14.5px] tracking-[-0.025em] text-[var(--kante-ink)] ${
                isRiso ? 'font-riso font-extrabold' : 'font-display font-bold'
              }`}
            >
              {isSids ? 'LevelUpSIDS' : 'Crew'}
            </span>
            {isSids ? (
              <span className="kante-sids-navy rounded-[4px] px-1.5 py-0.5 font-dm-mono text-[9px] font-medium uppercase tracking-[0.06em]">
                Crew
              </span>
            ) : null}
          </div>

          <span className="shrink-0 font-dm-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-[var(--kante-ink-muted)]">
            {screen === 'home'
              ? 'LOGISTICS · 1 / 4'
              : screen === 'empty'
                ? 'TASKS · 2 / 4'
                : 'STANDINGS · 4 / 4'}
          </span>
        </div>

        {/* Main Scrollable Body */}
        <div
          className={`flex-1 space-y-3 px-3.5 pt-1 ${
            floatingState !== 'claimed' ? 'pb-[138px]' : 'pb-[90px]'
          }`}
        >
          {screen === 'empty' ? (
            <div className="kante-anim-rise">
              <KanteModuleEmptyState
                title="No tasks yet"
                description="Tasks assigned to you by your committee head show up here."
                ctaLabel="Back to Home"
                onCtaClick={() => onChangeScreen('home')}
              />
            </div>
          ) : screen === 'home' ? (
            isSids ? (
              /* ====================== KIT C: SIDS MODULES HOME ====================== */
              <div className="kante-anim-rise space-y-3">
                {/* 5-Icon Midnight Navy Launcher Pill */}
                <KanteQuickLauncher
                  items={[
                    { id: 'qr', label: 'Scan QR', icon: <QrCode size={17} strokeWidth={2.2} />, accent: '#F5C518' },
                    { id: 'tasks', label: 'Tasks', icon: <CheckSquare size={17} strokeWidth={2.1} />, onClick: () => onChangeScreen('empty') },
                    { id: 'podium', label: 'Leaderboard', icon: <Award size={17} strokeWidth={2.1} />, onClick: () => onChangeScreen('leaderboard') },
                    { id: 'fund', label: 'Committee Fund', icon: <Landmark size={17} strokeWidth={2.1} /> },
                    { id: 'alerts', label: 'Alerts', icon: <Bell size={17} strokeWidth={2.1} />, badge: true },
                  ]}
                />

                {/* Goal Ring Card (Your Progress) */}
                <KanteGoalRingCard
                  title="Your Progress"
                  icon={<Zap size={13} strokeWidth={2.4} />}
                  percent={pct}
                  currentText={`${volts.toLocaleString()}V`}
                  targetText="of 2,500V"
                  caption={
                    claimedToday
                      ? `Daily Spark +${sparkAward ?? 15}V claimed · Builder 40% off`
                      : `Builder · 40% fee off · ${2500 - volts}V to Champion`
                  }
                />

                {/* Compact Action Pill (morphs after Daily Spark claim) */}
                <KanteActionPill
                  claimed={claimedToday}
                  title={claimedToday ? 'Daily Spark claimed' : 'Daily Spark ready'}
                  subtitle={claimedToday ? 'Resets 12:00 AM PHT' : 'Pick 1 of 3 equal-odds sparks'}
                  rewardText={claimedToday ? `+${sparkAward ?? 15}V` : '+15V'}
                  onClick={claimedToday ? undefined : onOpenSpark}
                />

                {/* Committee Bank Account & Expense Transparency Module */}
                <KanteCommitteeFundCard
                  committeeName="Logistics"
                  bankLabel="LandBank •••4821"
                  statusLabel="Active"
                  transferredAmount={10000}
                  expensesAmount={6200}
                  recentExpenses={[
                    {
                      id: 'e1',
                      vendor: 'Tarpaulin printing',
                      orNumber: '1042',
                      uploadedBy: 'Juan',
                      amount: 2400,
                      verified: true,
                    },
                    {
                      id: 'e2',
                      vendor: 'Stage clamps & tape',
                      orNumber: '1089',
                      uploadedBy: 'Claire',
                      amount: 1150,
                      verified: false,
                    },
                  ]}
                />

                {/* Upcoming Events (Solid Gold LIVE top pill) */}
                <KanteUpcomingCard
                  title="Upcoming Events"
                  icon={<CalendarCheck size={13} strokeWidth={2.2} />}
                  events={[
                    {
                      id: 'ev1',
                      countdown: 'LIVE',
                      title: 'Intramurals Opening',
                      detail: 'CHS Room · Login open now',
                      isLive: true,
                    },
                    {
                      id: 'ev2',
                      countdown: '6d',
                      title: 'T-Shirt Distribution',
                      detail: 'Jan 4 · 8:00 AM – 4:00 PM',
                    },
                    {
                      id: 'ev3',
                      countdown: '14d',
                      title: 'General Assembly',
                      detail: 'Jan 12 · Gym Auditorium',
                    },
                  ]}
                />
              </div>
            ) : isRiso ? (
              /* ====================== KIT B: RISO PRINT HOME ====================== */
              <div className="kante-anim-rise space-y-3.5">
                <KanteSpotlightCard
                  tone="gold"
                  eyebrow="Juan Dela Cruz · Logistics"
                  headline={
                    <>
                      <span>{volts.toLocaleString()}</span> Volts
                    </>
                  }
                  highlight="Builder 40%"
                  ghostText="40"
                  stickerText={claimedToday ? `+${sparkAward ?? 15}V OK` : 'Claim +15V'}
                  onStickerClick={claimedToday ? undefined : onOpenSpark}
                  footer={
                    <KanteSpectrumBar
                      segments={CANONICAL_TRACK}
                      leftCaption="STARTER → CHAMPION"
                      rightCaption={`${2500 - volts}V to 100%`}
                    />
                  }
                />

                <div className="grid grid-cols-2 gap-2.5">
                  <KanteBentoTile
                    tone="emerald"
                    indexLabel="01 · LIVE"
                    icon={<CalendarCheck size={15} strokeWidth={2.3} />}
                    title="Check-In"
                    subtitle="Intramurals open"
                    ghostText="01"
                  />
                  <KanteBentoTile
                    tone="cobalt"
                    indexLabel="02 · 3 OPEN"
                    icon={<CheckSquare size={15} strokeWidth={2.3} />}
                    title="Tasks"
                    subtitle="1 needs attention"
                    ghostText="03"
                  />
                  <KanteBentoTile
                    tone="orange"
                    indexLabel="03 · RANK"
                    icon={<Award size={15} strokeWidth={2.3} />}
                    title="Podium"
                    subtitle="#14 · 45V gap"
                    ghostText="14"
                    onClick={() => onChangeScreen('leaderboard')}
                  />
                  <KanteBentoTile
                    tone="cyan"
                    indexLabel="04 · FUND"
                    icon={<Receipt size={15} strokeWidth={2.3} />}
                    title="₱3,800 left"
                    subtitle="LandBank •••4821"
                    ghostText="₱"
                  />
                </div>

                <KanteInkCard
                  tone="crimson"
                  indexLabel="DUE TODAY"
                  icon={<CheckSquare size={16} strokeWidth={2.2} />}
                  title="Venue banner inventory"
                  description="Count remaining tarpaulin clamps before opening ceremony."
                  categoryLabel="Logistics"
                  badgeText="+150V"
                />
              </div>
            ) : (
              /* ====================== KIT A: HARDWARE HUD HOME ====================== */
              <div className="kante-anim-rise space-y-3">
                <div className="grid grid-cols-4 gap-2 pt-0.5">
                  <KanteHudDial
                    size={66}
                    value={pct}
                    tone="obsidian"
                    accentColor="#F5C518"
                    label="Volts"
                    sublabel={`${pct}%`}
                    icon={<Zap size={14} strokeWidth={2.4} />}
                  />
                  <KanteHudDial
                    size={66}
                    value={100}
                    tone="light"
                    accentColor="#2563EB"
                    label="Event"
                    sublabel="Live"
                    icon={<CalendarCheck size={14} strokeWidth={2.2} />}
                  />
                  <KanteHudDial
                    size={66}
                    value={72}
                    tone="obsidian"
                    accentColor="#3CCF8E"
                    label="Tasks"
                    sublabel="72%"
                    icon={<CheckSquare size={14} strokeWidth={2.2} />}
                  />
                  <KanteHudDial
                    size={66}
                    value={64}
                    tone="light"
                    accentColor="#EA580C"
                    label="Rank"
                    sublabel="#14"
                    icon={<Award size={14} strokeWidth={2.2} />}
                    onClick={() => onChangeScreen('leaderboard')}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="flex flex-col gap-2.5">
                    <KanteHudMetricPill
                      tone="light"
                      icon={<Zap size={11} strokeWidth={2.6} />}
                      label="Volts earned"
                      value={volts.toLocaleString()}
                      subtitle={
                        claimedToday
                          ? `Spark +${sparkAward ?? 15}V today`
                          : 'Builder · 40% off'
                      }
                    />
                    <KanteHudMetricPill
                      tone="obsidian"
                      icon={<Award size={11} strokeWidth={2.4} />}
                      label="Monthly rank"
                      value="#14"
                      subtitle="45V to pass #13"
                    />
                  </div>

                  <KanteDotHeatmap
                    title="Activity"
                    icon={<Flame size={13} strokeWidth={2.2} className="text-[#3CCF8E]" />}
                    levels={HEATMAP_LEVELS}
                    columns={10}
                    accent="emerald"
                    footerLabel={claimedToday ? '43 sparks & tasks' : '42 sparks & tasks'}
                  />
                </div>

                <KanteHudStatusGroup
                  title="Action queue"
                  icon={<CheckSquare size={13} strokeWidth={2.2} />}
                  badgeText="1 overdue"
                  badgeTone="alert"
                  items={[
                    {
                      id: 't1',
                      title: 'Event usher briefing',
                      status: 'done',
                      statusLabel: 'Done',
                      meta: '+100V',
                    },
                    {
                      id: 't2',
                      title: 'Tarpaulin receipt',
                      status: 'active',
                      statusLabel: 'Active',
                      meta: '+150V',
                    },
                    {
                      id: 't3',
                      title: 'Banner inventory',
                      status: 'alert',
                      statusLabel: 'Overdue',
                      meta: '2h',
                    },
                  ]}
                />
              </div>
            )
          ) : (
            /* ====================== LEADERBOARD SCREEN (ALL 3 KITS) ====================== */
            <div className="kante-anim-rise space-y-3">
              <div className="grid grid-cols-3 gap-1 rounded-full border border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] p-1">
                {(
                  [
                    { id: 'month', label: 'Month' },
                    { id: 'semester', label: 'Semester' },
                    { id: 'committees', label: 'Teams' },
                  ] as const
                ).map((tab) => {
                  const active = boardScope === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onChangeBoardScope(tab.id)}
                      className={`rounded-full py-1.5 font-dm-mono text-[10.5px] font-medium transition-colors cursor-pointer ${
                        active
                          ? isRiso
                            ? 'border-[1.5px] border-[#121826] bg-[#FFD23F] font-bold text-[#121826]'
                            : isSids
                              ? 'kante-sids-navy font-bold'
                              : 'bg-[#18181A] font-bold text-[#F4F4F5]'
                          : 'text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {boardScope === 'committees' ? (
                <div className="space-y-3">
                  <div
                    className={`p-3.5 ${
                      isRiso
                        ? 'rounded-[18px] border-[2px] border-[var(--kante-border)] bg-[var(--kante-surface)] shadow-[4px_4px_0_var(--kante-border)]'
                        : isSids
                          ? 'kante-sids-navy rounded-[24px]'
                          : 'kante-hud-obsidian rounded-[24px]'
                    }`}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <Users size={14} aria-hidden="true" />
                      <span className={`text-[12.5px] font-bold ${isRiso ? 'font-riso' : ''}`}>
                        Committee Co-op Share
                      </span>
                    </div>
                    <KanteSpectrumBar
                      segments={COMMITTEE_SPECTRUM}
                      leftCaption="5 COMMITTEES · INCLUDES OFFICERS"
                      rightCaption="17,860V"
                    />
                  </div>

                  <KanteRankedList
                    entries={COMMITTEE_RANKED}
                    startRank={1}
                    variant={podiumVariant}
                    unit="V"
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <KantePodium topThree={activeTop3} variant={podiumVariant} unit="V" />
                  <KanteRankedList
                    entries={activeRest}
                    startRank={4}
                    variant={podiumVariant}
                    unit="V"
                    stickySelfRank={{
                      rank: 14,
                      name: 'Juan Dela Cruz (You)',
                      points:
                        boardScope === 'month'
                          ? 320 + (claimedToday ? (sparkAward ?? 15) : 0)
                          : volts,
                      nudgeText: '45V to pass #13',
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mini Spark Picker Overlay */}
        {sparkOpen ? (
          <MiniSparkPicker variant={variant} onPick={onClaimSpark} onClose={onCloseSpark} />
        ) : null}

        {/* Floating Claim Volts Pill (Shopee-inspired, cleanly above pagination dots) */}
        {floatingState !== 'claimed' ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-[90px] z-20 flex justify-end px-3.5">
            <div className="pointer-events-auto">
              <KanteFloatingClaim
                state={floatingState}
                variant={variant}
                label="Claim Volts"
                rewardText="+15V"
                onClaim={onOpenSpark}
                onDismiss={onDismissFloating}
                onExpand={onExpandFloating}
              />
            </div>
          </div>
        ) : null}

        {/* Pure Clean Detached 3-Piece Dock (zero inline Claim chip inside Search!) */}
        <div
          className="absolute inset-x-0 bottom-0 z-20 px-3.5 pb-3 pt-2"
          style={{
            background: 'linear-gradient(to top, rgba(128,128,128,0.06), transparent)',
          }}
        >
          <KanteDetachedDock
            pageCount={4}
            activePageIndex={pageIdx}
            activeSlot={activeSlot}
            onSelectPage={(idx) =>
              onChangeScreen(idx === 0 ? 'home' : idx === 1 ? 'empty' : 'leaderboard')
            }
            searchPlaceholder="Search tasks & crew"
            hasUnread={!claimedToday}
            onHomeClick={() => onChangeScreen('home')}
            onMenuClick={() => onChangeScreen(screen === 'home' ? 'leaderboard' : 'home')}
            variant={variant}
          />
        </div>
      </div>
    </div>
  );
}

export function CrewShowcaseLabPage() {
  const [viewMode, setViewMode] = useState<LabViewMode>('all');
  const [mobileKit, setMobileKit] = useState<LabKitId>('sids');
  const [screen, setScreen] = useState<LabScreen>('home');
  const [boardScope, setBoardScope] = useState<LabBoardScope>('month');
  const [floatingMode, setFloatingMode] = useState<FloatingClaimMode>('floating');
  const [volts, setVolts] = useState(1450);
  const [claimedToday, setClaimedToday] = useState(false);
  const [sparkAward, setSparkAward] = useState<number | null>(null);
  const [sparkOpen, setSparkOpen] = useState(false);

  const handleSelectFloatingMode = (next: FloatingClaimMode) => {
    setFloatingMode(next);
    setSparkOpen(false);
    if (next === 'claimed') {
      setClaimedToday(true);
      setSparkAward((prev) => prev ?? 15);
    } else {
      setClaimedToday(false);
      setSparkAward(null);
      setVolts(1450);
    }
  };

  const handleClaimSpark = (amount: number) => {
    setVolts(1450 + amount);
    setSparkAward(amount);
    setClaimedToday(true);
    setSparkOpen(false);
    setFloatingMode('claimed');
  };

  const comparisonRows = useMemo(
    () => [
      {
        axis: 'Palette & Brand',
        sids: 'Warm Paper #F5F3EC + Midnight Navy #121826 + CIDS Gold #F5C518 + 02 HEX BOLT.',
        hud: 'Neutral cool gray #EFEFF2 + pure Obsidian #18181A (Devlets aesthetic).',
        riso: 'Thick 2px borders + vivid halftone fills + tilted stickers (free300).',
      },
      {
        axis: 'Committee Fund',
        sids: 'Full transparency module (Bank •••4821, In Bank / Spent / Left, receipt rows).',
        hud: 'Dial / status pill only (needs custom card).',
        riso: 'Single cyan bento summary tile.',
      },
      {
        axis: 'Dock & Claim Pill',
        sids: 'Pure Search pill + active Navy/White swap + borderless matte gold floating pill.',
        hud: 'Pure Search pill + active Black/White swap + matte gold floating pill.',
        riso: 'Pure Search pill + 2px bordered tilted floating pill.',
      },
      {
        axis: 'Best For Crew?',
        sids: 'Best fit — unmistakable LevelUpSIDS identity with Devlets mobile clarity.',
        hud: 'Strong baseline, feels slightly closer to Devlets than SIDS.',
        riso: 'Fun for posters/catalogs, slightly loud for daily ops on 360px phones.',
      },
    ],
    [],
  );

  const sharedProps = {
    screen,
    onChangeScreen: setScreen,
    boardScope,
    onChangeBoardScope: setBoardScope,
    floatingMode,
    volts,
    claimedToday,
    sparkAward,
    sparkOpen,
    onOpenSpark: () => setSparkOpen(true),
    onCloseSpark: () => setSparkOpen(false),
    onClaimSpark: handleClaimSpark,
    onDismissFloating: () => setFloatingMode('claimed'),
    onExpandFloating: () => setFloatingMode('floating'),
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <KanteStamp variant="gold">v3.1.0 Lab</KanteStamp>
          <KanteStamp tone="cobalt" showPip={false}>3-Way Comparison</KanteStamp>
          <KanteStamp tone="emerald" showPip={false}>Kante Modules</KanteStamp>
        </div>
        <h1 className="font-riso text-[30px] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-[42px]">
          SIDS Modules vs. HUD vs. Riso
        </h1>
        <p className="max-w-3xl text-[14.5px] leading-relaxed text-[var(--kante-ink-muted)]">
          Compare all <strong>3 Crew UI directions</strong> live with the clutter-free Search pill,
          active dock circle swap, matte floating <strong>Claim Volts</strong> pill, and the new{' '}
          <strong>Committee Fund</strong> bank-account transparency module.
        </p>
      </section>

      {/* Interactive Controls Bar */}
      <section className="kante-card-sm grid gap-3 p-4 md:grid-cols-3">
        <div className="space-y-1.5">
          <p className="font-dm-mono text-[10.5px] font-medium uppercase tracking-wider text-[var(--kante-ink-muted)]">
            1. Compare Kit
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`hidden xl:inline-flex rounded-[8px] border-[1.5px] px-2.5 py-1.5 text-[12px] font-bold cursor-pointer ${
                viewMode === 'all'
                  ? 'border-[#121826] bg-[var(--kante-gold)] text-[#121826]'
                  : 'border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]'
              }`}
            >
              All 3
            </button>
            {(
              [
                { id: 'sids', label: 'SIDS Modules' },
                { id: 'hud', label: 'Hardware HUD' },
                { id: 'riso', label: 'Riso Print' },
              ] as const
            ).map((opt) => {
              const activeDesktop = viewMode === opt.id;
              const activeMobile = mobileKit === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setViewMode(opt.id);
                    setMobileKit(opt.id);
                  }}
                  className={`rounded-[8px] border-[1.5px] px-2.5 py-1.5 text-[12px] font-bold cursor-pointer ${
                    activeDesktop || activeMobile
                      ? 'border-[#121826] bg-[var(--kante-gold)] text-[#121826]'
                      : 'border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="font-dm-mono text-[10.5px] font-medium uppercase tracking-wider text-[var(--kante-ink-muted)]">
            2. Screen Preview
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'home', label: 'Crew Home' },
                { id: 'leaderboard', label: 'Leaderboard' },
                { id: 'empty', label: 'Empty State' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setScreen(opt.id)}
                className={`rounded-[8px] border-[1.5px] px-2.5 py-1.5 text-[12px] font-bold cursor-pointer ${
                  screen === opt.id
                    ? 'border-[#121826] bg-[var(--kante-ink)] text-[var(--kante-paper)]'
                    : 'border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="font-dm-mono text-[10.5px] font-medium uppercase tracking-wider text-[var(--kante-ink-muted)]">
            3. Floating Claim Pill
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'floating', label: 'Floating Pill' },
                { id: 'collapsed', label: 'Collapsed' },
                { id: 'claimed', label: 'Claimed' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectFloatingMode(opt.id)}
                className={`rounded-[8px] border-[1.5px] px-2.5 py-1.5 text-[11.5px] font-bold cursor-pointer ${
                  floatingMode === opt.id
                    ? 'border-[#121826] bg-[#F5C518] text-[#121826]'
                    : 'border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-ink)] hover:bg-[var(--kante-surface-subtle)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Phone Showcase Area */}
      <section className="space-y-4">
        {/* Mobile/Tablet: strictly 1 phone column to guarantee 0px overflow on 360px */}
        <div className="xl:hidden">
          <CrewPhonePreview variant={mobileKit} {...sharedProps} />
        </div>

        {/* Desktop xl+: 2-col at 1280-1535px, 3-col at >=1536px */}
        <div
          className={`hidden xl:grid gap-6 ${
            viewMode === 'all' ? 'xl:grid-cols-2 2xl:grid-cols-3' : 'grid-cols-1'
          }`}
        >
          {viewMode === 'all' || viewMode === 'sids' ? (
            <CrewPhonePreview variant="sids" {...sharedProps} />
          ) : null}
          {viewMode === 'all' || viewMode === 'hud' ? (
            <CrewPhonePreview variant="hud" {...sharedProps} />
          ) : null}
          {viewMode === 'all' || viewMode === 'riso' ? (
            <CrewPhonePreview variant="riso" {...sharedProps} />
          ) : null}
        </div>
      </section>

      {/* 3-Way Comparison Matrix */}
      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-bold">3-Version Comparison</h2>
        <div className="overflow-x-auto rounded-[10px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)]">
          <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] font-dm-mono text-[10.5px] uppercase tracking-wider text-[var(--kante-ink-muted)]">
                <th className="px-4 py-2.5">Criterion</th>
                <th className="px-4 py-2.5">Kit C · SIDS Modules (v3.1)</th>
                <th className="px-4 py-2.5">Kit A · Hardware HUD</th>
                <th className="px-4 py-2.5">Kit B · Riso Print</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--kante-divider)]">
              {comparisonRows.map((row) => (
                <tr key={row.axis}>
                  <td className="px-4 py-3 font-bold">{row.axis}</td>
                  <td className="px-4 py-3 text-[var(--kante-ink)]">{row.sids}</td>
                  <td className="px-4 py-3 text-[var(--kante-ink-muted)]">{row.hud}</td>
                  <td className="px-4 py-3 text-[var(--kante-ink-muted)]">{row.riso}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Code Snippets */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <h3 className="font-display text-[16px] font-bold">Kante Modules (v3.1.0)</h3>
          <CodeBlock code={SNIPPET_MODULES} label="KanteModules.tsx" language="tsx" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-[16px] font-bold">HUD &amp; Riso Presets (v3.0.0)</h3>
          <CodeBlock code={SNIPPET_HUD_RISO} label="Presets" language="tsx" />
        </div>
      </section>
    </div>
  );
}
