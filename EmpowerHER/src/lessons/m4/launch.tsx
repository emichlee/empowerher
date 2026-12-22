import { Href, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Icon, IconName, PlayBar, PrimaryButton, SecondaryButton, Sheet, tap, TextButton, VoiceSheet } from '@/components';
import { s } from '@/strings';
import { Answers, Launch, launchRunning, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { lessonUrl } from '../engine';
import { Dot, pickPhoto } from '../m2/ui';
import { fromKey, plural } from '../m3/money';
import { GREEN_TXT, ROSE } from '../m3/ui';
import { roundGoal, RoundToday } from './round';
import { launchDay, LaunchTask, launchTasks, planCount, planTasks, resumeStart, todayTask } from './sales';
import { LengthSlider, lengthText, newId, OwnLengthSheet, roundResults, salesInfo, SalesInfo, todayKey } from './ui';

// The launch (curriculum.md section 6, "Launch"): a Home card with today's task, goal progress and shortcuts.
// One tap to tick, with an optional voice note or photo. Missed days are never shown as failures.
// From round 2 the card shows her own plan instead (4.4 "Do another round", app/round.tsx).

const L = s.m4.launch;

/** The name, help line and icon of a task (service wording where it differs). */
export function taskInfo(kind: LaunchTask['kind'], info: SalesInfo): { icon: IconName; name: string; help: string } {
  const own = info.service ? (L.serviceTasks as Record<string, readonly string[]>)[kind] : undefined;
  const [icon, name, help] = own ?? L.tasks[kind];
  // The cooking pot is only for food.
  return { icon: (kind === 'batch' && icon === 'pot' && info.work !== 'food' ? 'bag' : icon) as IconName, name, help };
}

function useLaunch() {
  const setAnswers = useStore((st) => st.setAnswers);
  return (patch: Partial<Launch> | ((l: Launch) => Partial<Launch>)) =>
    setAnswers((a) => ({ launch: { ...a.launch, ...(typeof patch === 'function' ? patch(a.launch) : patch) } }));
}

/** End the launch and open lesson 4.3. */
export function endAndLookBack(setLaunch: ReturnType<typeof useLaunch>) {
  setLaunch((l) => ({ ended: l.ended ?? todayKey(), pausedOn: undefined }));
  router.push(lessonUrl('4.3', 'do') as Href);
}

export function LaunchCard() {
  const a = useStore((st) => st.answers);
  if (!launchRunning(a)) return null;
  return a.launch.plan ? <RoundCard /> : <FirstLaunchCard />;
}

/** The plum card: which day, her goal, and how far she is. */
function Hero({ eyebrow, goal, progress, text, onMore, children }: { eyebrow: string; goal: string; progress: number; text: string; onMore: () => void; children?: React.ReactNode }) {
  return (
    <View style={[{ gap: 10, padding: 16, borderRadius: 28, backgroundColor: colors.plum }, shadow.hero]}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, letterSpacing: 0.6, color: '#FFC9BC' }}>{eyebrow.toUpperCase()}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={L.more}
          onPress={() => {
            tap();
            onMore();
          }}
          style={{ width: 44, height: 44, marginVertical: -10, marginRight: -8, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="dots" size={22} strokeWidth={3} color={colors.white} />
        </Pressable>
      </View>
      <Text style={{ fontFamily: fonts[800], fontSize: 15, lineHeight: 21, color: '#EBD9F0' }}>{goal}</Text>
      {children}
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ height: 12, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.2)', overflow: 'hidden' }}>
        <View style={{ width: `${Math.min(1, progress) * 100}%`, height: 12, borderRadius: 999, backgroundColor: colors.accent }} />
      </View>
      <Text style={{ fontFamily: fonts[900], fontSize: 22, color: colors.white }}>{text}</Text>
    </View>
  );
}

