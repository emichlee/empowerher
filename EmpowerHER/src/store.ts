import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { FaceLevel } from '@/components/Face';
import { removeAllMedia } from '@/files';

// Everything she makes is saved on the phone (AsyncStorage) after every change.
// Never store real names, ID numbers, addresses, phone numbers, bank details or her story.

export const LESSONS = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8'] as const;
export type LessonId = (typeof LESSONS)[number];

export type AvatarId = 'flower' | 'star' | 'moon' | 'leaf' | 'sun' | 'heart';

export type LessonProgress = {
  /** Furthest beat reached: 0 Watch, 1 Do, 2 Show, 3 Feel. */
  beat: number;
  /** Step inside a beat, for lessons with several screens per beat. */
  step: number;
  done: boolean;
  feel?: FaceLevel;
};

export type Idea = { id: string; name: string; mix: string[]; have: string[] };

export type VisionItem = {
  id: string;
  kind: 'picture' | 'words' | 'sticker' | 'photo';
  /** Icon name, text, sticker id or photo URI. */
  value: string;
  x: number;
  y: number;
  rot: number;
};

export type PracticeRun = {
  situation: number;
  level: number;
  mode: 'pick' | 'say';
  /** "Pick a reply": the reply chosen at each turn. */
  picks?: number[];
  /** "Say it": her kept recording. */
  recording?: string;
  at: number;
};

export type Answers = {
  /** 1.1 voice note. */
  introRecording?: string;
  /** 1.2 picked skill ids and her own typed skills. */
  skills: string[];
  ownSkills: string[];
  askRecording?: string;
  /** 1.3 ideas and favourite. */
  ideas: Idea[];
  favouriteIdea?: string;
  /** 1.4 vision board. */
  vision: VisionItem[];
  /** 1.5 goal blanks (keyed by blank id), her own words, and spoken versions. */
  goals: Record<string, string>;
  goalsOwnWords?: string;
  goalRecordings: Record<string, string>;
  /** 1.6 confidence meter "before" (8 answers, null = not answered). */
  meterBefore: (FaceLevel | null)[];
  /** 1.7 pitch recording. */
  pitchRecording?: string;
  /** 1.8 practice. */
  practice: PracticeRun[];
  /** 1.8 choices on the "Practice talking" screen. */
  practiceSetup: { situation: number; level: number; mode: 'pick' | 'say' };
};

const emptyAnswers = (): Answers => ({
  skills: [],
  ownSkills: [],
  ideas: [],
  vision: [],
  goals: {},
  goalRecordings: {},
  meterBefore: Array(8).fill(null),
  practice: [],
  practiceSetup: { situation: 0, level: 0, mode: 'pick' },
});

const emptyLessons = (): Record<LessonId, LessonProgress> =>
  Object.fromEntries(LESSONS.map((id) => [id, { beat: 0, step: 0, done: false }])) as Record<LessonId, LessonProgress>;

type Saved = {
  nickname: string;
  avatar?: AvatarId;
  /** Set once she finishes set-up (or says she has been here before), so onboarding isn't repeated. */
  onboarded: boolean;
  lessons: Record<LessonId, LessonProgress>;
  answers: Answers;
  badges: string[];
  /** Route to resume at, e.g. "/lesson/1.3/1". */
  lastScreen?: string;
};

type State = Saved & {
  /** Not saved: true once storage has loaded. */
  hydrated: boolean;

  setProfile: (p: { nickname?: string; avatar?: AvatarId }) => void;
  finishOnboarding: () => void;

  /** Move to a beat/step; progress only moves forward. */
  reach: (id: LessonId, beat: number, step?: number) => void;
  setFeel: (id: LessonId, level: FaceLevel) => void;
  completeLesson: (id: LessonId) => void;
  setAnswers: (patch: Partial<Answers> | ((a: Answers) => Partial<Answers>)) => void;
  addBadge: (badge: string) => void;
  setLastScreen: (route?: string) => void;

  /** "Delete my data": wipes everything, including kept recordings and photos. */
  deleteAll: () => void;
};

const initial = (): Saved => ({
  nickname: '',
  onboarded: false,
  lessons: emptyLessons(),
  answers: emptyAnswers(),
  badges: [],
});

export const useStore = create<State>()(
  persist(
    (set) => ({
      ...initial(),
      hydrated: false,

      setProfile: (p) => set(p),
      finishOnboarding: () => set({ onboarded: true }),

      reach: (id, beat, step = 0) =>
        set((st) => {
          const cur = st.lessons[id];
          const ahead = beat > cur.beat || (beat === cur.beat && step > cur.step);
          return ahead ? { lessons: { ...st.lessons, [id]: { ...cur, beat, step } } } : {};
        }),
      setFeel: (id, level) => set((st) => ({ lessons: { ...st.lessons, [id]: { ...st.lessons[id], feel: level } } })),
      completeLesson: (id) =>
        set((st) => ({ lessons: { ...st.lessons, [id]: { ...st.lessons[id], beat: 3, done: true } } })),
      setAnswers: (patch) =>
        set((st) => ({ answers: { ...st.answers, ...(typeof patch === 'function' ? patch(st.answers) : patch) } })),
      addBadge: (badge) => set((st) => (st.badges.includes(badge) ? {} : { badges: [...st.badges, badge] })),
      setLastScreen: (route) => set({ lastScreen: route }),

      deleteAll: () => {
        removeAllMedia();
        set(initial());
      },
    }),
    {
      name: 'empowerher-v1',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      // Only save her data, not session flags.
      partialize: ({ hydrated, ...st }) =>
        Object.fromEntries(Object.entries(st).filter(([, v]) => typeof v !== 'function')) as Saved,
      // Fill in any fields added in later versions.
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<Saved>;
        return {
          ...current,
          ...p,
          lessons: { ...emptyLessons(), ...p.lessons },
          answers: { ...emptyAnswers(), ...p.answers },
        };
      },
      onRehydrateStorage: () => () => useStore.setState({ hydrated: true }),
    },
  ),
);

/** Number of finished lessons in Module 1. */
export const doneCount = (lessons: Record<LessonId, LessonProgress>) => LESSONS.filter((id) => lessons[id].done).length;

/** A lesson is open when every lesson before it is done. */
export const isUnlocked = (lessons: Record<LessonId, LessonProgress>, id: LessonId) => {
  const i = LESSONS.indexOf(id);
  return i === 0 || lessons[LESSONS[i - 1]].done;
};
