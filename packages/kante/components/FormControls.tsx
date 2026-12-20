import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import { useId, useMemo, useRef, useState } from 'react';
import { Checkbox } from '@base-ui/react/checkbox';
import { CheckboxGroup } from '@base-ui/react/checkbox-group';
import { Field } from '@base-ui/react/field';
import { Input } from '@base-ui/react/input';
import { Popover } from '@base-ui/react/popover';
import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import { Slider } from '@base-ui/react/slider';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown, CloudUpload, Eye, EyeOff, FileText, Minus, Search, X } from 'lucide-react';
import { cn } from '../utils';
import { resolveKanteTransition } from '../motion';

export interface KanteFieldProps {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export function KanteField({
  label,
  description,
  error,
  required,
  children,
  className,
}: KanteFieldProps) {
  return (
    <Field.Root data-slot="kante-field" invalid={Boolean(error)} className={cn('space-y-1.5', className)}>
      {label ? (
        <Field.Label className="block text-[12.5px] font-bold leading-snug text-[var(--kante-ink)]">
          {label}
          {required ? (
            <span className="ml-1 text-[var(--kante-crimson-text)]" aria-hidden="true">
              *
            </span>
          ) : null}
        </Field.Label>
      ) : null}
      {children}
      {error ? (
        <Field.Error
          match
          role="alert"
          className="block text-[11.5px] font-semibold text-[var(--kante-crimson-text)]"
        >
          {error}
        </Field.Error>
      ) : description ? (
        <Field.Description className="block text-[11.5px] leading-snug text-[var(--kante-ink-muted)]">
          {description}
        </Field.Description>
      ) : null}
    </Field.Root>
  );
}

export interface KanteInputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export function KanteInput({ invalid, className, ...props }: KanteInputProps) {
  return (
    <Input
      data-slot="kante-input"
      aria-invalid={invalid || undefined}
      className={cn(
        'kante-input min-h-[42px] sm:min-h-[40px]',
        invalid && 'border-[#E11D48] bg-[color-mix(in_srgb,var(--kante-crimson)_8%,var(--kante-surface))]',
        className,
      )}
      {...props}
    />
  );
}

export interface KanteInputGroupProps {
  prefix?: ReactNode;
  suffix?: ReactNode;
  invalid?: boolean;
  className?: string;
  children: ReactNode;
}

export function KanteInputGroup({
  prefix,
  suffix,
  invalid,
  className,
  children,
}: KanteInputGroupProps) {
  return (
    <div
      data-slot="kante-input-group"
      className={cn(
        'flex min-h-[42px] w-full items-stretch overflow-hidden rounded-[8px] border-[1.5px] bg-[var(--kante-surface)] transition-[box-shadow] duration-140 focus-within:shadow-[0_0_0_3px_var(--kante-accent-ring,var(--kante-gold))] sm:min-h-[40px]',
        invalid ? 'border-[#E11D48]' : 'border-[var(--kante-border)]',
        className,
      )}
    >
      {prefix ? (
        <span className="inline-flex shrink-0 items-center border-r border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] px-3 font-mono text-[12px] font-bold text-[var(--kante-ink-muted)]">
          {prefix}
        </span>
      ) : null}
      <div className="flex min-w-0 flex-1 items-center [&>input]:h-full [&>input]:w-full [&>input]:border-0 [&>input]:bg-transparent [&>input]:px-3 [&>input]:py-2 [&>input]:text-[13.5px] [&>input]:text-[var(--kante-ink)] [&>input]:shadow-none [&>input]:outline-none">
        {children}
      </div>
      {suffix ? (
        <span className="inline-flex shrink-0 items-center border-l border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] px-3 font-mono text-[12px] font-bold text-[var(--kante-ink-muted)]">
          {suffix}
        </span>
      ) : null}
    </div>
  );
}

export interface KanteTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
  showCount?: boolean;
}

export function KanteTextarea({
  invalid,
  showCount = false,
  maxLength,
  value,
  defaultValue,
  onChange,
  className,
  ...props
}: KanteTextareaProps) {
  const [internalLen, setInternalLen] = useState(
    typeof defaultValue === 'string' ? defaultValue.length : 0,
  );
  const currentLen = typeof value === 'string' ? value.length : internalLen;

  return (
    <div data-slot="kante-textarea" className="space-y-1">
      <textarea
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        aria-invalid={invalid || undefined}
        onChange={(e) => {
          setInternalLen(e.target.value.length);
          onChange?.(e);
        }}
        className={cn(
          'kante-input min-h-[88px] resize-y text-[13.5px]',
          invalid && 'border-[#E11D48] bg-[color-mix(in_srgb,var(--kante-crimson)_8%,var(--kante-surface))]',
          className,
        )}
        {...props}
      />
      {showCount ? (
        <p className="text-right font-mono text-[10.5px] tabular-nums text-[var(--kante-ink-muted)]">
          {currentLen}
          {maxLength ? ` / ${maxLength}` : ' chars'}
        </p>
      ) : null}
    </div>
  );
}

