import { Href, router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { BottomNav, DevReset, Icon, IconName, ListenButton, LogoMark, RoundButton, Screen, SoonBubble, tap, useSoon } from '@/components';
import { lessonUrl } from '@/lessons/engine';
import { LaunchCard, launchRunning } from '@/lessons/m4/launch';
import { challengeFor, ThisWeekCard } from '@/lessons/thisWeek';
import { s } from '@/strings';
import { ChallengeId, currentLesson, doneCount, isModuleN, LESSONS, LessonId, MODULE_NS, moduleDone, moduleOf, MODULES, useStore } from '@/store';
import { colors, fonts, shadow, Tint, tints } from '@/theme';

// Prototype Home (screen 21), new screen N12 ("This week" cards) and S14 (the launch card).
// A module opens when the one before it is done. Finished modules and lessons stay open, to do again.

const MODULE_ICONS: { icon: IconName; tint: Tint }[] = [
  { icon: 'star', tint: 'amber' },
  { icon: 'phone', tint: 'coral' },
  { icon: 'coins', tint: 'mint' },
  { icon: 'shop', tint: 'lilac' },
];

export default function Home() {
  const nickname = useStore((st) => st.nickname);
  const lessons = useStore((st) => st.lessons);
  const lastScreen = useStore((st) => st.lastScreen);
  const answers = useStore((st) => st.answers);

  const current = currentLesson(lessons);
  const launch = useStore((st) => st.answers.launch);
  // During the launch, 4.3 waits: the launch card shows today's task instead.
  const waitLaunch = current === '4.3' && launchRunning(launch);
  const started = (m: number) => isModuleN(m) && MODULES[m].some((id) => lessons[id].done || lessons[id].beat > 0 || lessons[id].step > 0 || !!lastScreen?.startsWith(`/lesson/${id}/`));
  // The last module she finished, for "Module 2 done. Well done!"
  const lastDone = [...MODULE_NS].reverse().find((m) => moduleDone(lessons, m));
  const challenges = LESSONS.filter((id) => lessons[id].done)
    .map((id) => challengeFor(id, answers))
    .filter((c): c is ChallengeId => !!c)
    // The small jar is used every day, so it comes first.
    .sort((x, y) => Number(y === 'smallJar') - Number(x === 'smallJar'));
  const statusOf = (n: number): ModuleStatus => {
    if (!isModuleN(n)) return 'soon';
    if (moduleDone(lessons, n)) return 'done';
    if (n > 1 && !moduleDone(lessons, (n - 1) as 1)) return 'locked';
    return started(n) ? 'going' : 'start';
  };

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

      {launchRunning(launch) && <LaunchCard />}
      {!waitLaunch && <StartNext current={current} resume={current && lastScreen?.startsWith(`/lesson/${current}/`) ? lastScreen : undefined} />}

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
            <ModuleCard
              key={name}
              n={i + 1}
              name={name}
              status={statusOf(i + 1)}
              lessonN={isModuleN(i + 1) ? Math.min(doneCount(lessons, (i + 1) as 1) + 1, 4) : 1}
            />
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

/** The plum "Start next" card: the lesson she is on, or "Course complete" (her certificate) once every module is done. */
function StartNext({ current, resume }: { current?: LessonId; resume?: string }) {
  const [hint, showHint] = useSoon();
  // Every module is built, so with no lesson left the course is complete.
  const complete = !current;
  const soon = false;
  const eyebrow = complete ? s.home.courseDone : resume ? s.home.goOn : s.home.startNext;
  const title = current ? s.lesson.names[current] : s.kit.items.certificate;
  const m = current ? moduleOf(current) : undefined;
  const list = m ? (MODULES[m] as readonly LessonId[]) : [];
  const sub = current && m ? s.home.lessonOf(s.modules[m - 1], list.indexOf(current) + 1, list.length) : s.home.courseDoneSub;

  return (
    <View style={{ zIndex: hint ? 8 : 0 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${eyebrow}. ${title}. ${sub}`}
        aria-disabled={soon}
        onPress={() => {
          if (soon) return showHint();
          tap();
          if (complete) return router.push('/kit/certificate' as Href);
          router.push((resume ?? lessonUrl(current, 'watch')) as Href);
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
          <Icon name={complete ? 'award' : 'play'} size={28} color={colors.coral} />
        </View>
      </Pressable>
      {hint && <SoonBubble text={s.home.moduleSoon} style={{ top: 112, alignSelf: 'center' }} />}
    </View>
  );
}

type ModuleStatus = 'done' | 'going' | 'start' | 'locked' | 'soon';

function ModuleCard({ n, name, status, lessonN }: { n: number; name: string; status: ModuleStatus; lessonN: number }) {
  const [hint, showHint] = useSoon();
  const { icon, tint } = MODULE_ICONS[n - 1];
  const soon = status === 'soon' || status === 'locked';
  const [bg, fg] = soon ? [colors.chipDim, colors.muted] : tints[tint];
  const statusText =
    status === 'done' ? s.home.status.done : status === 'going' ? s.home.inProgress(lessonN, 4) : status === 'start' ? s.home.status.start : status === 'locked' ? s.home.status.locked(n - 1) : s.home.status.soon;
  const label = `${s.home.moduleN(n)}. ${name}. ${statusText}`;

  return (
    <View style={{ width: '47%', flexGrow: 1, zIndex: hint ? 8 : 0 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        aria-disabled={soon}
        onPress={() => {
          if (soon) return showHint();
          tap();
          router.push(`/module/${n}`);
        }}
        style={({ pressed }) => [
          { minHeight: 132, padding: 14, borderRadius: 24, backgroundColor: colors.white, gap: 8, opacity: pressed ? 0.9 : 1 },
          shadow.card,
        ]}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={icon} size={22} color={fg} />
          </View>
          {status === 'done' && (
            <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: colors.successFill, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check" size={15} strokeWidth={3} color={colors.white} />
            </View>
          )}
          {soon && <Icon name="lock" size={18} color={colors.muted} />}
        </View>
        <Text style={{ fontFamily: fonts[900], fontSize: 16, lineHeight: 20, color: soon ? colors.muted : colors.ink }}>{name}</Text>
        <Text style={{ fontFamily: fonts[800], fontSize: 13, color: status === 'done' ? colors.success : soon ? colors.muted : colors.coralText }}>{statusText}</Text>
      </Pressable>
      {hint && <SoonBubble text={status === 'locked' ? s.home.moduleLocked(n - 1) : s.home.moduleSoon} style={{ top: 118, alignSelf: 'center', width: 160 }} />}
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