/** A next round, with her own plan: her steps for today and this week, to tick. */
function RoundCard() {
  const a = useStore((st) => st.answers);
  const setLaunch = useLaunch();
  const [menu, setMenu] = useState(false);
  const [saying, setSaying] = useState(false);
  const C = s.m4.round.card;
  const { launch } = a;
  const plan = launch.plan!;
  const info = salesInfo(a);
  const res = roundResults(a);
  const day = launchDay(launch.start!, todayKey(), launch.pausedOn);
  const timeUp = day >= launch.days;
  const tasks = planTasks(plan, launch.days, launch.start!);
  const count = planCount(tasks, launch.ticks);
  // A number goal counts sales from the order board. Her own goal counts the steps she did.
  const byNumber = plan.goalKind === 'number';
  const goalWords = info.service ? L.goalService(res.goal) : L.goal(res.goal, plural(info.unit, res.goal));
  const toggle = (key: string) => setLaunch((l) => ({ ticks: l.ticks[key] ? Object.fromEntries(Object.entries(l.ticks).filter(([k]) => k !== key)) : { ...l.ticks, [key]: { at: todayKey() } } }));
  return (
    <View style={{ gap: 12 }}>
      <Hero
        eyebrow={launch.pausedOn ? C.paused(launch.round) : C.eyebrow(launch.round, Math.min(day + 1, launch.days), launch.days)}
        goal={byNumber ? goalWords : plan.goalText || plan.goalVoice ? C.goal(roundGoal(plan, '')) : roundGoal(plan, '')}
        progress={byNumber ? (res.goal ? res.sold / res.goal : 0) : count.of ? count.done / count.of : 0}
        text={byNumber ? (info.service ? L.served(res.sold, res.goal) : L.sold(res.sold, res.goal)) : count.of ? C.steps(count.done, count.of) : C.noSteps}
        onMore={() => setMenu(true)}>
        {!byNumber && plan.goalVoice ? <PlayBar uri={plan.goalVoice} label={s.m4.round.goal.voice} /> : null}
      </Hero>
      {launch.pausedOn ? (
        <PausedBox />
      ) : (
        <TodayBox>
          {timeUp ? (
            <>
              <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 23, color: colors.plum }}>{C.timeUp}</Text>
              <PrimaryButton label={L.lookBack} icon="arrow" grow={false} onPress={() => endAndLookBack(setLaunch)} />
            </>
          ) : (
            <RoundToday tasks={tasks} ticks={launch.ticks} day={day} weekday={fromKey(todayKey()).getDay()} onToggle={toggle} />
          )}
          <SecondaryButton label={C.change} icon="pencil" onPress={() => router.push('/round' as Href)} />
        </TodayBox>
      )}
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Shortcut icon="list" label={L.orders} href="/orders" />
        <Shortcut icon="image" label={L.proud} href="/proud" />
      </View>
      <SecondaryButton label={C.said} icon="mic" onPress={() => setSaying(true)} />
      <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted, textAlign: 'center' }}>{L.kind}</Text>
      {saying && (
        <VoiceSheet
          title={C.said}
          sub={C.saidSub}
          maxSec={60}
          onClose={() => setSaying(false)}
          onKeep={(uri) => {
            // Kept with the round, so it plays back in 4.3 ("What customers said").
            setLaunch((l) => ({ ticks: { ...l.ticks, [`said-${newId()}`]: { at: todayKey(), recording: uri } } }));
            setSaying(false);
          }}
        />
      )}
      <LaunchMenu visible={menu} onClose={() => setMenu(false)} />
    </View>
  );
}

function PausedBox() {
  const setLaunch = useLaunch();
  return (
    <TodayBox>
      <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 23, color: colors.ink }}>{L.pausedText}</Text>
      <PrimaryButton label={L.resume} icon="play" grow={false} onPress={() => setLaunch((l) => ({ start: resumeStart(l.start!, l.pausedOn!, todayKey()), pausedOn: undefined }))} />
    </TodayBox>
  );
}