export interface KantePasswordFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  showStrength?: boolean;
  invalid?: boolean;
}

function getPasswordStrength(pw: string): { score: number; label: string; color: string } {
  if (!pw) return { score: 0, label: 'Enter password', color: 'bg-[var(--kante-divider)]' };
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 10) score += 1;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-[#9F1239]' };
  if (score === 2) return { score: 2, label: 'Fair', color: 'bg-[#EA580C]' };
  if (score === 3) return { score: 3, label: 'Good', color: 'bg-[#2563EB]' };
  return { score: 4, label: 'Strong', color: 'bg-[#047857]' };
}

export function KantePasswordField({
  showStrength = false,
  invalid,
  value,
  onChange,
  className,
  ...props
}: KantePasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const [innerValue, setInnerValue] = useState('');
  const current = typeof value === 'string' ? value : innerValue;
  const strength = getPasswordStrength(current);

  return (
    <div data-slot="kante-password-field" className="space-y-2">
      <div className="relative">
        <Input
          type={visible ? 'text' : 'password'}
          value={value}
          aria-invalid={invalid || undefined}
          onChange={(e) => {
            setInnerValue(e.target.value);
            onChange?.(e);
          }}
          className={cn(
            'kante-input min-h-[42px] pr-12 sm:min-h-[40px]',
            invalid && 'border-[#E11D48]',
            className,
          )}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[6px] text-[var(--kante-ink-muted)] hover:bg-[var(--kante-surface-subtle)] hover:text-[var(--kante-ink)] cursor-pointer"
        >
          {visible ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
        </button>
      </div>

      {showStrength ? (
        <div className="space-y-1">
          <div className="grid grid-cols-4 gap-1">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={cn(
                  'h-1.5 rounded-[2px] border border-[var(--kante-border)] transition-colors',
                  step <= strength.score ? strength.color : 'bg-[var(--kante-surface-subtle)]',
                )}
              />
            ))}
          </div>
          <p className="font-mono text-[10.5px] font-semibold text-[var(--kante-ink-muted)]">
            Strength: <span className="text-[var(--kante-ink)]">{strength.label}</span>
          </p>
        </div>
      ) : null}
    </div>
  );
}

