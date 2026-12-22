import { Href, Redirect, router, useLocalSearchParams } from 'expo-router';
import { Fragment, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Icon, Screen, Sheet, SoonBubble, tap, TopBar, useSoon } from '@/components';
import { LESSON_ICONS } from '@/lessons';
import { lessonUrl } from '@/lessons/engine';
import { PathChoices, PathFeedback } from '@/lessons/m4/l41';
import { launchDay } from '@/lessons/m4/sales';
import { todayKey } from '@/lessons/m4/ui';
import { s } from '@/strings';
import { doneCount, isModuleN, isUnlocked, Launch, launchStarted, LessonId, MODULES, SalesPath, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

// New screen N1 (Module 1) and M1 (Module 2): a module's 4 lessons. Each opens after the one before it.
export default function ModulePage() {
  const { n } = useLocalSearchParams<{ n: string }>();
  const lessons = useStore((st) => st.lessons);
  const lastScreen = useStore((st) => st.lastScreen);
  const launch = useStore((st) => st.answers.launch);
  const path = useStore((st) => st.answers.path);
  const learn = path === 'learn';

  const m = Number(n);
  if (!isModuleN(m)) return <Redirect href="/home" />;

  const list = MODULES[m] as readonly LessonId[];
  const done = doneCount(lessons, m);
  // 4.3 waits for the launch to end (curriculum.md section 6), but not when she is learning for now.
  const current = list.find((id) => !lessons[id].done && isUnlocked(lessons, id, { launch, path }));

  const open = (id: LessonId) => {
    // Resume a half-finished lesson where she left off.
    const resume = lastScreen?.startsWith(`/lesson/${id}/`) ? (lastScreen as Href) : lessonUrl(id, 'watch');
    router.push(resume);
  };

  return (
    <Screen>
      <TopBar label={s.home.moduleN(m)} onBack={() => (router.canGoBack() ? router.back() : router.replace('/modules' as Href))} />
      <View style={{ gap: 6 }}>
        <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 30, lineHeight: 36, color: colors.plum }}>
          {s.modules[m - 1]}
        </Text>
        <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 22, color: colors.muted }}>{m === 4 && learn ? s.module1.subLearn : s.module1.subs[m]}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 }}>
          <View style={{ flex: 1, height: 10, borderRadius: 999, backgroundColor: colors.track, overflow: 'hidden' }}>
            <View style={{ width: `${(done / list.length) * 100}%`, height: '100%', borderRadius: 999, backgroundColor: colors.plum }} />
          </View>
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{s.module1.progress(done)}</Text>
        </View>
        {m === 4 && path && <PathChip path={path} />}
      </View>
      <View style={{ gap: 12 }}>
        {list.map((id) => (
          <Fragment key={id}>
            <Bubble
              id={id}
              name={(learn && s.lesson.namesLearn[id]) || s.lesson.names[id]}
              state={lessons[id].done ? 'done' : id === current ? 'current' : 'locked'}
              resuming={id === current && !!lastScreen?.startsWith(`/lesson/${id}/`)}
              onPress={() => open(id)}
            />
            {id === '4.2' && (learn ? <StepsRow /> : <LaunchRow launch={launch} ready={lessons['4.2'].done} looked={lessons['4.3'].done} />)}
          </Fragment>
        ))}
      </View>
      {done > 0 && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4 }}>
          <Icon name="refresh" size={18} color={colors.muted} />
          <Text style={{ flex: 1, fontFamily: fonts[700], fontSize: 14, lineHeight: 20, color: colors.muted }}>{s.m4.modulePage.redoHint}</Text>
        </View>
      )}
    </Screen>
  );
}

const P = s.m4.path;
const MP = s.m4.modulePage;

/** Module 4: her start choice, which she can change any time. */
function PathChip({ path }: { path: SalesPath }) {
  const [open, setOpen] = useState(false);
  const choosePath = useStore((st) => st.choosePath);
  return (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
        <View style={{ paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: colors.accentBg }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.plum }}>{P.now(P.choices[path][1])}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={P.change}
          onPress={() => {
            tap();
            setOpen(true);
          }}
          style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 6 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 14, color: colors.coral, textDecorationLine: 'underline' }}>{P.change}</Text>
        </Pressable>
      </View>
      <Sheet visible={open} onClose={() => setOpen(false)} title={P.changeTitle}>
        <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.muted }}>{path === 'learn' ? P.changeSubLearn : P.changeSub}</Text>
        <PathChoices path={path} onPick={choosePath} />
        <PathFeedback path={path} />
      </Sheet>
    </>
  );
}

