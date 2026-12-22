import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { FaceLevel } from '@/components/Face';
import { removeAllMedia } from '@/files';
import { dayKey } from '@/lessons/m3/money';
import { saveWorked } from '@/saving';

// Everything she makes is saved on the phone (AsyncStorage) after every change.
// Never store real names, ID numbers, addresses, phone numbers, bank details or her story.

// Each module has 4 lessons of about 10 to 15 minutes (curriculum.md sections 3 and 4).
export const MODULES = {
  1: ['1.1', '1.2', '1.3', '1.4'],
  2: ['2.1', '2.2', '2.3', '2.4'],
  3: ['3.1', '3.2', '3.3', '3.4'],
  // Module 4 "My first sales" (curriculum.md section 6). The launch runs between 4.2 and 4.3.
  4: ['4.1', '4.2', '4.3', '4.4'],
} as const;
export type ModuleN = keyof typeof MODULES;
export const MODULE_NS = [1, 2, 3, 4] as const satisfies readonly ModuleN[];
export const LESSONS = [...MODULES[1], ...MODULES[2], ...MODULES[3], ...MODULES[4]] as const;
export type LessonId = (typeof LESSONS)[number];

export const moduleOf = (id: LessonId) => Number(id[0]) as ModuleN;
export const isModuleN = (n: number): n is ModuleN => (MODULE_NS as readonly number[]).includes(n);

/** "This week" challenges: optional, done over several days, never lock a lesson. */
export const CHALLENGES = { askSomeone: '1.1', firstStep: '1.3', labelsCatalog: '2.2', post3: '2.4', smallJar: '3.3' } as const satisfies Record<string, LessonId>;
export type ChallengeId = keyof typeof CHALLENGES;

export const MAX_NICKNAME = 20;

export type AvatarId = 'flower' | 'star' | 'moon' | 'leaf' | 'sun' | 'heart';

export type LessonProgress = {
  /** Furthest beat reached: 0 Watch, 1 Do, 2 Show, 3 Feel. */
  beat: number;
  /** Step inside a beat, for lessons with several screens per beat. */
  step: number;
  done: boolean;
  feel?: FaceLevel;
  /** Module 4 only: finished while "I'm learning for now", and finished for real. When she changes her choice, both are kept. */
  learnDone?: boolean;
  realDone?: boolean;
};

export type IdeaAnswer = 'yes' | 'notSure' | 'no';

/** check: answers to the 3 idea-check questions in lesson 1.2 (null = not answered). */
export type Idea = { id: string; name: string; mix: string[]; have: string[]; check: (IdeaAnswer | null)[]; nameRecording?: string };

export type FirstStepPlan = {
  step?: string;
  day?: string;
  /** morning, afternoon, evening or nap time. */
  time?: string;
  /** Barrier card id, and what she will do then. */
  barrier?: string;
  ifThen?: string;
};


export type VisionItem = {
  id: string;
  kind: 'picture' | 'words' | 'sticker' | 'photo' | 'drawing';
  /** Icon name, text, sticker id, photo URI, or a drawing (JSON, see lessons/vision.tsx). */
  value: string;
  /** Old 3 x 3 slot (column, row), used when cx/cy are missing. */
  x: number;
  y: number;
  /** Where she dragged it: centre, as a share of the board's width and height (0 to 1). */
  cx?: number;
  cy?: number;
  rot: number;
};

/** What she sells: food, things she makes, or a service (see lessons/work.ts). */
export type WorkKind = 'food' | 'things' | 'service';

export type PracticeRun = {
  situation: number;
  /** Which conversation it was. Missing on older runs: food. */
  kind?: WorkKind;
  level: number;
  mode: 'pick' | 'say';
  /** "Pick a reply": the reply chosen at each turn. */
  picks?: number[];
  /** "Say it": her kept recording. */
  recording?: string;
  at: number;
};

