import { Redirect, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { BottomBar, Icon, IconName, PlayBar, PrimaryButton, Screen, tap, TextButton, Title, TopBar, VoiceSheet } from '@/components';
import { removeMedia } from '@/files';
import { ChoiceCard, goalText } from '@/lessons/m4/l41';
import { tryIdeas } from '@/lessons/m4/l43';
import { PlanBox, roundGoal } from '@/lessons/m4/round';
import { dayBoxes, planTasks, suggestView, weeksOf } from '@/lessons/m4/sales';
import { Box, endText, LengthPicker, lengthText, M4Note, salesInfo, SmallAction, startLaunch, TextSheet, todayKey } from '@/lessons/m4/ui';
import { Pill } from '@/lessons/m2/ui';
import { MoneyRow } from '@/lessons/m3/ui';
import { byWork } from '@/lessons/work';
import { s } from '@/strings';
import { Answers, launchRunning, PlanStep, RoundDraft, RoundPlan, RoundView, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

// "Do another round" (4.4; user decision, 22 December 2026): she picks a goal and a time, then writes her own plan.
// The app only gives the template: a box for each day, for each week, or both. Every tap is saved (answers.nextRound).
// The same pages change the plan of a round that is running ("Change my plan" on Home). Those taps go straight into the running plan.

const R = s.m4.round;
const PAGES = 5;
const PLAN_PAGE = 3;

const freshDraft = (a: Answers): RoundDraft => ({ goal: salesInfo(a).goal, days: a.launchDays, page: 0, day: {}, week: {} });

/** The plan inside a draft, ready to keep with the launch. A number goal is also her goal on the order board. */
const planOf = (d: RoundDraft): RoundPlan => ({ goalKind: d.goalKind, goal: d.goal, goalText: d.goalText, goalVoice: d.goalVoice, view: d.view ?? 'day', day: d.day, week: d.week });
const goalOf = (a: Answers, plan: RoundPlan) => (plan.goalKind === 'number' ? { plan: { ...a.plan, goal: plan.goal, batch: plan.goal } } : {});

export default function Round() {
  const a = useStore((st) => st.answers);
  const setAnswers = useStore((st) => st.setAnswers);
  const running = launchRunning(a);
  const [editPage, setEditPage] = useState(PLAN_PAGE);
  // The last look of the page while it closes, after "Start my next round".
  const [closing, setClosing] = useState<RoundDraft>();
  const draft: RoundDraft | undefined = closing ?? (running && a.launch.plan ? { ...a.launch.plan, days: a.launch.days, page: editPage, edit: true } : a.nextRound);
  const learn = a.path === 'learn';
  // The first launch is running: there is nothing to plan yet.
  const busy = running && !a.launch.plan;
  const fresh = !draft && !learn && !busy;
  useEffect(() => {
    if (fresh) setAnswers((x) => ({ nextRound: freshDraft(x) }));
  }, [fresh, setAnswers]);

  if (learn) return <Redirect href="/home" />;
  const leave = () => (router.canGoBack() ? router.back() : router.replace('/home'));
  if (busy)
    return (
      <Screen
        bottom={
          <BottomBar>
            <PrimaryButton label={R.running.home} icon="home" onPress={() => router.replace('/home')} />
          </BottomBar>
        }>
        <TopBar label={R.top} onBack={leave} />
        <Title sub={R.running.text}>{R.running.title}</Title>
      </Screen>
    );
  if (!draft) return null;

  const set = ({ page, ...patch }: Partial<RoundDraft>) => {
    if (!draft.edit) return setAnswers((x) => ({ nextRound: { ...(x.nextRound ?? draft), ...patch, ...(page === undefined ? {} : { page }) } }));
    if (page !== undefined) setEditPage(page);
    if (!Object.keys(patch).length) return;
    setAnswers((x) => {
      const d = { ...draft, ...x.launch.plan, days: x.launch.days, ...patch };
      const plan = planOf(d);
      return { ...goalOf(x, plan), launchDays: d.days, launch: { ...x.launch, plan, days: d.days } };
    });
  };
  const start = () => {
    if (closing) return;
    setClosing(draft);
    const plan = planOf(draft);
    setAnswers((x) => ({ ...goalOf(x, plan), launchDays: draft.days, ...startLaunch({ ...x, launchDays: draft.days }, plan), nextRound: undefined }));
    leave();
  };
  const to = (page: number) => set({ page });
  // While she changes a running plan, the goal, time and view pages are side trips from the plan page.
  const side = !!draft.edit && draft.page < PLAN_PAGE;
  const back = () => (side ? to(PLAN_PAGE) : draft.page > (draft.edit ? PLAN_PAGE : 0) ? to(draft.page - 1) : leave());
  const props: PageProps = { a, d: draft, set, next: () => (draft.edit && !side ? leave() : to(side ? PLAN_PAGE : draft.page + 1)), back, start };
  const Page = [GoalPage, TimePage, ViewPage, PlanPage, ReadyPage][draft.page] ?? GoalPage;
  return <Page key={draft.page} {...props} />;
}

type PageProps = { a: Answers; d: RoundDraft; set: (p: Partial<RoundDraft>) => void; next: () => void; back: () => void; start: () => void };

function Top({ d, back }: { d: RoundDraft; back: () => void }) {
  return <TopBar label={d.edit ? R.card.change : `${R.top} · ${R.page(d.page + 1, PAGES)}`} onBack={back} />;
}

function Go({ onPress, text = s.common.next, icon = 'arrow', disabled, skip }: { onPress: () => void; text?: string; icon?: IconName; disabled?: boolean; skip?: [string, () => void] }) {
  return (
    <BottomBar>
      <PrimaryButton label={text} icon={icon} onPress={onPress} disabled={disabled} />
      {skip && <TextButton label={skip[0]} onPress={skip[1]} />}
    </BottomBar>
  );
}

/** 1. My next goal: a number, or her own (tap, say or write). */
function GoalPage({ a, d, set, next, back }: PageProps) {
  const [say, setSay] = useState(false);
  const [write, setWrite] = useState(false);
  const info = salesInfo(a);
  const G = R.goal;
  const ok = d.goalKind === 'number' || (d.goalKind === 'own' && (!!d.goalText || !!d.goalVoice));
  return (
    <Screen bottom={<Go onPress={next} disabled={!ok} skip={ok ? undefined : [G.skip, () => (set({ goalKind: undefined }), next())]} />}>
      <Top d={d} back={back} />
      <Title size={24} sub={G.sub}>
        {G.title}
      </Title>
      <View style={{ gap: 10 }}>
        <ChoiceCard icon={G.number[0] as IconName} title={G.number[1]} sub={byWork(G.number[2], info.work)} on={d.goalKind === 'number'} onPress={() => set({ goalKind: 'number' })} />
        {d.goalKind === 'number' && (
          <Box style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16, paddingVertical: 18 }}>
            <Step icon="minus" label={s.m4.length.less} disabled={d.goal <= 1} onPress={() => set({ goal: Math.max(1, d.goal - 1) })} />
            <Text accessibilityLiveRegion="polite" style={{ minWidth: 150, textAlign: 'center', fontFamily: fonts[900], fontSize: 24, lineHeight: 30, color: colors.coral }}>
              {goalText({ ...info, goal: d.goal })}
            </Text>
            <Step icon="plus" label={s.m4.length.more} onPress={() => set({ goal: Math.min(999, d.goal + 1) })} />
          </Box>
        )}
        <ChoiceCard icon={G.own[0] as IconName} title={G.own[1]} sub={G.own[2]} on={d.goalKind === 'own'} onPress={() => set({ goalKind: 'own' })} />
        {d.goalKind === 'own' && (
          <Box style={{ gap: 12 }}>
            {d.goalText && !(G.ideas as readonly string[]).includes(d.goalText) ? <Text style={{ fontFamily: fonts[900], fontSize: 18, lineHeight: 24, color: colors.ink }}>“{d.goalText}”</Text> : null}
            {d.goalVoice ? <PlayBar uri={d.goalVoice} label={G.voice} /> : null}
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <SmallAction icon="mic" text={R.step.say} onPress={() => setSay(true)} />
              <SmallAction icon="pencil" text={R.step.write} onPress={() => setWrite(true)} />
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {G.ideas.map((t) => (
                <Pill key={t} label={t} grow={false} icon={d.goalText === t ? 'check' : undefined} on={d.goalText === t} onPress={() => set({ goalText: d.goalText === t ? undefined : t })} />
              ))}
            </View>
          </Box>
        )}
      </View>
      {say && (
        <VoiceSheet
          title={G.title}
          saved={d.goalVoice}
          maxSec={30}
          onClose={() => setSay(false)}
          onKeep={(uri) => {
            set({ goalVoice: uri });
            setSay(false);
          }}
          onDelete={() => {
            removeMedia(d.goalVoice);
            set({ goalVoice: undefined });
          }}
        />
      )}
      <TextSheet visible={write} title={G.title} value={d.goalText} onClose={() => setWrite(false)} onSave={(v) => set({ goalText: v })} max={80} />
    </Screen>
  );
}

