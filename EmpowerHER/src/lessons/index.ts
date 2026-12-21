import type { IconName } from '@/components/Icon';
import type { LessonId } from '@/store';

import { FeelScreen, WatchScreen } from './common';
import { ScreenDef, withSteps } from './engine';
import { L11Record } from './l11';
import { L12Skills } from './l12';
import { L13Ideas, L13Mix } from './l13';
import { L14Vision } from './l14';
import { L15Goals } from './l15';
import { L16Meter } from './l16';
import { L17Say } from './l17';
import { L18Choose, L18Feedback, L18Practice } from './l18';

// The Do/Show screens of each lesson. Watch comes first and Feel last in every lesson.
const MIDDLE: Record<LessonId, ScreenDef[]> = {
  '1.1': [{ beat: 'do', Comp: L11Record }],
  '1.2': [{ beat: 'do', Comp: L12Skills }],
  '1.3': [
    { beat: 'do', Comp: L13Mix },
    { beat: 'show', Comp: L13Ideas },
  ],
  '1.4': [{ beat: 'do', Comp: L14Vision }],
  '1.5': [{ beat: 'do', Comp: L15Goals }],
  '1.6': Array.from({ length: 8 }, () => ({ beat: 'do' as const, Comp: L16Meter })),
  '1.7': [{ beat: 'show', Comp: L17Say }],
  '1.8': [
    { beat: 'do', Comp: L18Choose },
    { beat: 'show', Comp: L18Practice },
    { beat: 'show', Comp: L18Feedback },
  ],
};

export function lessonScreens(id: LessonId) {
  return withSteps([{ beat: 'watch', Comp: WatchScreen }, ...MIDDLE[id], { beat: 'feel', Comp: FeelScreen }]);
}

export const LESSON_ICONS: Record<LessonId, IconName> = {
  '1.1': 'star',
  '1.2': 'hand',
  '1.3': 'bulb',
  '1.4': 'image',
  '1.5': 'heart',
  '1.6': 'sun',
  '1.7': 'mic',
  '1.8': 'chat',
};
