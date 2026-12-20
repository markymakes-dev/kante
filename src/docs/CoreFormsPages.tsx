import { useState } from 'react';
import { ArrowRight, Mail, Plus, ShieldCheck } from 'lucide-react';
import {
  KanteAvatar,
  KanteAvatarGroup,
  KanteButton,
  KanteButtonGroup,
  KanteCard,
  KanteCardBody,
  KanteCardFooter,
  KanteCardHeader,
  KanteCheckbox,
  KanteCheckboxGroup,
  KanteCombobox,
  KanteCopyButton,
  KanteField,
  KanteFileDropzone,
  KanteInput,
  KanteInputGroup,
  KanteKbd,
  KantePasswordField,
  KanteRadioGroup,
  KanteScrollArea,
  KanteSegmentedControl,
  KanteSeparator,
  KanteSlider,
  KanteStamp,
  KanteTextarea,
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
          <KanteStamp tone="gold">Core &amp; Forms</KanteStamp>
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

export function ButtonDoc() {
  const [busy, setBusy] = useState(false);

  return (
    <DocShell
      title="Button, ButtonGroup & CopyButton"
      stamps={[{ label: '@base-ui/react/button', tone: 'cobalt' }, { label: 'v1.0', tone: 'emerald' }]}
      summary="Tactile Swiss buttons with 6 semantic variants, press-down shadow collapse, attached ButtonGroup framing, and animated CopyButton."
      preview={
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2.5">
            <KanteButton variant="accent">Accent</KanteButton>
            <KanteButton variant="gold">Gold</KanteButton>
            <KanteButton variant="surface">Surface</KanteButton>
            <KanteButton variant="ink">Ink</KanteButton>
            <KanteButton variant="danger">Danger</KanteButton>
            <KanteButton variant="ghost">Ghost</KanteButton>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <KanteButton size="sm" leftIcon={<Plus size={14} />}>Small</KanteButton>
            <KanteButton size="md" rightIcon={<ArrowRight size={15} />}>Medium</KanteButton>
            <KanteButton size="lg" variant="gold">Large Action</KanteButton>
            <KanteButton
              variant="surface"
              loading={busy}
              onClick={() => {
                setBusy(true);
                window.setTimeout(() => setBusy(false), 1200);
              }}
            >
              {busy ? 'Syncing…' : 'Trigger Loading'}
            </KanteButton>
            <KanteCopyButton value="7K4M9P" label="Copy code" />
          </div>
          <KanteButtonGroup>
            <KanteButton variant="surface" size="sm">Day</KanteButton>
            <KanteButton variant="accent" size="sm">Week</KanteButton>
            <KanteButton variant="surface" size="sm">Month</KanteButton>
          </KanteButtonGroup>
        </div>
      }
      code={`<KanteButton variant="accent" rightIcon={<ArrowRight size={15} />}>
  Continue
</KanteButton>
<KanteCopyButton value="7K4M9P" label="Copy code" />
<KanteButtonGroup>
  <KanteButton variant="surface" size="sm">Day</KanteButton>
  <KanteButton variant="accent" size="sm">Week</KanteButton>
</KanteButtonGroup>`}
      codeLabel="ButtonDemo.tsx"
      propsRows={[
        { prop: 'variant', type: "'accent' | 'gold' | 'surface' | 'ink' | 'danger' | 'ghost'", defaultValue: "'accent'", description: 'Visual ink polarity.' },
        { prop: 'size', type: "'sm' | 'md' | 'lg' | 'icon'", defaultValue: "'md'", description: 'Responsive height & padding scale.' },
        { prop: 'loading', type: 'boolean', defaultValue: 'false', description: 'Swaps left icon for spinner and disables click.' },
        { prop: 'attached', type: 'boolean', defaultValue: 'true', description: 'ButtonGroup hairline divider framing.' },
      ]}
    />
  );
}

export function CardAvatarDoc() {
  return (
    <DocShell
      title="Card, Avatar, Kbd & ScrollArea"
      stamps={[{ label: '@base-ui/react/avatar', tone: 'cobalt' }, { label: 'v1.0', tone: 'emerald' }]}
      summary="Structural KanteCard containers, square-rounded Swiss Avatars with stacked groups, keyboard shortcut chips, dividers, and styled scroll containers."
      preview={
        <div className="space-y-5">
          <KanteCard elevation="md">
            <KanteCardHeader className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-[16px] font-bold">Executive Committee</h3>
                <p className="text-[12px] text-[var(--kante-ink-muted)]">AY 2026-2027 · Clearance signers</p>
              </div>
              <KanteAvatarGroup
                max={3}
                items={[
                  { name: 'Mark Lloyd' },
                  { name: 'Kyra Anos' },
                  { name: 'Micko Amolo' },
                  { name: 'Jay Alfeche' },
                  { name: 'Barbie Baldomero' },
                ]}
              />
            </KanteCardHeader>
            <KanteCardBody className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <KanteAvatar name="CIDS Governor" size="md" status="online" />
                <KanteAvatar name="VP Finance" size="md" status="busy" />
                <KanteAvatar name="Audit Lead" size="md" />
              </div>
              <KanteSeparator label="Shortcuts" />
              <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[var(--kante-ink-muted)]">
                <span>Search docs:</span> <KanteKbd keys={['⌘', 'K']} />
                <span>Quick open:</span> <KanteKbd keys={['/']} />
              </div>
            </KanteCardBody>
            <KanteCardFooter className="flex justify-end">
              <KanteButton variant="surface" size="sm">View roster</KanteButton>
            </KanteCardFooter>
          </KanteCard>

          <KanteScrollArea maxHeight={120}>
            <div className="space-y-2 pr-2 text-[12.5px] text-[var(--kante-ink-muted)]">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="flex items-center justify-between border-b border-[var(--kante-divider)] pb-1.5 last:border-0">
                  <span className="font-mono font-bold text-[var(--kante-ink)]">AUDIT-2026-0{i + 1}</span>
                  <span>Paskuhan budget allocation reconciled</span>
                </div>
              ))}
            </div>
          </KanteScrollArea>
        </div>
      }
      code={`<KanteCard elevation="md">
  <KanteCardHeader>Executive Committee</KanteCardHeader>
  <KanteCardBody>
    <KanteAvatarGroup max={3} items={members} />
    <KanteSeparator label="Shortcuts" />
    <KanteKbd keys={['⌘', 'K']} />
  </KanteCardBody>
</KanteCard>`}
      codeLabel="CardAvatarDemo.tsx"
      propsRows={[
        { prop: 'elevation', type: "'flat' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Hard offset shadow depth.' },
        { prop: 'chamfer', type: 'boolean', defaultValue: 'false', description: 'Applies top-right 12px chamfer clip-path.' },
        { prop: 'status', type: "'online' | 'busy' | 'offline'", description: 'Optional square indicator dot on Avatar.' },
        { prop: 'keys', type: 'string[]', description: 'Keycaps rendered inside KanteKbd.' },
      ]}
    />
  );
}