export type Answers = {
  // Lesson 1.1 Welcome and my strengths
  /** Safe-space promise card ids she tapped. */
  promises: string[];
  /** Confidence meter "before" (8 answers, null = not answered). */
  meterBefore: (FaceLevel | null)[];
  /** 4.4: the same 8 questions, asked again at the end of the course (user decision, 22 December 2026: everyone answers them). */
  meterAfter: (FaceLevel | null)[];
  /** Picked card keys: skill ids, strength ids, and her own cards. */
  skills: string[];
  /** Her own cards, as keys: "own:<text>" (typed) or "voice:<uri>" (said). */
  ownSkills: string[];
  ownStrengths: string[];
  /** Show: voice note, or the one card she tapped instead of recording. */
  introRecording?: string;
  introCard?: string;
  /** This week: "What am I good at?" answer from someone she asked. */
  askRecording?: string;

  // Lesson 1.2 From strengths to ideas
  /** Recap: the skill card she is most proud of. */
  proudSkill?: string;
  ideas: Idea[];
  favouriteIdea?: string;

  // Lesson 1.3 My dream and my goals
  vision: VisionItem[];
  /** Goal blanks (keyed by blank id), her own words, and spoken versions. */
  goals: Record<string, string>;
  goalsOwnWords?: string;
  goalRecordings: Record<string, string>;
  firstStep: FirstStepPlan;

  // Lesson 1.4 Speak up
  /** "Say it out loud" recording. */
  pitchRecording?: string;
  /** Practice conversations (5 situations x 3 levels). */
  practice: PracticeRun[];
  /** Choices on the "Practice talking" screen. */
  practiceSetup: { situation: number; level: number; mode: 'pick' | 'say'; kind?: WorkKind };

  /** This week challenges ticked off. */
  thisWeek: Partial<Record<ChallengeId, boolean>>;

  // Lesson 2.1 Phone basics and staying safe
  /** Skill check: "I can" or "Show me", by skill id. */
  phoneSkills: Record<string, 'yes' | 'show'>;
  /** Privacy checklist: "done" or "later", by item id. */
  privacy: Record<string, 'done' | 'later'>;
  /** Real or scam game: her answer for each card (null = not answered). */
  scam: (ScamAnswer | null)[];

  // Lesson 2.2 Set up my shop on WhatsApp
  /** One phone, one number: what she chose. */
  numberChoice?: 'normal' | 'second' | 'move' | 'notSure';
  /** Her practice shop. Pretend, inside the app only. Never her home address or real name. */
  shop: Shop;

  // Lesson 2.3 Photos and poster
  /** Which photo is better: the photo she tapped in each pair. */
  photoPairs: (number | null)[];
  /** Her 3 photos (kept in the app's own folder). */
  photos: Partial<Record<PhotoSlot, string>>;
  /** Her own check of each photo (check ids she ticked). */
  photoChecks: Partial<Record<PhotoSlot, string[]>>;
  poster: Poster;

  // Lesson 2.4 Post and sell safely
  caption: { product?: string; price?: string; day?: string; pickup?: string; checks: string[] };
  /** Answer comments: the reply she picked for each comment. */
  comments: (number | null)[];
  /** Safe selling quiz: her answer for each question. */
  safeQuiz: (number | null)[];
  /** Show: a screenshot of her real post (optional). */
  postScreenshot?: string;

  // Lesson 3.1 Needs, wants and my money plan
  /** Sorting game: the pile she put each of the 12 cards in (null = not sorted yet). */
  sort: (SortPile | null)[];
  /** "Which card surprised you?" voice note (optional). */
  sortRecording?: string;
  /** Practice family: money-out cards she has put in the plan, and her answer to "food went up". */
  familyPlaced: string[];
  familyFix?: number;
  /** Her own plan (optional, private, rough numbers): amount by line id. */
  myPlan: Record<string, number>;
  /** Lines she does not know, or that someone else looks after. They are left out of her plan. */
  myPlanLeftOut?: Record<string, 'unknown' | 'other'>;

  // Lesson 3.2 Price my product
  priceSheet: PriceSheet;
  /** Hold your price: the reply she picked, and her recording (optional). */
  holdPick?: number;
  holdRecording?: string;

  // Lesson 3.3 Saving for good and bad weeks
  /** Two purses: she split Mariam's sales, and her answers to the 2 quiz questions. */
  pursesSplit?: boolean;
  purseQuiz: (Purse | null)[];
  /** Good week, bad week: the cards she tapped. */
  weekPlan: { good: string[]; bad: string[] };
  jar: SmallJar;

  // Lesson 3.4 Safe money
  /** Practice wallet tasks done (pretend money only). The practice PIN is never stored. */
  wallet: string[];
  /** The practice friend she sent pretend money to (a made-up name, never a real contact). */
  walletFriend?: string;
  /** Pretend money in and out, oldest first, so the practice balance follows every payment. */
  walletMoves?: WalletMove[];
  /** Money real or scam: her answer for each card. */
  moneyScam: (ScamAnswer | null)[];
  /** Aisha's hard week: the choices she has tried. */
  aisha: number[];

  // Module 4 My first sales. Customers are nicknames only: never a phone number or an address.
  /** Start choice in 4.1. "learn" practises with Mariam's Sambal, with no launch. Changeable from the Module 4 page: use choosePath, never setAnswers. */
  path?: SalesPath;
  /** Her Module 4 work for the other choice (learning, or for real), kept until she changes back. */
  otherPath?: PathWork;
  productCard: ProductCard;
  customers: Customer[];
  /** Plan card lines she changed (the rest are filled in from earlier lessons), and her goal and first batch. */
  plan: SalesPlan;
  /** Launch length in days (3 days to 12 weeks). Default 14. */
  launchDays: number;
  advert: Advert;
  orders: Order[];
  /** Big orders quiz (4.2): the answer she picked. */
  depositPick?: number;
  launch: Launch;
  /** 4.3 What customers said: the words she tapped. */
  heard: string[];
  keepStopTry: KeepStopTry;
  proud: ProudPhoto[];
  /** 4.4 */
  nextStep?: 'again' | 'grow' | 'break';
  /** "Grow a little": the first step she picked. */
  growStep?: number;
  /** 4.4, "Do another round": the plan she is writing now. Saved after every tap. */
  nextRound?: RoundDraft;
  /** Older saves: one face for "today". Now the 8 questions are asked again (meterAfter). */
  confidenceNow?: FaceLevel;
  /** 4.3 and 4.4 for "I'm learning for now". */
  learned: Learned;
  learnNext?: 'real' | 'keep' | 'later';
  /** "Try it for real": what she wants to do. Used when she finishes the course. */
  realPath?: 'sell' | 'service';
  /** Certificate: show her nickname on it. certMade: the day she first saw it (it is then in her Business Kit). */
  certName: boolean;
  certMade?: string;
};