export interface KanteCheckboxProps {
  id?: string;
  label: ReactNode;
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  value?: string;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

export function KanteCheckbox({
  id,
  label,
  description,
  checked,
  defaultChecked,
  indeterminate,
  disabled,
  value,
  onCheckedChange,
  className,
}: KanteCheckboxProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;

  return (
    <div data-slot="kante-checkbox" className={cn('flex items-start gap-2.5', className)}>
      <Checkbox.Root
        id={fieldId}
        name={fieldId}
        value={value}
        checked={checked}
        defaultChecked={defaultChecked}
        indeterminate={indeterminate}
        disabled={disabled}
        onCheckedChange={(next) => onCheckedChange?.(Boolean(next))}
        className="mt-0.5 inline-flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[4px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)] text-[var(--kante-accent-fg)] transition-colors data-[checked]:border-[#121826] data-[checked]:bg-[var(--kante-accent)] data-[indeterminate]:border-[#121826] data-[indeterminate]:bg-[var(--kante-accent)] disabled:opacity-45 cursor-pointer"
      >
        <Checkbox.Indicator className="inline-flex items-center justify-center">
          {indeterminate ? (
            <Minus size={13} strokeWidth={3} aria-hidden="true" />
          ) : (
            <Check size={13} strokeWidth={3} aria-hidden="true" />
          )}
        </Checkbox.Indicator>
      </Checkbox.Root>
      <div className="min-w-0">
        <label
          htmlFor={fieldId}
          className={cn(
            'block text-[13px] font-semibold leading-snug text-[var(--kante-ink)]',
            !disabled && 'cursor-pointer',
          )}
        >
          {label}
        </label>
        {description ? (
          <p className="mt-0.5 text-[11.5px] leading-snug text-[var(--kante-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export interface KanteCheckboxGroupProps {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  allValues?: string[];
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}

export function KanteCheckboxGroup({
  value,
  defaultValue,
  onValueChange,
  allValues,
  disabled,
  children,
  className,
}: KanteCheckboxGroupProps) {
  return (
    <CheckboxGroup
      data-slot="kante-checkbox-group"
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      allValues={allValues}
      disabled={disabled}
      className={cn('space-y-2.5', className)}
    >
      {children}
    </CheckboxGroup>
  );
}

export interface KanteRadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface KanteRadioGroupProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: KanteRadioOption[];
  layout?: 'list' | 'cards';
  ariaLabel?: string;
  className?: string;
}

export function KanteRadioGroup({
  value,
  defaultValue,
  onValueChange,
  options,
  layout = 'list',
  ariaLabel,
  className,
}: KanteRadioGroupProps) {
  return (
    <RadioGroup
      data-slot="kante-radio-group"
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(String(next))}
      aria-label={ariaLabel}
      className={cn(
        layout === 'cards' ? 'grid grid-cols-1 gap-2.5 sm:grid-cols-2' : 'space-y-2.5',
        className,
      )}
    >
      {options.map((opt) => (
        <label
          key={opt.value}
          className={cn(
            'flex items-start gap-2.5 cursor-pointer',
            layout === 'cards' &&
              'rounded-[8px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)] p-3 transition-colors has-[:checked]:bg-[color-mix(in_srgb,var(--kante-accent)_14%,var(--kante-surface))] has-[:checked]:shadow-[var(--kante-shadow-sm)]',
            opt.disabled && 'opacity-45 cursor-not-allowed',
          )}
        >
          <Radio.Root
            value={opt.value}
            disabled={opt.disabled}
            className="mt-0.5 inline-flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[4px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)] data-[checked]:border-[#121826] data-[checked]:bg-[var(--kante-accent)]"
          >
            <Radio.Indicator className="h-[8px] w-[8px] rounded-[1px] bg-[#121826]" />
          </Radio.Root>
          <span className="min-w-0">
            <span className="block text-[13px] font-bold leading-snug text-[var(--kante-ink)]">
              {opt.label}
            </span>
            {opt.description ? (
              <span className="mt-0.5 block text-[11.5px] leading-snug text-[var(--kante-ink-muted)]">
                {opt.description}
              </span>
            ) : null}
          </span>
        </label>
      ))}
    </RadioGroup>
  );
}

export interface KanteSegmentedOption {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
}

export interface KanteSegmentedControlProps {
  options: KanteSegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
  full?: boolean;
  reducedMotionOverride?: boolean;
  className?: string;
}

export function KanteSegmentedControl({
  options,
  value,
  onChange,
  ariaLabel = 'Segmented options',
  full = false,
  reducedMotionOverride,
  className,
}: KanteSegmentedControlProps) {
  const id = useId();
  const sysReduced = useReducedMotion();
  const reduced = reducedMotionOverride ?? sysReduced;

  return (
    <LayoutGroup id={`kante-seg-${id}`}>
      <div
        data-slot="kante-segmented"
        role="radiogroup"
        aria-label={ariaLabel}
        className={cn(
          'inline-flex flex-wrap items-center gap-1 rounded-[10px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] p-1',
          full && 'flex w-full',
          className,
        )}
      >
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(opt.value)}
              className={cn(
                'relative inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-[6px] px-3 py-1.5 font-mono text-[12px] font-bold transition-colors cursor-pointer',
                full && 'flex-1',
                active
                  ? 'text-[var(--kante-accent-fg)]'
                  : 'text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)]',
              )}
            >
              {active ? (
                <motion.span
                  layoutId="kante-seg-active"
                  aria-hidden="true"
                  transition={resolveKanteTransition('spatialFast', reduced)}
                  className="absolute inset-0 rounded-[6px] border-[1.5px] border-[#121826] bg-[var(--kante-accent)] shadow-[1px_1px_0_var(--kante-shadow)]"
                />
              ) : null}
              {opt.icon ? <span className="relative z-10">{opt.icon}</span> : null}
              <span className="relative z-10 whitespace-nowrap">{opt.label}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

export interface KanteSliderProps {
  label?: string;
  value?: number | readonly number[];
  defaultValue?: number | readonly number[];
  onValueChange?: (value: number | readonly number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
  className?: string;
}

export function KanteSlider({
  label,
  value,
  defaultValue = 40,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  disabled = false,
  className,
}: KanteSliderProps) {
  const isRange = Array.isArray(value ?? defaultValue);
  return (
    <Slider.Root
      data-slot="kante-slider"
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      className={cn('w-full space-y-2', disabled && 'opacity-50', className)}
    >
      {label ? (
        <div className="flex items-center justify-between gap-2 text-[12.5px]">
          <Slider.Label className="font-bold text-[var(--kante-ink)]">{label}</Slider.Label>
          <Slider.Value className="font-mono text-[12px] font-bold tabular-nums text-[var(--kante-ink)]">
            {(formattedValues) =>
              formattedValues.map((v) => `${v}${unit}`).join(' – ')
            }
          </Slider.Value>
        </div>
      ) : null}
      <Slider.Control className="relative flex h-8 w-full touch-none select-none items-center cursor-pointer">
        <Slider.Track className="relative h-2.5 w-full overflow-hidden rounded-[4px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface-subtle)]">
          <Slider.Indicator className="h-full bg-[var(--kante-accent)]" />
        </Slider.Track>
        {isRange ? (
          <>
            <Slider.Thumb
              index={0}
              className="block h-5 w-5 rounded-[4px] border-[1.5px] border-[#121826] bg-[var(--kante-surface)] shadow-[2px_2px_0_var(--kante-shadow)] focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--kante-accent-ring,var(--kante-gold))]"
            />
            <Slider.Thumb
              index={1}
              className="block h-5 w-5 rounded-[4px] border-[1.5px] border-[#121826] bg-[var(--kante-surface)] shadow-[2px_2px_0_var(--kante-shadow)] focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--kante-accent-ring,var(--kante-gold))]"
            />
          </>
        ) : (
          <Slider.Thumb className="block h-5 w-5 rounded-[4px] border-[1.5px] border-[#121826] bg-[var(--kante-surface)] shadow-[2px_2px_0_var(--kante-shadow)] focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--kante-accent-ring,var(--kante-gold))]" />
        )}
      </Slider.Control>
    </Slider.Root>
  );
}

export interface KanteComboboxOption {
  value: string;
  label: string;
  sublabel?: string;
}

export interface KanteComboboxProps {
  options: KanteComboboxOption[];
  values: string[];
  onChange: (next: string[]) => void;
  multiple?: boolean;
  placeholder?: string;
  emptyText?: string;
  className?: string;
}

export function KanteCombobox({
  options,
  values,
  onChange,
  multiple = true,
  placeholder = 'Select or search…',
  emptyText = 'No matches found.',
  className,
}: KanteComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) || (opt.sublabel?.toLowerCase().includes(q) ?? false),
    );
  }, [options, query]);

