import type { Transition } from 'motion/react';

/**
 * Kante v0.3.0 Motion Grammar (Spatial vs. Effects split).
 * - Spatial presets use damped mechanical springs for geometry/position shifts.
 * - Effects presets use zero-bounce cubic curves for opacity, color, and overlays.
 */
export const KANTE_MOTION = {
  spatialFast: { type: 'spring' as const, stiffness: 520, damping: 24 },
  spatialDefault: { type: 'spring' as const, stiffness: 460, damping: 32 },
  spatialSlow: { type: 'spring' as const, stiffness: 240, damping: 26 },
  effectsFast: { duration: 0.12, ease: [0.22, 1, 0.36, 1] as const },
  effectsDefault: { duration: 0.18, ease: [0.22, 1, 0.36, 1] as const },
} as const satisfies Record<string, Transition>;

export const KANTE_MOTION_REDUCED: Transition = { duration: 0.01 };

export type KanteMotionPreset = keyof typeof KANTE_MOTION;

export function resolveKanteTransition(
  preset: KanteMotionPreset,
  reduced?: boolean | null,
): Transition {
  return reduced ? KANTE_MOTION_REDUCED : KANTE_MOTION[preset];
}