/** One pretend payment in the practice wallet. topUp: more practice money. */
export type WalletMove = { task: 'pay' | 'send' | 'getPaid' | 'topUp'; who: string; amount: number };

export type SalesPath = 'sell' | 'learn' | 'service';

/** The parts of Module 4 that belong to one choice: Mariam's (learning) or her own. */
export type PathWork = Pick<Answers, 'productCard' | 'customers' | 'plan' | 'advert'>;

/** 4.3 "What I know now": the 9 business topics of the course. */
export type TopicId = 'idea' | 'talk' | 'shop' | 'photos' | 'price' | 'saving' | 'safe' | 'small' | 'orders';
export type ThoughtId = 'learned' | 'surprised' | 'try';
/** One thought: ideas she tapped, her own words, or her voice. */
export type Thought = { picks: string[]; text?: string; recording?: string };
export type Learned = {
  know: Partial<Record<TopicId, 'know' | 'again'>>;
  thoughts: Partial<Record<ThoughtId, Thought>>;
  /** Is business for me? */
  forMe?: 'soon' | 'later' | 'noJob' | 'notSure' | 'notForMe';
  /** What would help me start? */
  help: string[];
  /** Lessons she did again after she marked them "See it again". */
  seen?: LessonId[];
};

/** One step in her own round plan: typed, or said. */
export type PlanStep = { id: string; text?: string; recording?: string };
export type RoundView = 'day' | 'week' | 'both';
/** Her own plan for a next round (4.4). The app gives the template, she fills it in. */
export type RoundPlan = {
  /** A number to sell (or customers), or her own words. Empty: she skipped the goal. */
  goalKind?: 'number' | 'own';
  goal: number;
  goalText?: string;
  goalVoice?: string;
  view: RoundView;
  /** Steps by weekday (0 = Sunday). In a round over 1 week, they come back every week. */
  day: Partial<Record<number, PlanStep[]>>;
  /** Steps by week (0 = the first week). */
  week: Partial<Record<number, PlanStep[]>>;
};
/** page: where she is on the planning page. edit: she is changing the plan of the round that is running. */
export type RoundDraft = Omit<RoundPlan, 'view'> & { view?: RoundView; days: number; page: number; edit?: boolean };