function Step({ icon, label, onPress, disabled }: { icon: IconName; label: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={() => {
        tap();
        onPress();
      }}
      style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: '#F3E6EE', alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.4 : 1 }}>
      <Icon name={icon} size={24} color={colors.plum} />
    </Pressable>
  );
}

/** 2. How long? The same week slider as the first launch. */
function TimePage({ d, set, next, back }: PageProps) {
  return (
    <Screen bottom={<Go onPress={next} />}>
      <Top d={d} back={back} />
      <Title size={24} sub={R.time.sub}>
        {R.time.title}
      </Title>
      <LengthPicker days={d.days} onChange={(days) => set({ days })} />
      {!d.edit && <M4Note icon="calendar" tone="green" text={s.m4.length.ends(endText(d.days))} />}
    </Screen>
  );
}

/** 3. Day by day or week by week (big), or both (a little smaller). */
function ViewPage({ d, set, next, back }: PageProps) {
  const V = R.view;
  const good = suggestView(d.days);
  const big = (v: RoundView, size: 'big' | 'small') => {
    const [icon, t, sub] = V[v];
    const on = d.view === v;
    const isBig = size === 'big';
    return (
      <Pressable
        key={v}
        accessibilityRole="radio"
        aria-selected={on}
        accessibilityLabel={`${t}. ${sub}${good === v ? `. ${V.good}` : ''}`}
        onPress={() => {
          tap();
          set({ view: v });
        }}
        style={[
          { alignItems: 'center', justifyContent: isBig ? 'flex-start' : 'center', gap: 8, backgroundColor: on ? colors.accentBg : colors.white },
          isBig ? { flex: 1, minHeight: 210, paddingVertical: 18, paddingHorizontal: 12, borderRadius: 28 } : { alignSelf: 'center', width: '88%', minHeight: 92, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 24 },
          shadow.card,
          on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
        ]}>
        {isBig && (
          <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: '#E7DDF4', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={icon as IconName} size={32} color={colors.plum} />
          </View>
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          {!isBig && <Icon name={icon as IconName} size={22} color={colors.plum} />}
          <Text style={{ fontFamily: fonts[900], fontSize: isBig ? 19 : 17, color: colors.ink, textAlign: 'center' }}>{t}</Text>
        </View>
        <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted, textAlign: 'center' }}>{sub}</Text>
        {good === v && (
          <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: '#DDF0E5' }}>
            <Text style={{ fontFamily: fonts[800], fontSize: 12, color: '#2F7A55', textAlign: 'center' }}>{V.good}</Text>
          </View>
        )}
      </Pressable>
    );
  };
  return (
    <Screen bottom={<Go onPress={next} disabled={!d.view} />}>
      <Top d={d} back={back} />
      <Title size={24} sub={V.sub}>
        {V.title}
      </Title>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        {big('day', 'big')}
        {big('week', 'big')}
      </View>
      {big('both', 'small')}
    </Screen>
  );
}

