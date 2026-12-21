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
import { PrivateScreen, SafetyCardScreen, ScamScreen, SignsScreen, SkillCheckScreen } from './m2/l21';
import { AskAIScreen, PhotoRecap, WhatIsAIScreen, PosterScreen, SafePhotosScreen, Take3Screen, WhichPhotoScreen } from './m2/l23';
import { CaptionScreen, CommentsScreen, PostShowScreen, PosterRecap, SafeQuizScreen, WhereSellScreen } from './m2/l24';
import { MessagesScreen, OneNumberScreen, RealShopScreen, ShopPracticeScreen, ShopPreviewScreen, ShopRecap } from './m2/l22';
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
  // Module 2. Screen order: the orange note on the prototype canvas (boards M1 to M20).
  '2.1': [
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: SkillCheckScreen },
    { beat: 'do', Comp: PrivateScreen },
    { beat: 'do', Comp: ScamScreen },
    { beat: 'do', Comp: SignsScreen },
    { beat: 'show', Comp: SafetyCardScreen },
  ],
  '2.2': [
    { beat: 'watch', Comp: ShopRecap },
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: OneNumberScreen },
    { beat: 'do', Comp: ShopPracticeScreen },
    { beat: 'do', Comp: MessagesScreen },
    // Show: the preview. "Save" jumps to Feel; "Do it for real" goes on to the optional real set-up.
    { beat: 'show', Comp: ShopPreviewScreen },
    { beat: 'show', Comp: RealShopScreen },
  ],
  '2.3': [
    { beat: 'watch', Comp: PhotoRecap },
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: WhichPhotoScreen },
    { beat: 'do', Comp: SafePhotosScreen },
    { beat: 'do', Comp: Take3Screen },
    // Show: the poster. "Save poster" jumps to Feel; "Ask AI" goes on to the optional AI step.
    { beat: 'show', Comp: PosterScreen },
    { beat: 'show', Comp: WhatIsAIScreen },
    { beat: 'show', Comp: AskAIScreen },
  ],
  '2.4': [
    { beat: 'watch', Comp: PosterRecap },
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: WhereSellScreen },
    { beat: 'do', Comp: CaptionScreen },
    { beat: 'do', Comp: CommentsScreen },
    { beat: 'do', Comp: SafeQuizScreen },
    { beat: 'show', Comp: PostShowScreen },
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
  '2.1': 'shield',
  '2.2': 'chat',
  '2.3': 'camera',
  '2.4': 'shop',
};