export type ProductCard = {
  /** Shop or product name on the card, and what it is ("Sewing repairs"). Empty: filled in from earlier lessons. */
  name?: string;
  product?: string;
  /** What makes it special: her own words (selling or service), or her picks for Mariam's card (practice). */
  words: string[];
  mariamWords?: string[];
  /** She said it instead of typing. Private: it is not on the shared picture. */
  voice?: string;
  /** The card saved as a picture. */
  image?: string;
  saved?: boolean;
};

export type CustomerTag = 'neighbour' | 'friend' | 'family' | 'csb' | 'school' | 'other';
/** A first customer: a nickname and a picture tag. Never a phone number or address. */
export type Customer = { id: string; nick: string; tag: CustomerTag };

/** checked: she pressed "Looks good" on her plan card. */
export type SalesPlan = { product?: string; who?: string; hear?: string; goal?: number; batch?: number; checked?: boolean };

export type Advert = {
  /** Her changes to the 5 blocks (by index). Empty: filled in from her product card and price sheet. */
  blocks: Record<number, string>;
  /** How she recorded it. "text": Not now, the words are kept to copy. */
  mode?: 'video' | 'voice' | 'text';
  recording?: string;
  video?: string;
};

export type OrderStage = 'new' | 'ready' | 'done';
/** One order on the board. Nickname only. "Paid" means the money is really there. */
export type Order = {
  id: string;
  nick: string;
  qty: number;
  /** Total for the order in RM (her price, or her bundle). */
  total: number;
  day?: string;
  stage: OrderStage;
  paid: boolean;
  /** A sample order (practice in 4.2, or the pretend launch). */
  sample?: boolean;
  /** Which launch round it belongs to (0 before the first launch). */
  round: number;
};

export type LaunchTick = { at: string; recording?: string; photo?: string };
export type Launch = {
  /** Local date "YYYY-MM-DD" the launch started (moved on by pauses). Empty: not started. */
  start?: string;
  /** Length in days. */
  days: number;
  /** Older saves only: the pretend 1-week launch for "I'm learning for now". Treated as not started. */
  pretend?: boolean;
  /** Task key → when she ticked it (and an optional voice note or photo). */
  ticks: Record<string, LaunchTick>;
  /** Paused on this day. */
  pausedOn?: string;
  /** Ended (early, or after the last task) on this day. */
  ended?: string;
  /** Round number: 1 for the first launch, 2 for "Do another round", and so on. */
  round: number;
  /** From round 2: her own plan. Round 1 uses the launch tasks (m4/sales.ts). */
  plan?: RoundPlan;
  /** Her own goal: did she reach it? (4.3) */
  reached?: 'yes' | 'almost' | 'notYet';
};

export type ProudPhoto = { id: string; uri: string; label?: string; at: string };

export type KstCol = 'keep' | 'stop' | 'try';
/** One "Say my own" voice note, in the column she chose. */
export type KstNote = { id: string; col: KstCol; uri: string };
export type KeepStopTry = Record<KstCol, string[]> & { notes: KstNote[] };

export type SortPile = 'need' | 'want' | 'depends';
export type Purse = 'business' | 'home';

