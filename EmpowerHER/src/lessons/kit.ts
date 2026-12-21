import type { IconName } from '@/components/Icon';
import { s } from '@/strings';
import type { Answers, LessonId } from '@/store';
import type { Tint } from '@/theme';

// "My Business Kit": everything she made in Module 1, in lesson order.
// Each item is listed only once she has made something for it.

export type KitId = keyof typeof s.kit.items;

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
];

export const kitItem = (id: string) => KIT.find((k) => k.id === id);

/** Items she has made something for. */
export const madeItems = (a: Answers) => KIT.filter((k) => k.count(a) !== null);
