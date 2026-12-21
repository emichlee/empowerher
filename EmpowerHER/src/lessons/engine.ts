import { Href, router } from 'expo-router';
import { ComponentType } from 'react';

import type { Beat } from '@/components/TopBar';
import { s } from '@/strings';
import { LESSONS, LessonId, useStore } from '@/store';

// Every lesson runs Watch → Do → Show → Feel, then Lesson done.
// A lesson is a list of screens; each has a beat and (when a beat has several screens) a step.
// URL: /lesson/<id>/<beat>?step=<n>

export const BEAT_KEYS = ['watch', 'do', 'show', 'feel'] as const;
export type BeatKey = (typeof BEAT_KEYS)[number];

export type LessonCtx = {
  id: LessonId;
  beat: Beat;
  step: number;
  /** Extra number for screens used several times in a row (e.g. the meter statement). */
  arg: number;
  /** Go to the next screen (or finish the lesson after the last one). */
  next: () => void;
  /** Go to the previous screen (or the Module 1 page from the first). */
  back: () => void;
  /** Jump to a beat/step inside this lesson (replaces the current screen). */
  jump: (beat: BeatKey, step?: number) => void;
};

export type ScreenDef = { beat: BeatKey; Comp: ComponentType<LessonCtx>; arg?: number };

export const lessonUrl = (id: string, beat: BeatKey | 'done', step = 0): Href =>
  (step ? `/lesson/${id}/${beat}?step=${step}` : `/lesson/${id}/${beat}`) as Href;

export const MODULE_URL = '/module/1' as Href;

/** "Lesson 1.2" for the top bar. */
export const label = (id: LessonId) => s.lesson.label(id);

export function nextLessonId(id: LessonId): LessonId | undefined {
  return LESSONS[LESSONS.indexOf(id) + 1];
}

/** Steps are counted per beat: the 2nd "do" screen is do?step=1. */
export function withSteps(list: ScreenDef[]) {
  const seen: Record<string, number> = {};
  return list.map((d) => {
    const step = seen[d.beat] ?? 0;
    seen[d.beat] = step + 1;
    return { ...d, step };
  });
}

export function makeCtx(id: LessonId, list: ReturnType<typeof withSteps>, index: number): LessonCtx {
  const cur = list[index];
  const finish = () => {
    const st = useStore.getState();
    st.completeLesson(id);
    st.setLastScreen(undefined);
    router.replace(id === LESSONS[LESSONS.length - 1] ? ('/badge/1' as Href) : lessonUrl(id, 'done'));
  };
  return {
    id,
    beat: BEAT_KEYS.indexOf(cur.beat) as Beat,
    step: cur.step,
    arg: cur.arg ?? 0,
    next: () => {
      const n = list[index + 1];
      if (n) router.push(lessonUrl(id, n.beat, n.step));
      else finish();
    },
    back: () => {
      if (router.canGoBack()) return router.back();
      const p = list[index - 1];
      router.replace(p ? lessonUrl(id, p.beat, p.step) : MODULE_URL);
    },
    jump: (beat, step = 0) => router.replace(lessonUrl(id, beat, step)),
  };
}

/** Back to the Module 1 page, removing lesson screens from the history. */
export function toModule() {
  if (router.canDismiss()) router.dismissTo(MODULE_URL);
  else router.replace(MODULE_URL);
}