function FirstLaunchCard() {
  const a = useStore((st) => st.answers);
  const setAnswers = useStore((st) => st.setAnswers);
  const setLaunch = useLaunch();
  const [menu, setMenu] = useState(false);
  const [recording, setRecording] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const launch = a.launch;
  if (!launch.start || launch.ended) return null;

  const info = salesInfo(a);
  const tasks = launchTasks(launch.days);
  const day = launchDay(launch.start, todayKey(), launch.pausedOn);
  const now = todayTask(tasks, launch.ticks, day);
  const res = roundResults(a);
  const timeUp = day >= launch.days;
  const paused = !!launch.pausedOn;
  const progress = Math.min(1, res.goal ? res.sold / res.goal : 0);

  const tick = (key: string, extra: Partial<Answers['launch']['ticks'][string]> = {}) => setLaunch((l) => ({ ticks: { ...l.ticks, [key]: { ...l.ticks[key], at: todayKey(), ...extra } } }));
  const done = (t: LaunchTask) => {
    tick(t.key);
    // The last task opens 4.3 ("Count what's left, and get ready to look back").
    if (t.kind === 'count') endAndLookBack(setLaunch);
  };
  const photo = async (t: LaunchTask) => {
    setError(null);
    const r = await pickPhoto('camera');
    if (r.error) setError(r.error);
    if (!r.uri) return;
    tick(t.key, { photo: r.uri });
    // A photo for her proud wall goes on the wall too.
    if (t.kind === 'proud' || t.kind === 'addProud' || t.kind === 'postAgain') setAnswers((x) => ({ proud: [...x.proud, { id: newId(), uri: r.uri!, at: todayKey() }] }));
  };

  return (
    <View style={{ gap: 12 }}>
      <Hero
        eyebrow={paused ? L.paused : L.eyebrow(Math.min(day + 1, launch.days), launch.days)}
        goal={info.service ? L.goalService(res.goal) : L.goal(res.goal, plural(info.unit, res.goal))}
        progress={progress}
        text={info.service ? L.served(res.sold, res.goal) : L.sold(res.sold, res.goal)}
        onMore={() => setMenu(true)}
      />

      {paused ? (
        <PausedBox />
      ) : (
        <TodayBox>
          {timeUp && (
            <View style={{ gap: 8 }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{L.timeUp}</Text>
              <PrimaryButton label={L.lookBack} icon="arrow" grow={false} onPress={() => endAndLookBack(setLaunch)} />
            </View>
          )}
          {now ? (
            <TaskBody
              task={now.task}
              early={now.early}
              info={info}
              tick={launch.ticks[now.task.key]}
              onDone={() => done(now.task)}
              onRecord={() => setRecording(now.task.key)}
              onPhoto={() => photo(now.task)}
            />
          ) : (
            !timeUp && (
              <View style={{ gap: 8 }}>
                <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{L.allDone}</Text>
                <PrimaryButton label={L.lookBack} icon="arrow" grow={false} onPress={() => endAndLookBack(setLaunch)} />
              </View>
            )
          )}
          {error && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>{error}</Text>}
        </TodayBox>
      )}

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Shortcut icon="list" label={L.orders} href="/orders" />
        <Shortcut icon="image" label={L.proud} href="/proud" />
      </View>
      <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted, textAlign: 'center' }}>{day > 0 && now && now.task.day < day ? L.missed : L.kind}</Text>

      {recording && (
        <VoiceSheet
          title={taskInfo(tasks.find((t) => t.key === recording)!.kind, info).name}
          sub={taskInfo(tasks.find((t) => t.key === recording)!.kind, info).help}
          saved={launch.ticks[recording]?.recording}
          maxSec={60}
          onClose={() => setRecording(null)}
          onKeep={(uri) => {
            tick(recording, { recording: uri });
            setRecording(null);
          }}
          onDelete={() => setLaunch((l) => ({ ticks: { ...l.ticks, [recording]: { ...l.ticks[recording], recording: undefined } } }))}
        />
      )}
      <LaunchMenu visible={menu} onClose={() => setMenu(false)} />
    </View>
  );
}

function TodayBox({ children }: { children: React.ReactNode }) {
  return <View style={[{ gap: 12, padding: 16, borderRadius: 26, backgroundColor: colors.white }, shadow.card]}>{children}</View>;
}

function TaskBody({
  task,
  early,
  info,
  tick,
  onDone,
  onRecord,
  onPhoto,
}: {
  task: LaunchTask;
  early: boolean;
  info: SalesInfo;
  tick?: { recording?: string; photo?: string };
  onDone: () => void;
  onRecord: () => void;
  onPhoto: () => void;
}) {
  const t = taskInfo(task.kind, info);
  return (
    <>
      <Text style={{ fontFamily: fonts[900], fontSize: 13, letterSpacing: 0.8, color: colors.coralText }}>{(early ? L.comingUp(task.day + 1) : L.today).toUpperCase()}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Dot icon={t.icon} bg={colors.coralBg} color={colors.coralText} size={52} iconSize={26} />
        <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 18, lineHeight: 24, color: colors.ink }}>{t.name}</Text>
      </View>
      <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted }}>{early ? `${t.help} ${L.doEarly}` : t.help}</Text>
      {(tick?.recording || tick?.photo) && (
        <Text style={{ fontFamily: fonts[800], fontSize: 13, color: GREEN_TXT }}>{[tick.recording && L.recorded, tick.photo && L.photoKept].filter(Boolean).join(' · ')}</Text>
      )}
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={L.taskDone(t.name)}
          onPress={() => {
            tap();
            onDone();
          }}
          style={({ pressed }) => ({ flex: 1, height: 50, borderRadius: 999, backgroundColor: colors.successFill, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: pressed ? 0.85 : 1 })}>
          <Icon name="check" size={18} strokeWidth={3} color={colors.white} />
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.white }}>{L.done}</Text>
        </Pressable>
        <SmallRound icon="mic" label={L.record} onPress={onRecord} />
        <SmallRound icon="camera" label={L.photo} onPress={onPhoto} />
      </View>
    </>
  );
}

