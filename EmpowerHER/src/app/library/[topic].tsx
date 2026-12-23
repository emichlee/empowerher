import { Href, Redirect, router, useLocalSearchParams } from 'expo-router';

import { BottomBar, Screen, SecondaryButton, Title, TopBar } from '@/components';
import { TOPICS } from '@/data/library';
import { openLesson } from '@/lessons/engine';
import { HelpLink } from '@/library/ui';
import { GUIDES } from '@/library/guides';
import { s } from '@/strings';
import { isUnlocked, useStore } from '@/store';

// One Library guide. What it shows is in src/library/guides.tsx.
export default function Guide() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  const lessons = useStore((st) => st.lessons);
  const answers = useStore((st) => st.answers);
  const t = TOPICS.find((x) => x.id === topic);
  if (!t) return <Redirect href={'/library' as Href} />;

  const { sub, Comp } = GUIDES[t.id];
  // No lesson button while the lesson is still locked: the guide is useful on its own.
  const lesson = t.lesson && isUnlocked(lessons, t.lesson, answers) ? t.lesson : undefined;

  return (
    <Screen
      bottom={
        lesson && (
          <BottomBar>
            <SecondaryButton
              label={lessons[lesson].done ? s.library.lessonAgain(lesson) : s.library.lessonGo(lesson)}
              icon={lessons[lesson].done ? 'refresh' : 'arrow'}
              onPress={() => openLesson(lesson)}
            />
          </BottomBar>
        )
      }>
      <TopBar label={s.library.title} onBack={() => (router.canGoBack() ? router.back() : router.replace('/library' as Href))} />
      <Title sub={sub}>{s.library.topics[t.id]}</Title>
      {t.videos?.map((v) => <HelpLink key={v.url} title={v.title} sub={s.library.needsNet} url={v.url} />)}
      <Comp />
    </Screen>
  );
}