export type PriceSheet = {
  /** Her product and unit ("sambal", "jar"). Empty: she uses Mariam's. */
  product?: string;
  unit?: string;
  /** How many items one batch makes. */
  batch?: number;
  /** She chose to practise with Mariam's sambal instead of her own product. */
  mariam?: boolean;
  /** Batch costs in RM, by cost id (ingredients, packaging, ... or her own cost's id). */
  costs: Record<string, number>;
  /** Cost lines she removed (not every business has them). */
  hidden?: string[];
  /** Costs she added herself: a name, and a picture if she picked one. */
  custom?: { id: string; name: string; icon?: string }[];
  /** Her price for one item, in RM. */
  price?: number;
  /** The price strategies she will use (ids). */
  strategies: string[];
  /** Bundle deal: how many, for how much (optional). */
  bundleN?: number;
  bundlePrice?: number;
  /** Set when she saves it on "My price". */
  saved?: boolean;
  /** She tapped "Close to others?" on the price check. */
  checkedOthers?: boolean;
};

/** The small jar challenge (3.3): 4 weeks from the day she starts. Amounts are optional and private. */
export type SmallJar = {
  /** Name card id, or her own words. */
  name?: string;
  goal?: string;
  /** Local date "YYYY-MM-DD" she started. */
  start?: string;
  /** Days she ticked ("YYYY-MM-DD"). */
  days: string[];
  /** Amounts in RM by day (optional). */
  amounts: Record<string, number>;
};

export type ScamAnswer = 'real' | 'scam';
export type PhotoSlot = 'whole' | 'close' | 'use';

export type Shop = {
  name?: string;
  category?: string;
  /** What she sells or offers: the blank in "About my shop". */
  product?: string;
  days?: string;
  hours?: string;
  pickup?: string;
  /** Price and unit, e.g. "12" and "jar". */
  price?: string;
  unit?: string;
  /** Message templates she chose to use (ids). */
  messages: string[];
  /** She set up the real WhatsApp Business (optional), and which of days 1 to 3 she ticked. */
  real?: boolean;
  realDays?: number[];
  /** Show: a screenshot of her real profile (optional). */
  screenshot?: string;
};

export type Poster = {
  layout: number;
  photo?: PhotoSlot;
  product?: string;
  price?: string;
  order?: string;
  /** The poster saved as a picture, once she taps Save. */
  image?: string;
  saved?: boolean;
};

const emptyAnswers = (): Answers => ({
  promises: [],
  skills: [],
  ownSkills: [],
  ownStrengths: [],
  ideas: [],
  vision: [],
  goals: {},
  goalRecordings: {},
  firstStep: {},
  meterBefore: Array(8).fill(null),
  meterAfter: Array(8).fill(null),
  practice: [],
  practiceSetup: { situation: 0, level: 0, mode: 'pick' },
  thisWeek: {},
  phoneSkills: {},
  privacy: {},
  scam: [],
  shop: { messages: [] },
  photoPairs: [],
  photos: {},
  photoChecks: {},
  poster: { layout: 0 },
  caption: { checks: [] },
  comments: [],
  safeQuiz: [],
  sort: [],
  familyPlaced: [],
  myPlan: {},
  priceSheet: { costs: {}, strategies: [] },
  purseQuiz: [],
  weekPlan: { good: [], bad: [] },
  jar: { days: [], amounts: {} },
  wallet: [],
  moneyScam: [],
  aisha: [],
  productCard: { words: [] },
  customers: [],
  plan: {},
  launchDays: 14,
  advert: { blocks: {} },
  orders: [],
  launch: { days: 14, ticks: {}, round: 0 },
  heard: [],
  keepStopTry: { keep: [], stop: [], try: [], notes: [] },
  proud: [],
  learned: { know: {}, thoughts: {}, help: [] },
  certName: true,
});

/** 4.3 "What I know now": the lesson that teaches each topic. */
export const TOPIC_LESSON: Record<TopicId, LessonId> = { idea: '1.2', talk: '1.4', shop: '2.2', photos: '2.3', price: '3.2', saving: '3.3', safe: '3.4', small: '4.1', orders: '4.2' };

