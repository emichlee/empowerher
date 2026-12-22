import type { IconName } from '@/components/Icon';
import { s } from '@/strings';
import { Answers, launchOver, launchStarted, LessonId } from '@/store';
import type { Tint } from '@/theme';

// "My Business Kit": everything she made in Module 1, in lesson order.
// Each item is listed only once she has made something for it.

export type KitId = keyof typeof s.kit.items;

/** Has she put anything on her "What I learned" card? */
const hasLearned = ({ learned: l }: Answers) =>
  Object.values(l.know).some(Boolean) || Object.values(l.thoughts).some((t) => t && (t.picks.length || t.text || t.recording)) || !!l.forMe || l.help.length > 0;

export const KIT: { id: KitId; icon: IconName; tint: Tint; lesson: LessonId; count: (a: Answers) => string | null }[] = [
  { id: 'map', icon: 'hand', tint: 'coral', lesson: '1.1', count: (a) => (a.skills.length ? s.kit.cards(a.skills.length) : null) },
  { id: 'voice', icon: 'smile', tint: 'pink', lesson: '1.1', count: (a) => (a.introRecording || a.introCard ? '' : null) },
  { id: 'ask', icon: 'users', tint: 'yellow', lesson: '1.1', count: (a) => (a.askRecording ? '' : null) },
  { id: 'ideas', icon: 'bulb', tint: 'amber', lesson: '1.2', count: (a) => (a.ideas.length ? s.kit.ideasCount(a.ideas.length) : null) },
  { id: 'board', icon: 'image', tint: 'lilac', lesson: '1.3', count: (a) => (a.vision.length ? s.kit.things(a.vision.length) : null) },
  {
    id: 'goals',
    icon: 'heart',
    tint: 'mint',
    lesson: '1.3',
    count: (a) => (Object.values(a.goals).some(Boolean) || a.goalsOwnWords || a.firstStep.step ? '' : null),
  },
  { id: 'pitch', icon: 'mic', tint: 'coral', lesson: '1.4', count: (a) => (a.pitchRecording ? '' : null) },
  { id: 'practice', icon: 'chat', tint: 'lilac', lesson: '1.4', count: (a) => (a.practice.length ? s.kit.talks(a.practice.length) : null) },
  // Module 2
  {
    id: 'safety',
    icon: 'shield',
    tint: 'mint',
    lesson: '2.1',
    count: (a) => (Object.keys(a.phoneSkills).length || Object.keys(a.privacy).length || a.scam.some(Boolean) ? '' : null),
  },
  { id: 'shop', icon: 'shop', tint: 'coral', lesson: '2.2', count: (a) => (a.shop.name || a.shop.product || a.shop.screenshot ? '' : null) },
  {
    id: 'photos',
    icon: 'camera',
    tint: 'amber',
    lesson: '2.3',
    count: (a) => {
      const n = Object.values(a.photos).filter(Boolean).length;
      return n ? s.kit.photosCount(n) : null;
    },
  },
  { id: 'poster', icon: 'image', tint: 'lilac', lesson: '2.3', count: (a) => (a.poster.saved ? '' : null) },
  { id: 'caption', icon: 'chat', tint: 'mint', lesson: '2.4', count: (a) => (a.caption.product || a.caption.price || a.postScreenshot ? '' : null) },
  // Module 3
  { id: 'budget', icon: 'list', tint: 'mint', lesson: '3.1', count: (a) => (a.familyPlaced.length || Object.keys(a.myPlan).length ? '' : null) },
  { id: 'priceSheet', icon: 'tag', tint: 'coral', lesson: '3.2', count: (a) => (a.priceSheet.saved ? '' : null) },
  { id: 'saving', icon: 'jar', tint: 'mint', lesson: '3.3', count: (a) => (a.jar.start || a.pursesSplit || a.weekPlan.good.length || a.weekPlan.bad.length ? '' : null) },
  { id: 'safeMoney', icon: 'shield', tint: 'lilac', lesson: '3.4', count: (a) => (a.wallet.length || a.moneyScam.some(Boolean) || a.aisha.length ? '' : null) },
  // Module 4
  { id: 'productCard', icon: 'tag', tint: 'coral', lesson: '4.1', count: (a) => (a.productCard.saved ? '' : null) },
  { id: 'planCard', icon: 'flag', tint: 'lilac', lesson: '4.1', count: (a) => (a.plan.checked ? '' : null) },
  { id: 'advert', icon: 'mic', tint: 'amber', lesson: '4.1', count: (a) => (a.advert.mode ? '' : null) },
  { id: 'results', icon: 'trend', tint: 'mint', lesson: '4.3', count: (a) => (launchOver(a.launch) ? '' : null) },
  // "I'm learning for now": what she learned in the course, instead of results.
  { id: 'learned', icon: 'book', tint: 'mint', lesson: '4.3', count: (a) => (hasLearned(a) ? '' : null) },
  { id: 'proudWall', icon: 'image', tint: 'pink', lesson: '4.3', count: (a) => (a.proud.length ? s.kit.photosCount(a.proud.length) : launchStarted(a.launch) ? '' : null) },
  { id: 'certificate', icon: 'award', tint: 'yellow', lesson: '4.4', count: (a) => (a.certMade ? '' : null) },
];

/** Business Kit sections, by module (4.4 "My Business Kit"). */
export const kitModule = (k: { lesson: LessonId }) => Number(k.lesson[0]) as 1 | 2 | 3 | 4;

export const kitItem = (id: string) => KIT.find((k) => k.id === id);

/** Items she has made something for. */
export const madeItems = (a: Answers) => KIT.filter((k) => k.count(a) !== null);
