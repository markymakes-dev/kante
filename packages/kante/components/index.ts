export {
  KANTE_MOTION,
  KANTE_MOTION_REDUCED,
  resolveKanteTransition,
  type KanteMotionPreset,
} from '../motion';
export { KanteAlert, type KanteAlertProps, type KanteAlertTone } from './Alert';
export { KanteDatePicker, type KanteDatePickerProps } from './DatePicker';
export { KanteEmptyState, type KanteEmptyStateProps } from './EmptyState';
export { KanteMeter, type KanteMeterProps, type KanteMeterSegment } from './Meter';
export {
  KanteAppBar,
  KanteFloatingDock,
  KanteRailNav,
  type KanteAppBarProps,
  type KanteFloatingDockProps,
  type KanteNavItem,
  type KanteRailNavProps,
} from './Navigation';
export { KanteNumberField, type KanteNumberFieldProps } from './NumberField';
export { KantePinOtp, type KantePinOtpProps } from './PinOtp';
export { KanteSelect, type KanteSelectOption, type KanteSelectProps } from './Select';
export { KanteSheet, type KanteSheetProps } from './Sheet';
export {
  KANTE_PIP_BG,
  KanteStamp,
  KanteSwatchLabel,
  normalizeKanteTone,
  type KanteStampProps,
  type KanteStampVariant,
  type KanteSwatchLabelProps,
  type KanteTone,
} from './Stamp';
export { KanteStepper, type KanteStepItem, type KanteStepperProps } from './Stepper';
export { KanteTimePicker, type KanteTimePickerProps } from './TimePicker';
export { KanteToggle, type KanteToggleProps } from './Toggle';

// Wave 1 — Core Primitives, Forms, Disclosure, Overlays & Toast
export * from './Primitives';
export * from './FormControls';
export * from './Disclosure';
export * from './Overlays';
export * from './Toast';

// Wave 2 — Progress, Loaders & Wayfinding
export * from './Progress';
export * from './Wayfinding';

// Wave 3 — Data Workspace
export * from './DataWorkspace';

// v3.0.0 — Dual Showcase Primitives (Hardware HUD + Riso Print)
export * from './HardwareHud';
export * from './RisoExpressive';

// v3.1.0 — Branded LevelUpSIDS Hardware Modules
export * from './KanteModules';

// v3.2.0 — Kante Fusion (80/15/5 Blend + Dock Deliberation)
export * from './KanteFusion';
