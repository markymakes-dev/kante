import { useMemo, useState } from 'react';
import {
  Award,
  CalendarCheck,
  CheckSquare,
  Flame,
  Receipt,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import {
  KanteBentoTile,
  KanteDetachedDock,
  KanteDotHeatmap,
  KanteFloatingClaim,
  KanteHudDial,
  KanteHudMetricPill,
  KanteHudStatusGroup,
  KanteInkCard,
  KantePodium,
  KanteRankedList,
  KanteSpectrumBar,
  KanteSpotlightCard,
  KanteStamp,
  type ClaimPromoState,
  type KanteLeaderboardEntry,
  type KanteSpectrumSegment,
} from '../../packages/kante/components';
import { CodeBlock } from './CodeBlock';

type LabViewMode = 'both' | 'hud' | 'riso';
type LabScreen = 'home' | 'leaderboard';
type LabBoardScope = 'month' | 'semester' | 'committees';
type DockClaimMode = 'inline' | 'floating' | 'collapsed' | 'claimed';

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

const SNIPPET_HUD = `import {
  KanteHudDial,
  KanteHudMetricPill,
  KanteDotHeatmap,
  KanteHudStatusGroup,
  KanteDetachedDock,
  KanteFloatingClaim,
} from './packages/kante/components';

<div className="kante-dot-canvas p-4 space-y-3">
  <KanteHudDial value={58} tone="obsidian" accentColor="#F5C518" label="Volts" sublabel="58%" icon={<Zap size={14} />} />
  <KanteHudMetricPill tone="light" label="Volts earned" value="1,450" subtitle="Builder · 40% off" />
  <KanteDotHeatmap title="Activity" levels={levels} accent="emerald" footerLabel="42 sparks & tasks" />
  <KanteDetachedDock pageCount={4} activePageIndex={0} showInlineClaim onClaimClick={openSpark} />
</div>`;

const SNIPPET_RISO = `import {
  KanteSpotlightCard,
  KanteBentoTile,
  KanteInkCard,
  KanteSpectrumBar,
  KantePodium,
  KanteRankedList,
} from './packages/kante/components';

<div className="kante-riso-paper p-4 space-y-3">
  <KanteSpotlightCard
    tone="gold"
    eyebrow="Logistics · Builder"
    headline="1,450 Volts"
    highlight="40% off"
    ghostText="14"
    stickerText="Claim +15V"
  />
  <KanteSpectrumBar segments={tiers} leftCaption="6 TIERS · CANONICAL" rightCaption="2,500V MAX" />
  <KanteBentoTile tone="emerald" indexLabel="01 · LIVE" icon={<CalendarCheck size={15} />} title="Check-In" subtitle="Open now" ghostText="01" />
</div>`;

interface SparkPickerProps {
  variant: 'hud' | 'riso';
  onPick: (award: number) => void;
  onClose: () => void;
}

function MiniSparkPicker({ variant, onPick, onClose }: SparkPickerProps) {
  const isRiso = variant === 'riso';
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
          : 'kante-hud-obsidian rounded-[26px] shadow-[0_14px_32px_rgba(0,0,0,0.4)]'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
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
  variant: 'hud' | 'riso';
  screen: LabScreen;
  onChangeScreen: (next: LabScreen) => void;
  boardScope: LabBoardScope;
  onChangeBoardScope: (next: LabBoardScope) => void;
  dockClaimMode: DockClaimMode;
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
  dockClaimMode,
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
  const showInlineClaim = !claimedToday && dockClaimMode === 'inline';
  const floatingState: ClaimPromoState =
    claimedToday || dockClaimMode === 'claimed' || dockClaimMode === 'inline'
      ? 'claimed'
      : dockClaimMode === 'collapsed'
        ? 'collapsed'
        : 'unclaimed';

  const activeTop3 = boardScope === 'month' ? MONTH_TOP3 : SEM_TOP3;
  const activeRest = boardScope === 'month' ? MONTH_REST : SEM_REST;
  const pageIdx = screen === 'home' ? 0 : 3;

  return (
    <div className="mx-auto w-full max-w-[392px] min-w-0">
      {/* Frame Label */}
      <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
        <div className="flex min-w-0 items-center gap-2">
          <KanteStamp variant={isRiso ? 'gold' : 'ink'} showPip={false}>
            {isRiso ? 'Kit B' : 'Kit A'}
          </KanteStamp>
          <span className="truncate font-display text-[14px] font-bold">
            {isRiso ? 'Riso Print (free300)' : 'Hardware HUD (Devlets)'}
          </span>
        </div>
        <span className="shrink-0 font-dm-mono text-[10.5px] text-[var(--kante-ink-muted)]">
          {isRiso ? 'Bricolage + DM Mono' : 'Doto + Geist/Inter'}
        </span>
      </div>

      {/* Simulated Mobile Shell */}
      <div
        className={`relative flex min-h-[670px] flex-col justify-between overflow-hidden rounded-[32px] border-[2px] border-[var(--kante-border)] ${
          isRiso ? 'kante-riso-paper' : 'kante-dot-canvas'
        }`}
      >
        {/* Top App Bar */}
        <div className="flex items-center justify-between gap-2 px-4 pt-3.5 pb-2">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center font-dm-mono text-[11px] font-bold ${
                isRiso
                  ? 'rounded-[8px] border-[2px] border-[#121826] bg-[#F5C518] text-[#121826] shadow-[2px_2px_0_#121826]'
                  : 'kante-hud-obsidian rounded-[9px]'
              }`}
            >
              S
            </span>
            <span
              className={`truncate text-[15px] tracking-[-0.025em] text-[var(--kante-ink)] ${
                isRiso ? 'font-riso font-extrabold' : 'font-display font-bold'
              }`}
            >
              Crew
            </span>
          </div>

          <span className="shrink-0 font-dm-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--kante-ink-muted)]">
            {screen === 'home' ? 'LOGISTICS · 1 / 4' : 'STANDINGS · 4 / 4'}
          </span>
        </div>

        {/* Main Scrollable Screen Body */}
        <div
          className={`flex-1 space-y-3.5 px-3.5 pt-1 ${
            floatingState !== 'claimed' ? 'pb-[132px]' : 'pb-[88px]'
          }`}
        >
          {screen === 'home' ? (
            isRiso ? (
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

                {/* 2x2 Vivid Bento Tiles */}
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
                    indexLabel="04 · BUDGET"
                    icon={<Receipt size={15} strokeWidth={2.3} />}
                    title="Receipts"
                    subtitle="₱4,200 released"
                    ghostText="₱"
                  />
                </div>

                {/* Colored-Shadow Task Card */}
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
                {/* 4 Circular Progress Dials */}
                <div className="grid grid-cols-4 gap-2 pt-0.5">
                  <KanteHudDial
                    size={68}
                    value={Math.min(100, Math.round((volts / 2500) * 100))}
                    tone="obsidian"
                    accentColor="#F5C518"
                    label="Volts"
                    sublabel={`${Math.round((volts / 2500) * 100)}%`}
                    icon={<Zap size={14} strokeWidth={2.4} />}
                  />
                  <KanteHudDial
                    size={68}
                    value={100}
                    tone="light"
                    accentColor="#2563EB"
                    label="Event"
                    sublabel="Live"
                    icon={<CalendarCheck size={14} strokeWidth={2.2} />}
                  />
                  <KanteHudDial
                    size={68}
                    value={72}
                    tone="obsidian"
                    accentColor="#3CCF8E"
                    label="Tasks"
                    sublabel="72%"
                    icon={<CheckSquare size={14} strokeWidth={2.2} />}
                  />
                  <KanteHudDial
                    size={68}
                    value={64}
                    tone="light"
                    accentColor="#EA580C"
                    label="Rank"
                    sublabel="#14"
                    icon={<Award size={14} strokeWidth={2.2} />}
                    onClick={() => onChangeScreen('leaderboard')}
                  />
                </div>

                {/* Alternating White/Obsidian Metric Pills + Tall Dot-Matrix Heatmap */}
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

                {/* Nested Pill Status Rows (`Deploys` pattern) */}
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
            /* ====================== LEADERBOARD SCREEN (BOTH KITS) ====================== */
            <div className="kante-anim-rise space-y-3">
              {/* Scope Pills */}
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
                    variant={variant}
                    unit="V"
                  />
                </div>
              ) : (
                <div className="space-y-3">
                  <KantePodium topThree={activeTop3} variant={variant} unit="V" />
                  <KanteRankedList
                    entries={activeRest}
                    startRank={4}
                    variant={variant}
                    unit="V"
                    stickySelfRank={{
                      rank: 14,
                      name: 'Juan Dela Cruz (You)',
                      points: boardScope === 'month' ? 320 + (claimedToday ? (sparkAward ?? 15) : 0) : volts,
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
          <MiniSparkPicker
            variant={variant}
            onPick={onClaimSpark}
            onClose={onCloseSpark}
          />
        ) : null}

        {/* Floating Claim Volts Pill (Shopee-inspired option) */}
        {floatingState !== 'claimed' ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-[88px] z-20 flex justify-end px-3.5">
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

        {/* Detached 3-Piece Bottom Dock + Pagination Dots */}
        <div
          className="absolute inset-x-0 bottom-0 z-20 px-3.5 pb-3 pt-2"
          style={{
            background:
              'linear-gradient(to top, rgba(128,128,128,0.06), transparent)',
          }}
        >
          <KanteDetachedDock
            pageCount={4}
            activePageIndex={pageIdx}
            onSelectPage={(idx) => onChangeScreen(idx === 3 ? 'leaderboard' : 'home')}
            searchPlaceholder="Search tasks & crew"
            hasUnread={!claimedToday}
            showInlineClaim={showInlineClaim}
            inlineClaimLabel="Claim"
            onClaimClick={onOpenSpark}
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
  const [viewMode, setViewMode] = useState<LabViewMode>('both');
  const [screen, setScreen] = useState<LabScreen>('home');
  const [boardScope, setBoardScope] = useState<LabBoardScope>('month');
  const [dockClaimMode, setDockClaimMode] = useState<DockClaimMode>('inline');
  const [volts, setVolts] = useState(1450);
  const [claimedToday, setClaimedToday] = useState(false);
  const [sparkAward, setSparkAward] = useState<number | null>(null);
  const [sparkOpen, setSparkOpen] = useState(false);

  const handleSelectClaimMode = (next: DockClaimMode) => {
    setDockClaimMode(next);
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
    setDockClaimMode('claimed');
  };

  const comparisonRows = useMemo(
    () => [
      {
        axis: 'Visual Vibe',
        hud: 'Calm Nothing OS / Braun hardware HUD; white vs. obsidian tiles on dot-matrix canvas.',
        riso: 'Editorial print-shop energy (free300); vivid halftone tiles, thick borders, colored shadows.',
      },
      {
        axis: 'Typography',
        hud: 'Doto dot-matrix KPI digits + Geist/Inter UI + DM Mono micro-labels.',
        riso: 'Bricolage Grotesque 800 display + DM Mono catalog indices.',
      },
      {
        axis: 'Best Strength',
        hud: 'Zero visual clutter on 360px phones; effortless light/dark contrast; glanceable rings & heatmaps.',
        riso: 'Unmistakable brand punch & joyful bentos; great for spotlights, stickers, and milestones.',
      },
      {
        axis: 'Claim Volts Fit',
        hud: 'Inline gold chip inside the center Search pill keeps zero overlap; disappears once claimed.',
        riso: 'Tilted corner sticker or floating Riso pill feels natural on print cards; auto-vanishes on claim.',
      },
    ],
    [],
  );

  const sharedProps = {
    screen,
    onChangeScreen: setScreen,
    boardScope,
    onChangeBoardScope: setBoardScope,
    dockClaimMode,
    volts,
    claimedToday,
    sparkAward,
    sparkOpen,
    onOpenSpark: () => setSparkOpen(true),
    onCloseSpark: () => setSparkOpen(false),
    onClaimSpark: handleClaimSpark,
    onDismissFloating: () => setDockClaimMode('claimed'),
    onExpandFloating: () => setDockClaimMode('floating'),
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <KanteStamp variant="gold">v3.0.0 Lab</KanteStamp>
          <KanteStamp tone="cobalt" showPip={false}>Dual Showcase</KanteStamp>
          <KanteStamp tone="emerald" showPip={false}>Crew UI Preview</KanteStamp>
        </div>
        <h1 className="font-riso text-[30px] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-[42px]">
          Hardware HUD vs. Riso Print
        </h1>
        <p className="max-w-3xl text-[14.5px] leading-relaxed text-[var(--kante-ink-muted)]">
          Compare both candidate aesthetics for <strong>LevelUpSIDS Crew</strong> live on your phone
          before we touch the Crew app. Switch between <strong>Crew Home</strong> and{' '}
          <strong>Leaderboard</strong>, toggle the <strong>Claim Volts</strong> dock pattern, and
          tap <strong>Claim</strong> to test the live 3-spark flip and auto-hide flow.
        </p>
      </section>

      {/* Interactive Controls Bar */}
      <section className="kante-card-sm grid gap-3 p-4 md:grid-cols-3">
        <div className="space-y-1.5">
          <p className="font-dm-mono text-[10.5px] font-medium uppercase tracking-wider text-[var(--kante-ink-muted)]">
            1. Compare Kit
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'both', label: 'Side-by-Side', hideOnMobile: true },
                { id: 'hud', label: 'Hardware HUD', hideOnMobile: false },
                { id: 'riso', label: 'Riso Print', hideOnMobile: false },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setViewMode(opt.id)}
                className={`rounded-[8px] border-[1.5px] px-2.5 py-1.5 text-[12px] font-bold cursor-pointer ${
                  opt.hideOnMobile ? 'hidden xl:inline-flex' : 'inline-flex'
                } ${
                  viewMode === opt.id
                    ? 'border-[#121826] bg-[var(--kante-gold)] text-[#121826]'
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
            2. Screen Preview
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'home', label: 'Crew Home' },
                { id: 'leaderboard', label: 'Leaderboard' },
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
            3. Claim Volts &amp; Dock
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'inline', label: 'Inline Chip' },
                { id: 'floating', label: 'Floating Pill' },
                { id: 'collapsed', label: 'Collapsed' },
                { id: 'claimed', label: 'Claimed' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectClaimMode(opt.id)}
                className={`rounded-[8px] border-[1.5px] px-2.5 py-1.5 text-[11.5px] font-bold cursor-pointer ${
                  dockClaimMode === opt.id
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
        {/* Mobile/Tablet: always single-column to guarantee 0px overflow on 360px */}
        <div className="xl:hidden">
          <CrewPhonePreview
            variant={viewMode === 'riso' ? 'riso' : 'hud'}
            {...sharedProps}
          />
        </div>

        {/* Desktop xl+: supports true side-by-side */}
        <div
          className={`hidden xl:grid gap-6 ${
            viewMode === 'both' ? 'grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {viewMode === 'both' || viewMode === 'hud' ? (
            <CrewPhonePreview variant="hud" {...sharedProps} />
          ) : null}
          {viewMode === 'both' || viewMode === 'riso' ? (
            <CrewPhonePreview variant="riso" {...sharedProps} />
          ) : null}
        </div>
      </section>

      {/* Decision Matrix */}
      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-bold">Side-by-Side Comparison</h2>
        <div className="overflow-x-auto rounded-[10px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)]">
          <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] font-dm-mono text-[10.5px] uppercase tracking-wider text-[var(--kante-ink-muted)]">
                <th className="px-4 py-2.5">Criterion</th>
                <th className="px-4 py-2.5">Kit A · Hardware HUD (Devlets)</th>
                <th className="px-4 py-2.5">Kit B · Riso Print (free300)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--kante-divider)]">
              {comparisonRows.map((row) => (
                <tr key={row.axis}>
                  <td className="px-4 py-3 font-bold">{row.axis}</td>
                  <td className="px-4 py-3 text-[var(--kante-ink-muted)]">{row.hud}</td>
                  <td className="px-4 py-3 text-[var(--kante-ink-muted)]">{row.riso}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Usage Code */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <h3 className="font-display text-[16px] font-bold">Hardware HUD Primitives</h3>
          <CodeBlock code={SNIPPET_HUD} label="HardwareHud.tsx" language="tsx" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-[16px] font-bold">Riso Print Primitives</h3>
          <CodeBlock code={SNIPPET_RISO} label="RisoExpressive.tsx" language="tsx" />
        </div>
      </section>
    </div>
  );
}