/** Lessons she marked "See it again" and has not done again yet. */
export const againLessons = (l: Learned): LessonId[] =>
  (Object.keys(TOPIC_LESSON) as TopicId[]).filter((t) => l.know[t] === 'again').map((t) => TOPIC_LESSON[t]).filter((id) => !l.seen?.includes(id));

/**
 * Change her Module 4 choice. Selling and a service share the same work. Learning has its own (Mariam's Sambal), so:
 * - the work for each is kept and comes back when she changes back;
 * - lessons she finished while learning open again for real (and show as done again if she goes back to learning);
 * - a running launch is paused while she is learning.
 */
function changePath(st: Saved, path: SalesPath): Partial<Saved> {
  const a = st.answers;
  const learn = path === 'learn';
  const was = a.path === 'learn';
  if (a.path === undefined || learn === was) return { answers: { ...a, path } };
  const { productCard, customers, plan, advert } = a;
  const fresh: PathWork = learn
    ? { productCard: { words: [] }, customers: [], plan: {}, advert: { blocks: {} } }
    : // What she wrote about her own product before, without the practice parts.
      { productCard: { ...productCard, mariamWords: undefined, image: undefined, saved: false }, customers: customers.filter((c) => !/^c[0-2]$/.test(c.id)), plan: {}, advert: { blocks: {} } };
  const running = !!a.launch.start && !a.launch.ended && !a.launch.pretend && !a.launch.pausedOn;
  const lessons = { ...st.lessons };
  for (const id of MODULES[4]) {
    const p = lessons[id];
    const learnDone = p.learnDone ?? (was && p.done);
    const realDone = p.realDone ?? (!was && p.done);
    const done = learn ? learnDone || realDone : realDone;
    lessons[id] = { ...p, learnDone, realDone, done, ...(!done && { beat: 0, step: 0 }) };
  }
  return {
    lessons,
    answers: {
      ...a,
      ...(a.otherPath ?? fresh),
      otherPath: { productCard, customers, plan, advert },
      path,
      // The practice orders are made again for her own work (or Mariam's).
      orders: a.orders.filter((o) => !(o.round === 0 && o.sample)),
      launch: learn && running ? { ...a.launch, pausedOn: dayKey(new Date()) } : a.launch,
    },
  };
}

/** Before notes were a list there was one recording and no column. Keep it, as an idea to try. */
function upgradeKst(k?: Partial<KeepStopTry> & { recording?: string }): KeepStopTry {
  const { recording, ...rest } = k ?? {};
  const notes = rest.notes ?? (recording ? [{ id: 'first', col: 'try' as const, uri: recording }] : []);
  return { ...emptyAnswers().keepStopTry, ...rest, notes };
}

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
  /** One-time tips she has seen, e.g. "wordTip". */
  seen: Record<string, boolean>;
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
  /** Her Module 4 choice: selling, learning for now, or a service. Nothing she made is lost. */
  choosePath: (path: SalesPath) => void;
  setAnswers: (patch: Partial<Answers> | ((a: Answers) => Partial<Answers>)) => void;
  addBadge: (badge: string) => void;
  setLastScreen: (route?: string) => void;
  markSeen: (key: string) => void;

  /** "Delete my data": wipes everything, including kept recordings and photos. */
  deleteAll: () => void;
};

const initial = (): Saved => ({
  nickname: '',
  onboarded: false,
  lessons: emptyLessons(),
  answers: emptyAnswers(),
  badges: [],
  seen: {},
});

