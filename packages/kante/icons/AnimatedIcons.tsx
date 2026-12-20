import type { ComponentType } from 'react';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../utils';
import { resolveKanteTransition } from '../motion';

export interface KanteAnimatedIconProps {
  size?: number;
  className?: string;
  animate?: boolean;
  reducedMotionOverride?: boolean;
}

function useIconActive(controlled?: boolean, reducedOverride?: boolean) {
  const [hovered, setHovered] = useState(false);
  const sysReduced = useReducedMotion();
  const reduced = Boolean(reducedOverride ?? sysReduced);
  const active = Boolean(controlled ?? hovered) && !reduced;
  return {
    active,
    reduced,
    handlers: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
    },
  };
}

function IconSvg({
  size = 20,
  className,
  children,
  handlers,
}: {
  size?: number;
  className?: string;
  children: React.ReactNode;
  handlers: { onMouseEnter: () => void; onMouseLeave: () => void };
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('inline-block shrink-0 overflow-visible', className)}
      {...handlers}
    >
      {children}
    </svg>
  );
}

export function KanteIconCheck({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <motion.path
        d="M4 12.5 9.5 18 20 6.5"
        animate={active ? { pathLength: [0.2, 1], scale: [0.95, 1.05, 1] } : { pathLength: 1, scale: 1 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      />
    </IconSvg>
  );
}

export function KanteIconCopy({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <motion.rect
        x="9"
        y="9"
        width="11"
        height="11"
        rx="2"
        animate={active ? { x: 1.5, y: 1.5 } : { x: 0, y: 0 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      />
      <motion.path
        d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
        animate={active ? { x: -1, y: -1 } : { x: 0, y: 0 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      />
    </IconSvg>
  );
}

export function KanteIconBell({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <motion.g
        style={{ originX: '12px', originY: '3px' }}
        animate={active ? { rotate: [0, 14, -12, 8, -4, 0] } : { rotate: 0 }}
        transition={{ duration: reduced ? 0.01 : 0.55 }}
      >
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </motion.g>
    </IconSvg>
  );
}

export function KanteIconRefresh({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <motion.g
        style={{ originX: '12px', originY: '12px' }}
        animate={active ? { rotate: 180 } : { rotate: 0 }}
        transition={resolveKanteTransition('spatialDefault', reduced)}
      >
        <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
        <path d="M3 21v-5h5" />
      </motion.g>
    </IconSvg>
  );
}

export function KanteIconSunMoon({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <motion.g
        style={{ originX: '12px', originY: '12px' }}
        animate={active ? { rotate: 45, scale: 1.08 } : { rotate: 0, scale: 1 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
      </motion.g>
    </IconSvg>
  );
}

export function KanteIconLock({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <motion.path
        d="M8 11V7a4 4 0 0 1 8 0v4"
        animate={active ? { y: -2.2 } : { y: 0 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      />
    </IconSvg>
  );
}

export function KanteIconTrash({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <motion.g
        style={{ originX: '12px', originY: '6px' }}
        animate={active ? { y: -1.6, rotate: -6 } : { y: 0, rotate: 0 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      >
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
      </motion.g>
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6M14 11v6" />
    </IconSvg>
  );
}

export function KanteIconSend({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <motion.g
        animate={active ? { x: 2.2, y: -2.2 } : { x: 0, y: 0 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      >
        <path d="M22 2 11 13" />
        <path d="M22 2 15 22l-4-9-9-4Z" />
      </motion.g>
    </IconSvg>
  );
}

export function KanteIconSearch({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <motion.g
        style={{ originX: '11px', originY: '11px' }}
        animate={active ? { scale: 1.08, x: -1, y: -1 } : { scale: 1, x: 0, y: 0 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.8-3.8" />
      </motion.g>
    </IconSvg>
  );
}

export function KanteIconSparkles({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <motion.path
        d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"
        style={{ originX: '12px', originY: '10px' }}
        animate={active ? { scale: [1, 1.18, 1], rotate: [0, 12, 0] } : { scale: 1, rotate: 0 }}
        transition={{ duration: reduced ? 0.01 : 0.45 }}
      />
      <motion.path
        d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8Z"
        animate={active ? { opacity: [1, 0.35, 1] } : { opacity: 1 }}
        transition={{ duration: reduced ? 0.01 : 0.45 }}
      />
    </IconSvg>
  );
}

export function KanteIconUpload({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <motion.g
        animate={active ? { y: -2.8 } : { y: 0 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      >
        <path d="m17 8-5-5-5 5" />
        <path d="M12 3v12" />
      </motion.g>
    </IconSvg>
  );
}

export function KanteIconDownload({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <motion.g
        animate={active ? { y: 2.6 } : { y: 0 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      >
        <path d="m7 10 5 5 5-5" />
        <path d="M12 15V3" />
      </motion.g>
    </IconSvg>
  );
}

export function KanteIconChevron({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <motion.path
        d="m6 9 6 6 6-6"
        style={{ originX: 0.5, originY: 0.5 }}
        animate={active ? { rotate: 180 } : { rotate: 0 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      />
    </IconSvg>
  );
}

export function KanteIconPlusMinus({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <path d="M5 12h14" />
      <motion.path
        d="M12 5v14"
        style={{ originX: '12px', originY: '12px' }}
        animate={active ? { scaleY: 0, opacity: 0 } : { scaleY: 1, opacity: 1 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      />
    </IconSvg>
  );
}

export function KanteIconBolt({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <motion.path
        d="M13 2 4 14h7l-1 8 10-12h-7l1-8Z"
        style={{ originX: '12px', originY: '12px' }}
        animate={active ? { scale: [1, 1.15, 1], fill: 'var(--kante-accent)' } : { scale: 1, fill: 'rgba(0,0,0,0)' }}
        transition={{ duration: reduced ? 0.01 : 0.35 }}
      />
    </IconSvg>
  );
}

export function KanteIconShield({ size, className, animate, reducedMotionOverride }: KanteAnimatedIconProps) {
  const { active, reduced, handlers } = useIconActive(animate, reducedMotionOverride);
  return (
    <IconSvg size={size} className={className} handlers={handlers}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <motion.path
        d="m9 12 2 2 4-4"
        animate={active ? { pathLength: [0.1, 1] } : { pathLength: 1 }}
        transition={resolveKanteTransition('spatialFast', reduced)}
      />
    </IconSvg>
  );
}

export interface KanteAnimatedIconMeta {
  name: string;
  label: string;
  trigger: string;
  Component: ComponentType<KanteAnimatedIconProps>;
}

export const KANTE_ANIMATED_ICON_CATALOG: KanteAnimatedIconMeta[] = [
  { name: 'KanteIconCheck', label: 'Check', trigger: 'Draw stroke', Component: KanteIconCheck },
  { name: 'KanteIconCopy', label: 'Copy', trigger: 'Layer slide', Component: KanteIconCopy },
  { name: 'KanteIconBell', label: 'Bell', trigger: 'Pendulum ring', Component: KanteIconBell },
  { name: 'KanteIconRefresh', label: 'Refresh', trigger: '180° snap', Component: KanteIconRefresh },
  { name: 'KanteIconSunMoon', label: 'Sun / Theme', trigger: '45° tilt', Component: KanteIconSunMoon },
  { name: 'KanteIconLock', label: 'Lock', trigger: 'Shackle lift', Component: KanteIconLock },
  { name: 'KanteIconTrash', label: 'Trash', trigger: 'Lid pop', Component: KanteIconTrash },
  { name: 'KanteIconSend', label: 'Send', trigger: 'Diagonal launch', Component: KanteIconSend },
  { name: 'KanteIconSearch', label: 'Search', trigger: 'Lens zoom', Component: KanteIconSearch },
  { name: 'KanteIconSparkles', label: 'Sparkles', trigger: 'Pulse & blink', Component: KanteIconSparkles },
  { name: 'KanteIconUpload', label: 'Upload', trigger: 'Arrow rise', Component: KanteIconUpload },
  { name: 'KanteIconDownload', label: 'Download', trigger: 'Arrow drop', Component: KanteIconDownload },
  { name: 'KanteIconChevron', label: 'Chevron', trigger: '180° flip', Component: KanteIconChevron },
  { name: 'KanteIconPlusMinus', label: 'Plus / Minus', trigger: 'Collapse stem', Component: KanteIconPlusMinus },
  { name: 'KanteIconBolt', label: 'Bolt', trigger: 'Accent fill', Component: KanteIconBolt },
  { name: 'KanteIconShield', label: 'Shield', trigger: 'Check verify', Component: KanteIconShield },
];
