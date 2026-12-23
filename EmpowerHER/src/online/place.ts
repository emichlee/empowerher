import type { FaceLevel } from '@/components/Face';
import { LessonId, LessonProgress, LESSONS, SalesPath, useStore } from '@/store';

import { OnlineData, useOnline } from './store';

// Web test version only: her place in the course, saved with her account so it comes back if her browser is cleared.
// It holds finished lessons, badges and her Module 4 choice. Her face answers are in it only if she agreed to share.
// Never her nickname, recordings, photos, ideas or money numbers.

type Place = {
  lessons: Partial<Record<LessonId, LessonProgress>>;
  badges: string[];
  path?: SalesPath;
  onboarded: boolean;
  share?: boolean;
  started?: 'wait' | 'sent';
  finished?: 'wait' | 'sent';
  feedbackSend?: 'wait' | 'sent';
  study?: Pick<OnlineData, 'code' | 'answers' | 'sent' | 'copied'>;
};

export function makePlace(): Place {
  const st = useStore.getState();
  const on = useOnline.getState();
  const lessons: Place['lessons'] = {};
  for (const id of LESSONS) {
    const { feel, ...rest } = st.lessons[id];
    if (rest.done || rest.beat || rest.step) lessons[id] = on.share && feel !== undefined ? { ...rest, feel } : rest;
  }
  return {
    lessons,
    badges: st.badges,
    path: st.answers.path,
    onboarded: st.onboarded,
    share: on.share,
    started: on.started,
    finished: on.finished,
    // The form itself is not in her place, so a form still waiting to go is not marked.
    feedbackSend: on.feedbackSend === 'sent' ? 'sent' : undefined,
    study: on.share ? { code: on.code, answers: on.answers, sent: on.sent, copied: on.copied } : undefined,
  };
}

const eight = (answers: Record<string, FaceLevel>, when: 'before' | 'after') => Array.from({ length: 8 }, (_, i) => answers[`${when}${i + 1}`] ?? null);
const orSent = (a?: 'wait' | 'sent', b?: 'wait' | 'sent') => (a === 'sent' || b === 'sent' ? 'sent' : (a ?? b));

/** Put a saved place together with what is on this phone. Nothing on the phone is lost. */
export function applyPlace(p: Place | null) {
  if (!p) return;
  const on = useOnline.getState();
  const s = p.study;
  // Her saved answers came first, so they win over newer ones from this phone.
  const answers = { ...on.answers, ...s?.answers };
  const share = on.share ?? p.share;
  const useSaved = !!s && !!share && s.code !== on.code;
  useOnline.setState({
    share,
    started: orSent(on.started, p.started),
    finished: orSent(on.finished, p.finished),
    feedbackSend: orSent(on.feedbackSend, p.feedbackSend),
    answers,
    copied: [...new Set([...on.copied, ...(s?.copied ?? [])])],
    ...(useSaved && {
      code: s.code,
      sent: s.sent,
      // Answers this phone sent under another code would count her twice.
      erase: Object.keys(on.sent).length ? { ...on.erase, codes: [...on.erase.codes, on.code] } : on.erase,
    }),
  });
  useStore.setState((st) => {
    const lessons = { ...st.lessons };
    for (const id of LESSONS) {
      const [mine, saved] = [st.lessons[id], p.lessons?.[id]];
      if (!saved) continue;
      const ahead = saved.beat > mine.beat || (saved.beat === mine.beat && saved.step > mine.step);
      lessons[id] = {
        ...mine,
        ...(ahead && { beat: saved.beat, step: saved.step }),
        done: mine.done || saved.done,
        ...((mine.learnDone || saved.learnDone) && { learnDone: true }),
        ...((mine.realDone || saved.realDone) && { realDone: true }),
        feel: mine.feel ?? saved.feel,
      };
    }
    const none = (m: (FaceLevel | null)[]) => m.every((x) => x === null);
    return {
      lessons,
      onboarded: st.onboarded || p.onboarded,
      badges: [...new Set([...st.badges, ...(p.badges ?? [])])],
      answers: {
        ...st.answers,
        path: st.answers.path ?? p.path,
        meterBefore: none(st.answers.meterBefore) ? eight(answers, 'before') : st.answers.meterBefore,
        meterAfter: none(st.answers.meterAfter) ? eight(answers, 'after') : st.answers.meterAfter,
      },
    };
  });
}