/** AsyncStorage, but a save that does not fit is noticed, so she can be told. */
const phoneStorage = {
  getItem: (key: string) => AsyncStorage.getItem(key),
  removeItem: (key: string) => AsyncStorage.removeItem(key),
  setItem: async (key: string, value: string) => {
    try {
      await AsyncStorage.setItem(key, value);
      saveWorked(true);
    } catch {
      saveWorked(false);
    }
  },
};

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
        set((st) => {
          const how = moduleOf(id) !== 4 ? {} : st.answers.path === 'learn' ? { learnDone: true } : { realDone: true };
          const seen = Object.entries(TOPIC_LESSON).some(([t, l]) => l === id && st.answers.learned.know[t as TopicId] === 'again');
          return {
            lessons: { ...st.lessons, [id]: { ...st.lessons[id], beat: 3, done: true, ...how } },
            // A lesson she wanted to see again is done: it leaves the list on Home.
            ...(seen && { answers: { ...st.answers, learned: { ...st.answers.learned, seen: [...new Set([...(st.answers.learned.seen ?? []), id])] } } }),
          };
        }),
      choosePath: (path) => set((st) => changePath(st, path)),
      setAnswers: (patch) =>
        set((st) => ({ answers: { ...st.answers, ...(typeof patch === 'function' ? patch(st.answers) : patch) } })),
      addBadge: (badge) => set((st) => (st.badges.includes(badge) ? {} : { badges: [...st.badges, badge] })),
      setLastScreen: (route) => set({ lastScreen: route }),
      markSeen: (key) => set((st) => (st.seen[key] ? {} : { seen: { ...st.seen, [key]: true } })),

      deleteAll: () => {
        removeAllMedia();
        set(initial());
      },
    }),
    {
      name: 'empowerher-v1',
      version: 1,
      storage: createJSONStorage(() => phoneStorage),
      // Only save her data, not session flags.
      partialize: ({ hydrated, ...st }) =>
        Object.fromEntries(Object.entries(st).filter(([, v]) => typeof v !== 'function')) as Saved,
      // Fill in any fields added in later versions.
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<Saved>;
        return {
          ...current,
          ...p,
          // Keep only current lesson ids (the old 8-lesson ids are dropped).
          lessons: Object.fromEntries(
            LESSONS.map((id) => [id, p.lessons?.[id] ?? emptyLessons()[id]]),
          ) as Record<LessonId, LessonProgress>,
          answers: { ...emptyAnswers(), ...p.answers, keepStopTry: upgradeKst(p.answers?.keepStopTry) },
          seen: { ...p.seen },
        };
      },
      onRehydrateStorage: () => () => useStore.setState({ hydrated: true }),
    },
  ),
);

type Lessons = Record<LessonId, LessonProgress>;

/** Number of finished lessons in a module. */
export const doneCount = (lessons: Lessons, m: ModuleN = 1) => MODULES[m].filter((id) => lessons[id].done).length;

export const moduleDone = (lessons: Lessons, m: ModuleN) => doneCount(lessons, m) === MODULES[m].length;

/** A real launch she has started. (Pretend launches in older saves do not count.) */
export const launchStarted = (l: Launch) => !!l.start && !l.pretend;

/** The launch is over when she ended it, or ticked the last task (4.3 opens then). */
export const launchOver = (l: Launch) => launchStarted(l) && !!l.ended;

/** Is a real launch running? It waits while she is "learning for now". */
export const launchRunning = (a: Pick<Answers, 'launch' | 'path'>) => a.path !== 'learn' && launchStarted(a.launch) && !a.launch.ended;

/** 4.3 and 4.4 look back at a launch, or at what she learned in the course ("I'm learning for now", or no launch yet). */
export const lookBack = (a: Pick<Answers, 'launch' | 'path'>): 'launch' | 'learning' => (a.path === 'learn' || !launchStarted(a.launch) ? 'learning' : 'launch');

/**
 * A lesson is open when every lesson before it is done (a module opens when the one before it is finished).
 * Finished lessons always stay open, so she can do them again. 4.3 also waits for the launch to end,
 * but never when she is learning for now (user decision, 22 December 2026).
 */
export const isUnlocked = (lessons: Lessons, id: LessonId, a?: Pick<Answers, 'launch' | 'path'>) => {
  if (lessons[id].done) return true;
  const i = LESSONS.indexOf(id);
  if (i > 0 && !lessons[LESSONS[i - 1]].done) return false;
  if (id === '4.3' && a && a.path !== 'learn' && !launchOver(a.launch)) return false;
  return true;
};

/** The first lesson she hasn't finished, in any module. */
export const currentLesson = (lessons: Lessons) => LESSONS.find((id) => !lessons[id].done);
