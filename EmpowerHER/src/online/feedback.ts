import type { IconName } from '@/components/Icon';
import type { FaceLevel } from '@/components/Face';

// The feedback form after the course (user decision, 23 December 2026). Every question can be skipped.
// Keep the ids in step with server/src/index.js.
export const WHY = [
  ['new', 'bulb'],
  ['use', 'hand'],
  ['brave', 'heart'],
  ['easy', 'smile'],
] as const satisfies readonly (readonly [string, IconName])[];
export const BETTER = [
  ['words', 'chat'],
  ['short', 'clock'],
  ['examples', 'list'],
  ['language', 'globe'],
  ['phone', 'phone'],
  ['nothing', 'check'],
] as const satisfies readonly (readonly [string, IconName])[];
export const CONFIDENT = ['no', 'little', 'lot'] as const;

export type Feedback = {
  course?: FaceLevel;
  helped?: number[];
  why?: (typeof WHY)[number][0][];
  whyText?: string;
  better?: (typeof BETTER)[number][0][];
  betterText?: string;
  confident?: (typeof CONFIDENT)[number];
};
export const MAX_WORDS = 300;

/** Did she answer anything at all? An empty form is not sent. */
export const answered = (f: Feedback) => Object.values(f).some((v) => (Array.isArray(v) || typeof v === 'string' ? v.length > 0 : v !== undefined));
