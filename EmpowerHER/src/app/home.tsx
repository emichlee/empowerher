import { Href, router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { BottomNav, DevReset, Icon, IconName, ListenButton, LogoMark, ModuleCard, RoundButton, Screen, tap, useStarted } from '@/components';
import { LESSON_ICONS } from '@/lessons';
import { lessonUrl } from '@/lessons/engine';
import { LaunchCard } from '@/lessons/m4/launch';
import { useStartForReal } from '@/lessons/m4/learn';
import { challengeFor, ThisWeekCard } from '@/lessons/thisWeek';
import { s } from '@/strings';
import { againLessons, ChallengeId, currentLesson, isUnlocked, launchRunning, LESSONS, LessonId, MODULE_NS, moduleDone, moduleOf, MODULES, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

// Prototype Home (screen 21), new screen N12 ("This week" cards) and S14 (the launch card).
// A module opens when the one before it is done. Finished modules and lessons stay open, to do again.

export default function Home() {
  const nickname = useStore((st) => st.nickname);
  const lessons = useStore((st) => st.lessons);
  const lastScreen = useStore((st) => st.lastScreen);
  const answers = useStore((st) => st.answers);

  const current = currentLesson(lessons);
  const running = launchRunning(answers);
  // During the launch, 4.3 waits: the launch card shows today's task instead.
  const waitLaunch = current === '4.3' && running;
  // Lesson 4.2 is done but the launch is not started (she changed her choice): the card opens "Start my launch".
  const toStart = current === '4.3' && !running && !isUnlocked(lessons, current, answers);
  const again = !current && answers.path === 'learn' ? againLessons(answers.learned) : [];
  const started = useStarted();
  // The last module she finished, for "Module 2 done. Well done!"
  const lastDone = [...MODULE_NS].reverse().find((m) => moduleDone(lessons, m));
  const challenges = LESSONS.filter((id) => lessons[id].done)
    .map((id) => challengeFor(id, answers))
    .filter((c): c is ChallengeId => !!c)
    // The small jar is used every day, so it comes first.
    .sort((x, y) => Number(y === 'smallJar') - Number(x === 'smallJar'));

  return (
    <Screen bottom={<BottomNav active="home" />}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', zIndex: 10 }}>
        <View accessibilityLabel={s.common.logo} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <LogoMark height={34} />
          <Text style={{ fontFamily: fonts[900], fontSize: 20, color: colors.plum }}>
            Empower<Text style={{ color: colors.coral }}>HER</Text>
          </Text>
        </View>
        <RoundButton icon="gear" label={s.home.settings} onPress={() => router.push('/settings')} />
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, zIndex: 9 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 30, lineHeight: 36, color: colors.plum }}>
            {s.home.hi(nickname)}
          </Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 22, color: colors.muted }}>
            {current && started(moduleOf(current)) ? s.home.subGoing : lastDone ? s.home.subDone(lastDone) : s.home.subStart}
          </Text>
        </View>
        <ListenButton variant="pill" />
      </View>

      {running && <LaunchCard />}
      {!waitLaunch && <StartNext current={current} launch={toStart} resume={current && lastScreen?.startsWith(`/lesson/${current}/`) ? lastScreen : undefined} />}

      {again.length > 0 && <SeeAgain ids={again} />}

      {challenges.length > 0 && (
        <View style={{ gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <Text accessibilityRole="header" style={sectionTitle}>
              {s.thisWeek.title}
            </Text>
            <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{s.thisWeek.optional}</Text>
          </View>
          {challenges.map((c) => (
            <ThisWeekCard key={c} challenge={c} />
          ))}
        </View>
      )}

      <View style={{ gap: 10 }}>
        <Text accessibilityRole="header" style={sectionTitle}>
          {s.home.myModules}
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {s.modules.map((name, i) => (
            <ModuleCard key={name} n={i + 1} name={name} />
          ))}
        </View>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 4 }}>
        <QuickLink icon="bag" label={s.home.quick.kit} href="/kit" />
        <QuickLink icon="book" label={s.home.quick.library} href={'/soon/library' as Href} />
        <QuickLink icon="bulb" label={s.home.quick.examples} href={'/soon/examples' as Href} />
        <QuickLink icon="heart" label={s.home.quick.about} href={'/soon/about' as Href} />
      </View>
      {/* TEMPORARY, development only: clear saved data. */}
      <DevReset />
    </Screen>
  );
}