/** 4. The empty template. She fills in what she wants; empty boxes are OK. */
function PlanPage({ a, d, set, next, back }: PageProps) {
  const P = R.plan;
  const view = d.view ?? 'day';
  const tries = tryIdeas(a);
  const setDay = (k: number, v: PlanStep[]) => set({ day: { ...d.day, [k]: v } });
  const setWeek = (k: number, v: PlanStep[]) => set({ week: { ...d.week, [k]: v } });
  const head = (t: string) => (
    <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 20, color: colors.plum }}>
      {t}
    </Text>
  );
  return (
    <Screen bottom={<Go onPress={next} text={d.edit ? R.ready.save : P.next} icon={d.edit ? 'check' : 'arrow'} />}>
      <Top d={d} back={back} />
      <Title size={24} sub={P.sub}>
        {P.title}
      </Title>
      {tries.length > 0 && <M4Note icon="bulb" text={`${s.m4.next.againTries}: ${tries.join(', ')}`} />}
      {view !== 'day' && (
        <View style={{ gap: 10 }}>
          {view === 'both' && head(P.weeks)}
          {Array.from({ length: weeksOf(d.days) }, (_, w) => (
            <PlanBox key={w} title={P.weekN(w + 1)} prompt={P.inWeek(w + 1)} steps={d.week[w] ?? []} onChange={(v) => setWeek(w, v)} />
          ))}
        </View>
      )}
      {view !== 'week' && (
        <View style={{ gap: 10 }}>
          {view === 'both' && head(P.days)}
          {d.days > 7 && <M4Note icon="refresh" tone="rose" text={P.repeats} />}
          {dayBoxes(d.days, (d.edit && a.launch.start) || todayKey()).map((k) => (
            <PlanBox key={k} title={R.weekdays[k]} prompt={P.onDay(R.weekdays[k])} steps={d.day[k] ?? []} onChange={(v) => setDay(k, v)} />
          ))}
        </View>
      )}
      {d.edit && <Changes to={(page) => set({ page })} />}
    </Screen>
  );
}

