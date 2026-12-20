import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '../utils';
import { resolveKanteTransition } from '../motion';

export interface KantePinOtpProps {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  onComplete?: (next: string) => void;
  length?: number;
  mode?: 'numeric' | 'alphanumeric';
  masked?: boolean;
  disabled?: boolean;
  error?: boolean;
  showToggle?: boolean;
  onToggleMasked?: () => void;
  reducedMotionOverride?: boolean;
  className?: string;
}

export const KantePinOtp: React.FC<KantePinOtpProps> = ({
  id,
  label,
  value,
  onChange,
  onComplete,
  length = 4,
  mode = 'numeric',
  masked = false,
  disabled = false,
  error = false,
  showToggle = false,
  onToggleMasked,
  reducedMotionOverride,
  className,
}) => {
  const sysReduced = useReducedMotion();
  const reducedMotion = reducedMotionOverride ?? sysReduced;
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [popPulse, setPopPulse] = useState<{ index: number; tick: number } | null>(null);

  const sanitize = (raw: string) =>
    mode === 'numeric'
      ? raw.replace(/\D/g, '')
      : raw.toUpperCase().replace(/[^A-Z0-9]/g, '');

  const chars = sanitize(value).slice(0, length);
  const isComplete = chars.length === length;

  const commit = (nextRaw: string, focusIndex?: number, popIndex?: number) => {
    const cleaned = sanitize(nextRaw).slice(0, length);
    onChange(cleaned);
    if (!reducedMotion && typeof popIndex === 'number') {
      setPopPulse((prev) => ({ index: popIndex, tick: (prev?.tick ?? 0) + 1 }));
    }
    if (typeof focusIndex === 'number') {
      const clamped = Math.max(0, Math.min(length - 1, focusIndex));
      requestAnimationFrame(() => inputRefs.current[clamped]?.focus());
    }
    if (cleaned.length === length && cleaned !== chars) {
      onComplete?.(cleaned);
    }
  };

  const handleChange = (index: number, raw: string) => {
    const clean = sanitize(raw);
    const arr = Array.from({ length }, (_, i) => chars[i] ?? '');
    if (!clean) {
      arr[index] = '';
      commit(arr.join(''));
      return;
    }
    if (clean.length > 1) {
      for (let o = 0; o < clean.length && index + o < length; o++) arr[index + o] = clean[o];
      commit(arr.join(''), Math.min(length - 1, index + clean.length), Math.min(length - 1, index + clean.length - 1));
      return;
    }
    arr[index] = clean;
    commit(arr.join(''), Math.min(length - 1, index + 1), index);
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const arr = Array.from({ length }, (_, i) => chars[i] ?? '');
      if (arr[index]) {
        arr[index] = '';
        commit(arr.join(''), index);
      } else if (index > 0) {
        arr[index - 1] = '';
        commit(arr.join(''), index - 1);
      }
      return;
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (index: number, e: React.ClipboardEvent<HTMLInputElement>) => {
    const clean = sanitize(e.clipboardData.getData('text'));
    if (!clean) return;
    e.preventDefault();
    const arr = Array.from({ length }, (_, i) => chars[i] ?? '');
    const start = clean.length >= length ? 0 : index;
    for (let o = 0; o < clean.length && start + o < length; o++) arr[start + o] = clean[o];
    commit(arr.join(''), Math.min(length - 1, start + clean.length), Math.min(length - 1, start + clean.length - 1));
  };

  return (
    <div data-slot="kante-pin-otp" className={cn('space-y-2', className)}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={`${id}-0`} className="text-[13px] font-semibold text-[var(--kante-ink)]">
          {label}
        </label>
        {showToggle && onToggleMasked ? (
          <button
            type="button"
            onClick={onToggleMasked}
            className="inline-flex items-center gap-1 rounded-[6px] px-1.5 py-0.5 text-[11.5px] font-semibold text-[var(--kante-ink-muted)] hover:text-[var(--kante-ink)] cursor-pointer"
          >
            {masked ? <Eye size={13} aria-hidden="true" /> : <EyeOff size={13} aria-hidden="true" />}
            <span>{masked ? 'Show' : 'Hide'}</span>
          </button>
        ) : null}
      </div>

      <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2 sm:gap-2.5">
        {Array.from({ length }, (_, index) => {
          const ch = chars[index] ?? '';
          const shouldPop = popPulse?.index === index;
          return (
            <React.Fragment key={index}>
              {length === 6 && index === 3 ? (
                <span aria-hidden="true" className="px-0.5 font-mono text-[18px] font-bold text-[var(--kante-gold)]">
                  —
                </span>
              ) : null}
              <motion.div
                animate={shouldPop && !reducedMotion ? { scale: [1, 1.07, 1] } : { scale: 1 }}
                transition={resolveKanteTransition('spatialFast', reducedMotion)}
              >
                <input
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  id={`${id}-${index}`}
                  type={masked ? 'password' : 'text'}
                  inputMode={mode === 'numeric' ? 'numeric' : 'text'}
                  autoComplete={index === 0 ? 'one-time-code' : 'off'}
                  maxLength={length}
                  disabled={disabled}
                  aria-label={`${label} character ${index + 1} of ${length}`}
                  aria-invalid={error || undefined}
                  value={ch}
                  data-filled={ch ? 'true' : 'false'}
                  data-complete={isComplete ? 'true' : 'false'}
                  data-error={error ? 'true' : 'false'}
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={(e) => handlePaste(index, e)}
                  className="kante-pin-cell"
                />
              </motion.div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
