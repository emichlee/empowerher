import type { IconName } from '@/components/Icon';
import type { AvatarId } from '@/store';
import type { Tint } from '@/theme';

// The 6 shape pictures she can pick instead of a photo (prototype screen 3).
export const AVATARS: { id: AvatarId; icon: IconName; tint: Tint }[] = [
  { id: 'flower', icon: 'flower', tint: 'coral' },
  { id: 'star', icon: 'star', tint: 'amber' },
  { id: 'moon', icon: 'moon', tint: 'lilac' },
  { id: 'leaf', icon: 'leaf', tint: 'mint' },
  { id: 'sun', icon: 'sun', tint: 'yellow' },
  { id: 'heart', icon: 'heart', tint: 'pink' },
];
