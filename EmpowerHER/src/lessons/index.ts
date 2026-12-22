import type { IconName } from '@/components/Icon';
import { Answers, LessonId, lookBack } from '@/store';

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
import { BudgetCardScreen, FamilyScreen, MeaningsScreen, MineScreen, PartsScreen, SortScreen } from './m3/l31';
import { CalcScreen, CostsScreen, ExampleScreen as MariamCostsScreen, HoldScreen, HoldTipsScreen, MyPriceScreen, PriceSheetScreen, ProductRecap, ProfitGameScreen, WaysScreen } from './m3/l32';
import { JarScreen, PriceRecap, PurseQuizScreen, PursesScreen, SavingPlanScreen, StoryScreen, WeekScreen } from './m3/l33';
import { AishaScreen, EWalletScreen, JarRecap, LoanSignsScreen, MoneyScamScreen, RealTngScreen, SafeMoneyScreen, WalletScreen } from './m3/l34';
import { AdvertScreen, CustomersScreen, KitRecap, LengthScreen, PathScreen, PlanScreen, ProductScreen, RecordScreen, SmallScreen } from './m4/l41';
import { BoardScreen, DepositCardsScreen, DepositQuizScreen, MessagesScreen as ReadyMessagesScreen, PlanRecap, ReadyScreen, SayNoScreen } from './m4/l42';
import { BetterScreen, HeardScreen, KstScreen, ProudScreen, ResultsCardScreen, ResultsScreen } from './m4/l43';
import { CertScreen, KitPageScreen, KstRecap, NextStepScreen, ThenNowScreen } from './m4/l44';
import { ForMeScreen, HelpScreen, KnowScreen, LearnedCardScreen, LearnedRecap, LearnNextScreen, ThoughtsScreen, WellScreen } from './m4/learn';
import { IntroRecord, SafeSpace } from './welcome';

// Every lesson runs Watch → Do → Show → Feel (curriculum.md section 3). Steps are in curriculum order.
// Recap is the first step of Watch in lessons 1.2 to 1.4. Feel comes last in every lesson.
// Keep MIX_STEP (ideas.tsx) and CHOOSE_STEP (practice.tsx) in step with the order below.
/** The 8 confidence questions: in 1.1, and again in 4.4 for everyone. */
const METER = Array.from({ length: 8 }, (_, i): ScreenDef => ({ beat: 'do', Comp: MeterScreen, arg: i }));