export function FormsDoc() {
  const [notes, setNotes] = useState('Allocated for sound system and lighting deposit.');
  const [pw, setPw] = useState('Kante!2026');

  return (
    <DocShell
      title="Field, Input, Textarea & Password"
      stamps={[{ label: '@base-ui/react/field', tone: 'cobalt' }, { label: 'Single Focus Ring', tone: 'gold' }]}
      summary="Accessible form inputs with single crisp focus ring, prefix/suffix InputGroup addons, character-counted Textarea, and strength-scored PasswordField."
      preview={
        <div className="grid gap-5 sm:grid-cols-2">
          <KanteField label="Official email" required description="Used for Console staff access.">
            <KanteInputGroup prefix={<Mail size={14} />}>
              <KanteInput type="email" placeholder="governor@levelupsids.bond" />
            </KanteInputGroup>
          </KanteField>
          <KanteField label="Event budget" description="Philippine peso total allocation.">
            <KanteInputGroup prefix="₱" suffix="PHP">
              <KanteInput type="number" defaultValue={35000} />
            </KanteInputGroup>
          </KanteField>
          <KanteField label="Password" description="Evaluated locally for entropy.">
            <KantePasswordField value={pw} onChange={(e) => setPw(e.target.value)} showStrength />
          </KanteField>
          <KanteField label="Allocation notes" error={notes.length > 100 ? 'Keep under 100 characters' : undefined}>
            <KanteTextarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={120}
              showCount
              rows={3}
            />
          </KanteField>
        </div>
      }
      code={`<KanteField label="Event budget" required>
  <KanteInputGroup prefix="₱" suffix="PHP">
    <KanteInput type="number" defaultValue={35000} />
  </KanteInputGroup>
</KanteField>
<KantePasswordField showStrength value={pw} onChange={...} />`}
      codeLabel="FormsDemo.tsx"
      propsRows={[
        { prop: 'label / error', type: 'ReactNode', description: 'Accessible Base UI Field label and error wiring.' },
        { prop: 'prefix / suffix', type: 'ReactNode', description: 'Attached leading/trailing InputGroup slots.' },
        { prop: 'showStrength', type: 'boolean', defaultValue: 'false', description: '4-bar entropy meter on PasswordField.' },
        { prop: 'showCount', type: 'boolean', defaultValue: 'false', description: 'Live tabular char counter on Textarea.' },
      ]}
    />
  );
}

