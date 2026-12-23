import { Href, router } from 'expo-router';
import { ComponentType } from 'react';

import type { Beat } from '@/components/TopBar';
import { s } from '@/strings';
import { LESSONS, LessonId, MODULES, moduleOf, ModuleN, useStore } from '@/store';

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

/** Open a lesson. A half-finished lesson opens where she left off. */
export function openLesson(id: LessonId) {
  const { lastScreen } = useStore.getState();
  router.push(lastScreen?.startsWith(`/lesson/${id}/`) ? (lastScreen as Href) : lessonUrl(id, 'watch'));
}

export const moduleUrl = (m: ModuleN) => `/module/${m}` as Href;

/** True for the last lesson of a module (it ends with the module badge). */
export const isLastInModule = (id: LessonId) => {
  const list = MODULES[moduleOf(id)] as readonly LessonId[];
  return list[list.length - 1] === id;
};

/** "Lesson 1.2" for the top bar. */
export const label = (id: LessonId) => s.lesson.label(id);

/** The next lesson in the same module. */
export function nextLessonId(id: LessonId): LessonId | undefined {
  const next = LESSONS[LESSONS.indexOf(id) + 1];
  return next && moduleOf(next) === moduleOf(id) ? next : undefined;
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
    router.replace(isLastInModule(id) ? (`/badge/${moduleOf(id)}` as Href) : lessonUrl(id, 'done'));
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
      router.replace(p ? lessonUrl(id, p.beat, p.step) : moduleUrl(moduleOf(id)));
    },
    jump: (beat, step = 0) => router.replace(lessonUrl(id, beat, step)),
  };
}

/** Back to the lesson's module page, removing lesson screens from the history. */
export function toModule(id: LessonId) {
  const url = moduleUrl(moduleOf(id));
  if (router.canDismiss()) router.dismissTo(url);
  else router.replace(url);
}