const LESSON_SCREENS: Record<LessonId, ScreenDef[]> = {
  '1.1': [
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: SafeSpace },
    ...METER,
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
  // Module 3. Screen order: the orange note on the prototype canvas (boards P1 to P21).
  '3.1': [
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: MeaningsScreen },
    { beat: 'do', Comp: SortScreen },
    { beat: 'do', Comp: PartsScreen },
    { beat: 'do', Comp: FamilyScreen },
    // Optional: "Skip" jumps to the Show.
    { beat: 'do', Comp: MineScreen },
    { beat: 'show', Comp: BudgetCardScreen },
  ],
  '3.2': [
    { beat: 'watch', Comp: ProductRecap },
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: CostsScreen },
    { beat: 'do', Comp: MariamCostsScreen },
    { beat: 'do', Comp: CalcScreen },
    { beat: 'do', Comp: WaysScreen },
    { beat: 'do', Comp: ProfitGameScreen },
    // Curriculum order: My price (step 7), Hold your price (step 8), then Show the price sheet (step 9).
    { beat: 'do', Comp: MyPriceScreen },
    { beat: 'do', Comp: HoldScreen },
    { beat: 'do', Comp: HoldTipsScreen },
    { beat: 'show', Comp: PriceSheetScreen },
  ],
  '3.3': [
    { beat: 'watch', Comp: PriceRecap },
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: StoryScreen },
    { beat: 'do', Comp: PursesScreen },
    { beat: 'do', Comp: PurseQuizScreen },
    { beat: 'do', Comp: WeekScreen },
    { beat: 'do', Comp: JarScreen },
    { beat: 'show', Comp: SavingPlanScreen },
  ],
  '3.4': [
    { beat: 'watch', Comp: JarRecap },
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: EWalletScreen },
    { beat: 'do', Comp: WalletScreen },
    { beat: 'do', Comp: MoneyScamScreen },
    { beat: 'do', Comp: AishaScreen },
    { beat: 'do', Comp: LoanSignsScreen },
    // Show: "Save" jumps to Feel; "Do it for real" goes on to the optional Touch 'n Go screen (same as 2.2).
    { beat: 'show', Comp: SafeMoneyScreen },
    { beat: 'show', Comp: RealTngScreen },
  ],
  // Module 4. Screen order: the orange note on the prototype canvas (boards S1 to S21, and S4b).
  '4.1': [
    { beat: 'watch', Comp: KitRecap },
    { beat: 'watch', Comp: WatchScreen },
    // The start choice: selling, learning for now (Mariam's Sambal), or a service. Changeable from the Module 4 page.
    { beat: 'do', Comp: PathScreen },
    { beat: 'do', Comp: SmallScreen },
    { beat: 'do', Comp: ProductScreen },
    { beat: 'do', Comp: CustomersScreen },
    { beat: 'do', Comp: PlanScreen },
    { beat: 'do', Comp: LengthScreen },
    { beat: 'do', Comp: AdvertScreen },
    { beat: 'show', Comp: RecordScreen },
  ],
  '4.2': [
    { beat: 'watch', Comp: PlanRecap },
    { beat: 'watch', Comp: WatchScreen },
    { beat: 'do', Comp: BoardScreen },
    { beat: 'do', Comp: ReadyMessagesScreen },
    { beat: 'do', Comp: DepositCardsScreen },
    { beat: 'do', Comp: DepositQuizScreen },
    { beat: 'do', Comp: SayNoScreen },
    // Show: "Ready to launch". "Start my launch" puts the launch card on Home.
    { beat: 'show', Comp: ReadyScreen },
  ],
  // The launch runs between 4.2 and 4.3 (Home card). 4.3 has no Watch: it starts by celebrating.
  // Keep the "sold little" jump in ResultsScreen (to Keep, stop, try: do step 2) in step with this order.
  '4.3': [
    { beat: 'do', Comp: ResultsScreen },
    { beat: 'do', Comp: HeardScreen },
    { beat: 'do', Comp: KstScreen },
    { beat: 'do', Comp: BetterScreen },
    { beat: 'do', Comp: ProudScreen },
    { beat: 'show', Comp: ResultsCardScreen },
  ],
  '4.4': [
    { beat: 'watch', Comp: KstRecap },
    { beat: 'do', Comp: NextStepScreen },
    // The same 8 questions as in Module 1, then her answers side by side (user decision, 22 December 2026). METER_STEP in l44.tsx is the first.
    ...METER,
    { beat: 'do', Comp: ThenNowScreen },
    { beat: 'show', Comp: KitPageScreen },
    { beat: 'show', Comp: CertScreen },
  ],
};

// "I'm learning for now" (user decision, 22 December 2026): no launch, so 4.1 has no launch length,
// and 4.3 and 4.4 look back at what she learned in the whole course.
const LEARN_SCREENS: Partial<Record<LessonId, ScreenDef[]>> = {
  '4.1': LESSON_SCREENS['4.1'].filter((d) => d.Comp !== LengthScreen),
  '4.3': [
    { beat: 'do', Comp: WellScreen },
    { beat: 'do', Comp: KnowScreen },
    { beat: 'do', Comp: ThoughtsScreen },
    { beat: 'do', Comp: ForMeScreen },
    { beat: 'do', Comp: HelpScreen },
    { beat: 'do', Comp: BetterScreen },
    { beat: 'show', Comp: LearnedCardScreen },
  ],
  '4.4': [
    { beat: 'watch', Comp: LearnedRecap },
    { beat: 'do', Comp: LearnNextScreen },
    ...METER,
    { beat: 'do', Comp: ThenNowScreen },
    { beat: 'show', Comp: KitPageScreen },
    { beat: 'show', Comp: CertScreen },
  ],
};

export function lessonScreens(id: LessonId, a: Pick<Answers, 'launch' | 'path'>) {
  const learning = id === '4.1' ? a.path === 'learn' : lookBack(a) === 'learning';
  const list = (learning && LEARN_SCREENS[id]) || LESSON_SCREENS[id];
  return withSteps([...list, { beat: 'feel', Comp: FeelScreen }]);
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
  '3.1': 'list',
  '3.2': 'tag',
  '3.3': 'jar',
  '3.4': 'wallet',
  '4.1': 'flag',
  '4.2': 'list',
  '4.3': 'trend',
  '4.4': 'star',
};