  const toggle = (val: string) => {
    if (!multiple) {
      onChange([val]);
      setOpen(false);
      setQuery('');
      return;
    }
    onChange(values.includes(val) ? values.filter((v) => v !== val) : [...values, val]);
  };

  return (
    <div data-slot="kante-combobox" className={cn('w-full', className)}>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger
          type="button"
          className="flex min-h-[42px] w-full flex-wrap items-center justify-between gap-2 rounded-[8px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)] px-2.5 py-1.5 text-left cursor-pointer focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--kante-accent-ring,var(--kante-gold))]"
        >
          <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
            {values.length === 0 ? (
              <span className="px-1 text-[13.5px] text-[var(--kante-ink-muted)]">{placeholder}</span>
            ) : (
              values.map((val) => {
                const meta = options.find((o) => o.value === val);
                return (
                  <span
                    key={val}
                    className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--kante-border)] bg-[var(--kante-surface-subtle)] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[var(--kante-ink)]"
                  >
                    <span>{meta?.label ?? val}</span>
                    {multiple ? (
                      <span
                        role="button"
                        tabIndex={0}
                        aria-label={`Remove ${meta?.label ?? val}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onChange(values.filter((v) => v !== val));
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.stopPropagation();
                            onChange(values.filter((v) => v !== val));
                          }
                        }}
                        className="inline-flex hover:text-[var(--kante-crimson-text)]"
                      >
                        <X size={11} aria-hidden="true" />
                      </span>
                    ) : null}
                  </span>
                );
              })
            )}
          </span>
          <ChevronDown size={15} className="shrink-0 text-[var(--kante-ink-muted)]" aria-hidden="true" />
        </Popover.Trigger>

        <Popover.Portal>
          <Popover.Positioner sideOffset={6} align="start" className="z-[90]">
            <Popover.Popup className="kante-modal-popup w-[min(92vw,340px)] overflow-hidden">
              <div className="flex items-center gap-2 border-b border-[var(--kante-divider)] bg-[var(--kante-surface-subtle)] px-3 py-2">
                <Search size={14} className="shrink-0 text-[var(--kante-ink-muted)]" aria-hidden="true" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter options…"
                  className="w-full bg-transparent text-[13px] text-[var(--kante-ink)] outline-none placeholder:text-[var(--kante-ink-muted)]"
                />
              </div>
              <div className="max-h-[240px] divide-y divide-[var(--kante-divider)] overflow-y-auto kante-scrollbar">
                {filtered.length === 0 ? (
                  <p className="px-3 py-5 text-center text-[12.5px] text-[var(--kante-ink-muted)]">
                    {emptyText}
                  </p>
                ) : (
                  filtered.map((opt) => {
                    const selected = values.includes(opt.value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => toggle(opt.value)}
                        className={cn(
                          'flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors cursor-pointer',
                          selected
                            ? 'bg-[color-mix(in_srgb,var(--kante-accent)_18%,var(--kante-surface))]'
                            : 'hover:bg-[var(--kante-surface-subtle)]',
                        )}
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-[13px] font-semibold text-[var(--kante-ink)]">
                            {opt.label}
                          </span>
                          {opt.sublabel ? (
                            <span className="block truncate font-mono text-[10.5px] text-[var(--kante-ink-muted)]">
                              {opt.sublabel}
                            </span>
                          ) : null}
                        </span>
                        {selected ? (
                          <Check size={14} className="shrink-0 text-[var(--kante-ink)]" aria-hidden="true" />
                        ) : null}
                      </button>
                    );
                  })
                )}
              </div>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}

export interface KanteFileDropzoneProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  hint?: string;
  disabled?: boolean;
  className?: string;
}

export function KanteFileDropzone({
  files,
  onFilesChange,
  accept = '.pdf,.png,.jpg,.jpeg,.xlsx,.csv',
  multiple = true,
  hint = 'PDF, PNG, JPG, XLSX, or CSV',
  disabled = false,
  className,
}: KanteFileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);

  const addFiles = (list: FileList | null) => {
    if (!list?.length) return;
    const incoming = Array.from(list);
    onFilesChange(multiple ? [...files, ...incoming] : [incoming[0]]);
  };

  return (
    <div data-slot="kante-dropzone" className={cn('space-y-2.5', className)}>
      <div
        onDragOver={(e) => {
          if (disabled) return;
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (!disabled) addFiles(e.dataTransfer.files);
        }}
        className={cn(
          'flex flex-col items-center justify-center rounded-[10px] border-2 border-dashed border-[var(--kante-border)] px-4 py-7 text-center transition-colors',
          dragging
            ? 'bg-[color-mix(in_srgb,var(--kante-accent)_16%,var(--kante-surface))]'
            : 'bg-[var(--kante-surface-subtle)]',
          disabled && 'opacity-50 pointer-events-none',
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="sr-only"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <span className="kante-chamfer mb-3 inline-flex h-11 w-11 items-center justify-center rounded-[6px] border-[1.5px] border-[#121826] bg-[var(--kante-accent)] text-[var(--kante-accent-fg)] shadow-[var(--kante-shadow-sm)]">
          <CloudUpload size={20} aria-hidden="true" />
        </span>
        <p className="text-[13.5px] font-bold text-[var(--kante-ink)]">
          Drop files here or{' '}
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="underline decoration-[#2563EB] decoration-2 underline-offset-2 text-[var(--kante-cobalt-text)] cursor-pointer"
          >
            browse device
          </button>
        </p>
        <p className="mt-1 font-mono text-[11px] text-[var(--kante-ink-muted)]">{hint}</p>
      </div>

      {files.length > 0 ? (
        <ul className="m-0 list-none space-y-1.5 p-0">
          {files.map((file, idx) => (
            <li
              key={`${file.name}-${idx}`}
              className="flex items-center justify-between gap-2 rounded-[8px] border-[1.5px] border-[var(--kante-border)] bg-[var(--kante-surface)] px-3 py-2 text-[12.5px]"
            >
              <span className="inline-flex min-w-0 items-center gap-2">
                <FileText size={14} className="shrink-0 text-[var(--kante-cobalt-text)]" aria-hidden="true" />
                <span className="truncate font-mono font-semibold text-[var(--kante-ink)]">
                  {file.name}
                </span>
                <span className="shrink-0 font-mono text-[10.5px] text-[var(--kante-ink-muted)]">
                  {Math.max(1, Math.round(file.size / 1024))} KB
                </span>
              </span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => onFilesChange(files.filter((_, i) => i !== idx))}
                className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] border border-[var(--kante-divider)] text-[var(--kante-ink-muted)] hover:border-[#9F1239] hover:text-[var(--kante-crimson-text)] cursor-pointer"
              >
                <X size={13} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