const sectionTitle = { fontFamily: fonts[900], fontSize: 19, color: colors.plum } as const;

/** Lessons she marked "See it again" in 4.3. Each leaves the list when she has done it again. */
function SeeAgain({ ids }: { ids: LessonId[] }) {
  return (
    <View style={{ gap: 10 }}>
      <Text accessibilityRole="header" style={sectionTitle}>
        {s.m4.learn.homeAgain}
      </Text>
      {ids.map((id) => (
        <Pressable
          key={id}
          accessibilityRole="button"
          accessibilityLabel={`${s.lesson.label(id)}. ${s.lesson.names[id]}`}
          onPress={() => {
            tap();
            router.push(lessonUrl(id, 'watch'));
          }}
          style={({ pressed }) => [{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 22, backgroundColor: colors.white, opacity: pressed ? 0.9 : 1 }, shadow.card]}>
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: '#E7DDF4', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={LESSON_ICONS[id]} size={22} color={colors.plum} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{s.lesson.label(id)}</Text>
            <Text style={{ fontFamily: fonts[900], fontSize: 16, lineHeight: 21, color: colors.ink }}>{s.lesson.names[id]}</Text>
          </View>
          <Icon name="arrow" size={20} color={colors.coral} />
        </Pressable>
      ))}
    </View>
  );
}

/**
 * The plum "Start next" card: the lesson she is on, "My launch" when it is ready to start,
 * "Start for real" after the course (if she chose it), or "Course complete" (her certificate).
 */
function StartNext({ current, resume, launch }: { current?: LessonId; resume?: string; launch: boolean }) {
  const learn = useStore((st) => st.answers.path === 'learn');
  const real = useStore((st) => (st.answers.path === 'learn' && st.answers.learnNext === 'real' ? st.answers.realPath : undefined));
  const startForReal = useStartForReal();
  // Every module is built, so with no lesson left the course is complete.
  const complete = !current;
  const m = current ? moduleOf(current) : undefined;
  const list = m ? (MODULES[m] as readonly LessonId[]) : [];
  const eyebrow = complete ? s.home.courseDone : resume ? s.home.goOn : s.home.startNext;
  const title = launch ? s.m4.modulePage.launch : current ? (learn && s.lesson.namesLearn[current]) || s.lesson.names[current] : real ? s.m4.learn.start : s.kit.items.certificate;
  const sub = launch ? s.m4.ready.sub : current && m ? s.home.lessonOf(s.modules[m - 1], list.indexOf(current) + 1, list.length) : real ? s.m4.learn.startSub : s.home.courseDoneSub;

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${eyebrow}. ${title}. ${sub}`}
        onPress={() => {
          tap();
          if (launch) return router.push(lessonUrl('4.2', 'show'));
          if (current) return router.push((resume ?? lessonUrl(current, 'watch')) as Href);
          if (real) return startForReal(real);
          router.push('/kit/certificate' as Href);
        }}
        style={({ pressed }) => [
          { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 20, borderRadius: 28, backgroundColor: colors.plum, overflow: 'hidden', opacity: pressed ? 0.92 : 1 },
          shadow.hero,
        ]}>
        <View pointerEvents="none" style={{ position: 'absolute', right: -40, top: -50, width: 150, height: 150, borderRadius: 75, backgroundColor: colors.plumSoft }} />
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 13, letterSpacing: 0.8, color: '#FFC9BC' }}>{eyebrow.toUpperCase()}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 21, lineHeight: 26, color: colors.white }}>{title}</Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: '#EBD9F0' }}>{sub}</Text>
        </View>
        <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={launch || (complete && real) ? 'rocket' : complete ? 'award' : 'play'} size={28} color={colors.coral} />
        </View>
      </Pressable>
    </View>
  );
}

function QuickLink({ icon, label, href }: { icon: IconName; label: string; href: Href }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        tap();
        router.push(href);
      }}
      style={({ pressed }) => ({ width: 78, alignItems: 'center', gap: 6, opacity: pressed ? 0.85 : 1 })}>
      <View style={[{ width: 52, height: 52, borderRadius: 26, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' }, shadow.card]}>
        <Icon name={icon} size={24} color={colors.plum} />
      </View>
      <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.ink, textAlign: 'center' }}>{label}</Text>
    </Pressable>
  );
}
