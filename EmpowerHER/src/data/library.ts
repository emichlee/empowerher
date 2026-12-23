import type { IconName } from '@/components';
import type { LessonId } from '@/store';
import { s } from '@/strings';
import type { Tint } from '@/theme';

// The 9 Library guides, in order (curriculum.md section 9). Names are in strings/en.ts (s.library.topics).
// What each guide shows is in src/library/guides.tsx.

export type TopicId = keyof typeof s.library.topics;

type Topic = {
  id: TopicId;
  icon: IconName;
  tint: Tint;
  /** "Do lesson 2.1 again" at the bottom. */
  lesson?: LessonId;
  /** CSB's own videos. Nothing shows until there is one. TODO: check with CSB. */
  videos?: { title: string; url: string }[];
};

export const TOPICS: Topic[] = [
  { id: 'phone', icon: 'phone', tint: 'lilac', lesson: '2.1' },
  { id: 'shop', icon: 'chat', tint: 'mint', lesson: '2.2' },
  { id: 'photos', icon: 'image', tint: 'pink', lesson: '2.3' },
  { id: 'sell', icon: 'shield', tint: 'coral', lesson: '2.4' },
  { id: 'price', icon: 'tag', tint: 'amber', lesson: '3.2' },
  { id: 'scams', icon: 'warn', tint: 'yellow' },
  { id: 'tng', icon: 'wallet', tint: 'lilac', lesson: '3.4' },
  { id: 'ai', icon: 'sparkle', tint: 'mint' },
  { id: 'words', icon: 'speaker', tint: 'coral' },
];
