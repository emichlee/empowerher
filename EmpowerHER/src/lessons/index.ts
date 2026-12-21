import type { IconName } from '@/components/Icon';
import type { LessonId } from '@/store';

import { FeelScreen, WatchScreen } from './common';
import { ScreenDef, withSteps } from './engine';
import { FirstStepScreen, GoalCardScreen, GoalsScreen, IfThenScreen } from './goals';
import { ExamplesScreen, FavouriteScreen, IdeaCheckScreen, MixScreen } from './ideas';
import { MeterScreen } from './meter';
import { ChooseScreen, FeedbackScreen, PracticeScreen } from './practice';
import { GoalRecap, IdeaRecap, MapRecap } from './recap';
import { SkillsScreen, StrengthsScreen } from './skills';
import { BodyScreen, ExampleScreen, PhrasesScreen, SayScreen } from './speak';
import { VisionScreen } from './vision';
import { IntroRecord, SafeSpace } from './welcome';

// Every lesson runs Watch → Do → Show → Feel (curriculum.md section 3). Steps are in curriculum order.
// Recap is the first step of Watch in lessons 1.2 to 1.4. Feel comes last in every lesson.
// Keep MIX_STEP (ideas.tsx) and CHOOSE_STEP (practice.tsx) in step with the order below.
const LESSON_SCREENS: Record<LessonId, ScreenDef[]> = {
  '1.1': [
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: SafeSpace },
    ...Array.from({ length: 8 }, (_, i): ScreenDef => ({ beat: 'do', Comp: MeterScreen, arg: i })),
    { beat: 'do', Comp: SkillsScreen },
    { beat: 'do', Comp: StrengthsScreen },
    { beat: 'show', Comp: IntroRecord },
  ],
  '1.2': [
    { beat: 'watch', Comp: MapRecap },
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: ExamplesScreen },
    { beat: 'do', Comp: MixScreen },
    { beat: 'do', Comp: IdeaCheckScreen },
    { beat: 'show', Comp: FavouriteScreen },
  ],
  '1.3': [
    { beat: 'watch', Comp: IdeaRecap },
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: VisionScreen },
    { beat: 'do', Comp: GoalsScreen },
    { beat: 'do', Comp: FirstStepScreen },
    { beat: 'do', Comp: IfThenScreen },
    { beat: 'show', Comp: GoalCardScreen },
  ],
  '1.4': [
    { beat: 'watch', Comp: GoalRecap },
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: ExampleScreen },
    { beat: 'do', Comp: BodyScreen },
    { beat: 'do', Comp: PhrasesScreen },
    { beat: 'do', Comp: SayScreen },
    { beat: 'do', Comp: ChooseScreen },
    { beat: 'show', Comp: PracticeScreen },
    { beat: 'show', Comp: FeedbackScreen },
  ],
};

export function lessonScreens(id: LessonId) {
  return withSteps([...LESSON_SCREENS[id], { beat: 'feel', Comp: FeelScreen }]);
}

export const LESSON_ICONS: Record<LessonId, IconName> = {
  '1.1': 'star',
  '1.2': 'bulb',
  '1.3': 'image',
  '1.4': 'chat',
};