/** Module 4: the launch sits between lesson 4.2 and 4.3. Tap to start it, see it on Home, or plan the next round. */
function LaunchRow({ launch, ready, looked }: { launch: Launch; ready: boolean; looked: boolean }) {
  // A pretend launch in an older save was not a launch.
  const started = launchStarted(launch);
  const running = started && !launch.ended;
  const over = started && !!launch.ended;
  const day = started ? Math.min(launch.days, launchDay(launch.start!, todayKey(), launch.pausedOn) + 1) : 0;
  const line = over ? (looked ? MP.launchNext : MP.launchDone) : running ? MP.launchGoing(day, launch.days) : ready ? MP.launchOpen : MP.launchLocked;
  const live = running || over;
  // Her plan is ready ("Start my launch" is the last screen of 4.2), or she looked back and can plan again.
  const href = running ? '/home' : over ? (looked ? '/round' : undefined) : ready ? (lessonUrl('4.2', 'show') as string) : undefined;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${MP.launch}. ${line}`}
      aria-disabled={!href}
      onPress={() => {
        if (!href) return;
        tap();
        router.push(href as Href);
      }}
      style={[
        { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 28, borderWidth: 2, borderStyle: live ? 'solid' : 'dashed', borderColor: running ? colors.coral : colors.track, backgroundColor: running ? '#FFF4F0' : colors.white },
      ]}>
      <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: over ? colors.successBg : running ? colors.coral : colors.chipDim, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="rocket" size={24} color={over ? colors.success : running ? colors.white : colors.muted} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{started && launch.round > 1 ? MP.launchRound(launch.round) : MP.launchLabel}</Text>
        <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{MP.launch}</Text>
        <Text style={{ fontFamily: fonts[700], fontSize: 13, lineHeight: 18, color: over ? colors.success : running ? colors.coral : colors.muted }}>{line}</Text>
      </View>
      {over ? (
        <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: colors.successFill, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="check" size={16} strokeWidth={3} color={colors.white} />
        </View>
      ) : href ? (
        <Icon name="arrow" size={20} color={colors.coral} />
      ) : null}
    </Pressable>
  );
}

/** "I'm learning for now": the launch is something to read, whenever she wants. It never locks a lesson. */
function StepsRow() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${s.m4.launchSteps.title}. ${MP.stepsLabel}. ${MP.stepsLine}`}
      onPress={() => {
        tap();
        router.push('/launch-steps' as Href);
      }}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 28, borderWidth: 2, borderStyle: 'dashed', borderColor: '#D9C3E0', backgroundColor: colors.white, opacity: pressed ? 0.9 : 1 })}>
      <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: '#E7DDF4', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="book" size={24} color={colors.plum} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{MP.stepsLabel}</Text>
        <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{s.m4.launchSteps.title}</Text>
        <Text style={{ fontFamily: fonts[700], fontSize: 13, lineHeight: 18, color: colors.muted }}>{MP.stepsLine}</Text>
      </View>
      <Icon name="arrow" size={20} color={colors.coral} />
    </Pressable>
  );
}

function Bubble({
  id,
  name,
  state,
  resuming,
  onPress,
}: {
  id: LessonId;
  name: string;
  state: 'done' | 'current' | 'locked';
  resuming: boolean;
  onPress: () => void;
}) {
  const [hint, showHint] = useSoon();
  const minutes = s.module1.minutes(s.lesson.minutes[id]);
  const icon = LESSON_ICONS[id];

  if (state === 'current') {
    const action = resuming ? s.module1.continue : s.module1.start;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${s.lesson.label(id)}. ${name}. ${minutes}. ${action}`}
        onPress={() => {
          tap();
          onPress();
        }}
        style={({ pressed }) => [
          { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingLeft: 14, paddingRight: 12, borderRadius: 28, backgroundColor: colors.plum, opacity: pressed ? 0.9 : 1 },
          shadow.button,
        ]}>
        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={26} color={colors.white} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: '#FFC9BC' }}>{s.lesson.label(id)}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 18, lineHeight: 23, color: colors.white }}>{name}</Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 13, color: '#EBD9F0' }}>{minutes}</Text>
        </View>
        <View style={{ height: 44, paddingHorizontal: 14, borderRadius: 999, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Icon name="play" size={16} color={colors.coral} />
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.coral }}>{action}</Text>
        </View>
      </Pressable>
    );
  }

  const done = state === 'done';
  return (
    <View style={{ zIndex: hint ? 10 : 0 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${s.lesson.label(id)}. ${name}. ${done ? s.module1.doneLabel : minutes}`}
        aria-disabled={!done}
        onPress={() => {
          if (done) {
            tap();
            onPress();
          } else showHint();
        }}
        style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 28, backgroundColor: colors.white }, shadow.card]}>
        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: done ? colors.successBg : colors.chipDim, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={24} color={done ? colors.success : colors.muted} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{s.lesson.label(id)}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{name}</Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 13, color: done ? colors.success : colors.muted }}>{done ? s.module1.doneLabel : minutes}</Text>
        </View>
        {done ? (
          <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: colors.successFill, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="check" size={16} strokeWidth={3} color={colors.white} />
          </View>
        ) : (
          <Icon name="lock" size={20} color={colors.muted} />
        )}
      </Pressable>
      {hint && <SoonBubble text={id.endsWith('.1') ? s.module1.lockedModule : s.module1.lockedHint} style={{ top: 70, alignSelf: 'center' }} />}
    </View>
  );
}