export function ChoiceControlsDoc({ reducedMotion }: { reducedMotion: boolean }) {
  const [checks, setChecks] = useState<string[]>(['tuition', 'shirt']);
  const [tier, setTier] = useState('champion');
  const [view, setView] = useState('board');
  const [budget, setBudget] = useState<number | readonly number[]>(65);

  return (
    <DocShell
      title="Checkbox, Radio, Segmented & Slider"
      stamps={[{ label: '@base-ui/react', tone: 'cobalt' }, { label: 'Spatial Spring', tone: 'gold' }]}
      summary="Selection primitives with square Swiss indicators, card-layout RadioGroup, shared-layoutId SegmentedControl, and keyboard-accessible Slider."
      preview={
        <div className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
                CheckboxGroup
              </p>
              <KanteCheckboxGroup value={checks} onValueChange={setChecks}>
                <KanteCheckbox value="tuition" label="1st Sem SIDS Fee" description="₱607.00 required for clearance" />
                <KanteCheckbox value="shirt" label="Intramural T-Shirt" description="₱350.00 special collection" />
                <KanteCheckbox value="sanction" label="Sanction Demerits" indeterminate description="Pending review" />
              </KanteCheckboxGroup>
            </div>
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--kante-ink-muted)]">
                RadioGroup (Cards)
              </p>
              <KanteRadioGroup
                layout="cards"
                value={tier}
                onValueChange={setTier}
                options={[
                  { value: 'starter', label: 'Starter (0%)', description: 'Standard fee assessment' },
                  { value: 'champion', label: 'Champion (100%)', description: 'Full SIDS fee waived' },
                ]}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--kante-divider)] pt-5">
            <KanteSegmentedControl
              value={view}
              onChange={setView}
              reducedMotionOverride={reducedMotion}
              options={[
                { value: 'list', label: 'List' },
                { value: 'board', label: 'Board' },
                { value: 'calendar', label: 'Calendar' },
              ]}
            />
            <div className="w-full max-w-xs">
              <KanteSlider label="Allocation cap" unit="%" value={budget} onValueChange={setBudget} />
            </div>
          </div>
        </div>
      }
      code={`<KanteSegmentedControl
  value={view}
  onChange={setView}
  options={[{ value: 'list', label: 'List' }, { value: 'board', label: 'Board' }]}
/>
<KanteSlider label="Allocation cap" unit="%" value={budget} onValueChange={setBudget} />`}
      codeLabel="ChoiceControlsDemo.tsx"
      propsRows={[
        { prop: 'indeterminate', type: 'boolean', description: 'Shows minus dash for partial selection.' },
        { prop: 'layout', type: "'list' | 'cards'", defaultValue: "'list'", description: 'RadioGroup display framing.' },
        { prop: 'options', type: 'KanteSegmentedOption[]', description: 'Segment items animated with layoutId.' },
        { prop: 'unit', type: 'string', description: 'Suffix appended to Slider numeric readout.' },
      ]}
    />
  );
}

export function ComboboxUploadDoc() {
  const [committees, setCommittees] = useState<string[]>(['logistics']);
  const [files, setFiles] = useState<File[]>([]);

  return (
    <DocShell
      title="Combobox & FileDropzone"
      stamps={[{ label: '@base-ui/react/popover', tone: 'cobalt' }, { label: 'v1.0', tone: 'emerald' }]}
      summary="Type-to-filter multi-select Combobox for large rosters/committees paired with a drag-and-drop FileDropzone for receipts and CSV imports."
      preview={
        <div className="space-y-6">
          <div className="max-w-sm">
            <KanteField label="Assign committees" description="Filter 70+ officers & committees.">
              <KanteCombobox
                values={committees}
                onChange={setCommittees}
                placeholder="Search committee…"
                options={[
                  { value: 'executive', label: 'Executive Committee', sublabel: 'ExCom' },
                  { value: 'logistics', label: 'Logistics Committee', sublabel: '24 members' },
                  { value: 'comms', label: 'Communications Committee', sublabel: '12 members' },
                  { value: 'audit', label: 'Audit & Finance Committee', sublabel: '9 members' },
                  { value: 'tech', label: 'Technical Affairs Committee', sublabel: '15 members' },
                ]}
              />
            </KanteField>
          </div>
          <KanteFileDropzone
            files={files}
            hint="PNG, JPG, PDF, or CSV · Max 10 MB"
            accept="image/*,.pdf,.csv"
            multiple
            onFilesChange={setFiles}
          />
          {files.length > 0 ? (
            <div className="flex items-center gap-2 text-[12.5px] text-[var(--kante-emerald-text)] font-bold">
              <ShieldCheck size={15} aria-hidden="true" />
              Ready to upload {files.length} file{files.length > 1 ? 's' : ''}.
            </div>
          ) : null}
        </div>
      }
      code={`<KanteCombobox values={committees} onChange={setCommittees} options={options} />
<KanteFileDropzone
  files={files}
  accept="image/*,.pdf,.csv"
  onFilesChange={setFiles}
/>`}
      codeLabel="ComboboxUploadDemo.tsx"
      propsRows={[
        { prop: 'options', type: 'KanteComboboxOption[]', description: 'Array of { value, label, meta? } items.' },
        { prop: 'accept', type: 'string', description: 'Native file input accept filter.' },
        { prop: 'multiple', type: 'boolean', defaultValue: 'false', description: 'Allows dropping or picking multiple files.' },
        { prop: 'onFilesChange', type: '(files: File[]) => void', description: 'Invoked when selection updates.' },
      ]}
    />
  );
}