/** While the round is running: change the goal, the time or the way of planning too. */
function Changes({ to }: { to: (page: number) => void }) {
  const rows: [IconName, string, number][] = [
    ['flag', R.goal.title, 0],
    ['calendar', R.time.title, 1],
    ['list', R.view.title, 2],
  ];
  return (
    <Box style={{ gap: 0, paddingVertical: 6 }}>
      {rows.map(([icon, t, page]) => (
        <Pressable
          key={t}
          accessibilityRole="button"
          accessibilityLabel={t}
          onPress={() => {
            tap();
            to(page);
          }}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48 }}>
          <Icon name={icon} size={20} color={colors.plum} />
          <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 16, color: colors.plum }}>{t}</Text>
          <Icon name="pencil" size={18} color={colors.muted} />
        </Pressable>
      ))}
    </Box>
  );
}

/** 5. Ready: her plan in short, then "Start my next round". */
function ReadyPage({ a, d, back, start }: PageProps) {
  const Y = R.ready;
  const info = salesInfo(a);
  const view = d.view ?? 'day';
  // Each step once, also when it comes back every week.
  const steps = new Set(planTasks({ day: d.day, week: d.week, view }, d.days, todayKey()).map((t) => t.step.id)).size;
  const rows: [string, string][] = [
    [Y.goal, roundGoal(d, goalText({ ...info, goal: d.goal }))],
    [Y.time, lengthText(d.days)],
    [Y.plan, R.view[view][1]],
    [Y.steps, String(steps)],
  ];
  return (
    <Screen bottom={<Go onPress={start} text={Y.start} icon="rocket" />}>
      <Top d={d} back={back} />
      <Title size={24} sub={Y.sub}>
        {Y.title}
      </Title>
      <Box style={{ gap: 0, paddingVertical: 6 }}>
        {rows.map(([l, v], i) => (
          <MoneyRow key={l} left={l} right={<Text style={{ flexShrink: 1, textAlign: 'right', fontFamily: fonts[900], fontSize: 15, color: colors.ink }}>{v}</Text>} line={i < rows.length - 1} />
        ))}
      </Box>
      {d.goalKind === 'own' && d.goalVoice && <PlayBar uri={d.goalVoice} label={R.goal.voice} />}
      {steps === 0 && <M4Note icon="heart" tone="rose" text={Y.noSteps} />}
      <M4Note icon="rocket" tone="green" text={Y.onHome} />
    </Screen>
  );
}
