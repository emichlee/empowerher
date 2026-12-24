import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { FaceLevel } from '@/components/Face';
import type { LessonId } from '@/store';

import type { Feedback } from './feedback';

// What may leave the phone, kept apart from everything she makes (store.ts). Nothing here holds her nickname,
// recordings, photos, ideas or money numbers. See sync.ts for when it is sent.

/** A random code, so her Module 1 and Module 4 answers can be matched without knowing who she is. */
const newCode = () => {
  const letters = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const n = new Uint32Array(20);
  if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(n);
  else n.forEach((_, i) => (n[i] = Math.random() * 2 ** 32));
  return Array.from(n, (x) => letters[x % letters.length]).join('');
};

type Sending = 'wait' | 'sent';

export type OnlineData = {
  /** Her choice on the "Help our school project?" screen. undefined: not asked yet, so nothing is sent or counted. */
  share?: boolean;
  code: string;
  /** Her FIRST face answers, copied when she finishes a lesson: before1-8, after1-8, feel1.1-4.4. Sent only if share is true. */
  answers: Record<string, FaceLevel>;
  sent: Record<string, true>;
  /** Lessons already copied, so doing one again never changes her first answers. */
  copied: LessonId[];
  started?: Sending;
  finished?: Sending;
  /** The form (every tap is saved), and whether she pressed Send. */
  feedback: Feedback;
  feedbackSend?: Sending;
  /** Web test version only. */
  account?: { username: string; token: string };
  /** The place last saved with her account, to know when it changed. */
  savedPlace?: string;
  /** Online copies still to delete. Kept after "Delete my data", so it also works when she has no internet just then. */
  erase: { codes: string[]; tokens: string[] };
};

type OnlineState = OnlineData & {
  hydrated: boolean;
  /** Not saved: the service could not be reached, so she went on without an account for now. */
  withoutAccount: boolean;
  /** Not saved: goes up with "Delete my data", so an answer from before it is ignored. */
  epoch: number;
  setShare: (share: boolean) => void;
  setFeedback: (patch: Feedback) => void;
  /** "Delete my data": forget everything, and remember what must be deleted online. */
  reset: () => void;
};

const fresh = (): OnlineData => ({
  share: undefined,
  code: newCode(),
  answers: {},
  sent: {},
  copied: [],
  started: undefined,
  finished: undefined,
  feedback: {},
  feedbackSend: undefined,
  account: undefined,
  savedPlace: undefined,
  erase: { codes: [], tokens: [] },
});

export const useOnline = create<OnlineState>()(
  persist(
    (set) => ({
      ...fresh(),
      hydrated: false,
      withoutAccount: false,
      epoch: 0,

      // Saying no after a yes also deletes what was sent. A later yes starts again with a new code.
      setShare: (share) =>
        set((st) =>
          share || !st.share
            ? { share }
            : {
                share,
                code: newCode(),
                sent: {},
                feedbackSend: st.feedbackSend === 'wait' ? undefined : st.feedbackSend,
                erase: { ...st.erase, codes: [...st.erase.codes, st.code] },
              },
        ),
      setFeedback: (patch) => set((st) => ({ feedback: { ...st.feedback, ...patch } })),
      reset: () =>
        set((st) => ({
          ...fresh(),
          withoutAccount: false,
          epoch: st.epoch + 1,
          erase: { codes: [...st.erase.codes, st.code], tokens: [...st.erase.tokens, ...(st.account ? [st.account.token] : [])] },
        })),
    }),
    {
      name: 'empowerher-online',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ hydrated, withoutAccount, epoch, ...st }) => Object.fromEntries(Object.entries(st).filter(([, v]) => typeof v !== 'function')) as OnlineData,
      onRehydrateStorage: () => () => useOnline.setState({ hydrated: true }),
    },
  ),
);