function SmallRound({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        tap();
        onPress();
      }}
      style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: colors.coralBg, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={icon} size={22} color={colors.coralText} />
    </Pressable>
  );
}

function Shortcut({ icon, label, href }: { icon: IconName; label: string; href: Href }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        tap();
        router.push(href);
      }}
      style={({ pressed }) => [{ flex: 1, height: 56, borderRadius: 20, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: pressed ? 0.9 : 1 }, shadow.card]}>
      <Icon name={icon} size={18} color={colors.plum} />
      <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.plum }}>{label}</Text>
    </Pressable>
  );
}

/** Pause or go on, change the length, see all tasks, or end now and look back. */
function LaunchMenu({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const a = useStore((st) => st.answers);
  const setAnswers = useStore((st) => st.setAnswers);
  const setLaunch = useLaunch();
  const [own, setOwn] = useState(false);
  const launch = a.launch;
  if (!launch.start) return null;
  const info = salesInfo(a);
  const tasks = launchTasks(launch.days);
  const setDays = (d: number) => setAnswers((x) => ({ launchDays: d, launch: { ...x.launch, days: d } }));
  const toggle = (key: string) => setLaunch((l) => ({ ticks: l.ticks[key] ? Object.fromEntries(Object.entries(l.ticks).filter(([k]) => k !== key)) : { ...l.ticks, [key]: { at: todayKey() } } }));
  return (
    <Sheet visible={visible} onClose={onClose} title={L.menuTitle} sub={L.kind}>
      {launch.pausedOn ? (
        <PrimaryButton
          label={L.resume}
          icon="play"
          grow={false}
          onPress={() => {
            setLaunch((l) => ({ start: resumeStart(l.start!, l.pausedOn!, todayKey()), pausedOn: undefined }));
            onClose();
          }}
        />
      ) : (
        <SecondaryButton
          label={L.pause}
          icon="pause"
          onPress={() => {
            setLaunch({ pausedOn: todayKey() });
            onClose();
          }}
        />
      )}
      {launch.plan ? (
        <SecondaryButton
          label={s.m4.round.card.change}
          icon="pencil"
          onPress={() => {
            onClose();
            router.push('/round' as Href);
          }}
        />
      ) : (
        <View style={[{ gap: 8, padding: 14, borderRadius: 22, backgroundColor: colors.white }, shadow.card]}>
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>
            {L.change}: {lengthText(launch.days)}
          </Text>
          <LengthSlider days={launch.days} onChange={setDays} onOwn={() => setOwn(true)} />
        </View>
      )}
      {!launch.plan && <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{L.tasksTitle}</Text>}
      <View style={{ gap: 6 }}>
        {(launch.plan ? [] : tasks).map((t) => {
          const ti = taskInfo(t.kind, info);
          const on = !!launch.ticks[t.key];
          return (
            <Pressable
              key={t.key}
              accessibilityRole="checkbox"
              aria-checked={on}
              accessibilityLabel={`${L.dayN(t.day + 1)}. ${ti.name}`}
              onPress={() => {
                tap();
                toggle(t.key);
              }}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 }}>
              <View
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 8,
                  borderWidth: 2,
                  borderColor: on ? colors.successFill : colors.dashed,
                  backgroundColor: on ? colors.successFill : colors.white,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {on && <Icon name="check" size={16} strokeWidth={3.4} color={colors.white} />}
              </View>
              <Text style={{ width: 52, fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{L.dayN(t.day + 1)}</Text>
              <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, color: on ? colors.muted : colors.ink }}>{ti.name}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={{ gap: 4, padding: 14, borderRadius: 22, backgroundColor: ROSE }}>
        <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted }}>{L.endSub}</Text>
        <TextButton
          label={L.end}
          icon="flag"
          color={colors.plum}
          onPress={() => {
            onClose();
            endAndLookBack(setLaunch);
          }}
        />
      </View>
      <OwnLengthSheet visible={own} days={launch.days} onClose={() => setOwn(false)} onSave={setDays} />
    </Sheet>
  );
}
