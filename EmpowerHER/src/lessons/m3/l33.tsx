import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { BottomBar, Eyebrow, Icon, IconName, ListenButton, PrimaryButton, Screen, SecondaryButton, tap, Title, TopBar, WatchedStrip, Words } from '@/components';
import { s } from '@/strings';
import { Purse, SmallJar, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from '../engine';
import { Jar } from '../m2/l23';
import { Dot, FillSheet, Note, WhiteCard, YELLOW_BG } from '../m2/ui';
import { useWork } from '../work';
import { sheetView } from './l32';
import { dayKey, fromKey, jarWeekNow, jarWeeks, rm, splitSales, total } from './money';
import { AmountSheet, Choice, Feedback, GREEN_BG, GREEN_TXT, JarArt, ROSE, TeachCard } from './ui';

// Lesson 3.3 Saving for good and bad weeks (curriculum.md section 5). Screens P13 to P16.

const P = s.m3.purses;
// Mariam's week (curriculum.md 3.3 step 4): RM240 of sales, RM120 for the next batch, RM70 her pay.
const SALES = 240;
const NEXT_BATCH = 120;
const PAY = 70;

// Recap: her price and profit per item from 3.2.
export function PriceRecap({ id, beat, next, back }: LessonCtx) {
  const ps = useStore((st) => st.answers.priceSheet);
  const work = useWork();
  const v = sheetView(ps, work);
  const has = ps.saved && v.price !== undefined && v.profit1 !== undefined;
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Eyebrow size={15}>{s.recap.eyebrow}</Eyebrow>
      <Title size={24} sub={s.m3.priceRecap.sub}>
        {s.m3.priceRecap.title}
      </Title>
      {has ? (
        <WhiteCard style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Dot icon="tag" bg={colors.coralBg} color={colors.coralText} size={48} iconSize={24} />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={{ fontFamily: fonts[900], fontSize: 19, color: colors.plum }}>{v.product}</Text>
            <Text style={{ fontFamily: fonts[800], fontSize: 15, lineHeight: 21, color: colors.ink }}>{s.m3.priceRecap.line(rm(v.price!), v.unit, rm(v.profit1!))}</Text>
          </View>
        </WhiteCard>
      ) : (
        <Note icon="star" tone="lilac" text={s.m3.priceRecap.none} />
      )}
    </Screen>
  );
}

// Why save? A story, with pictures and audio, then 3 teaching points.
export function StoryScreen({ id, beat, next, back }: LessonCtx) {
  const st = s.m3.story;
  const tints: [string, string][] = [
    [YELLOW_BG, '#7A5600'],
    ['#EEF0FA', '#3F4C8A'],
    [GREEN_BG, GREEN_TXT],
    [colors.coralBg, colors.coralText],
  ];
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <WatchedStrip text={s.lesson.watch['3.3'][0]} onPress={back} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <View style={{ flex: 1 }}>
          <Title size={24}>{st.title}</Title>
        </View>
        <ListenButton label={`${s.common.listen}: ${st.title}`} />
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {st.frames.map(([icon, text], i) => (
          <View key={text} style={[{ width: '48.5%', flexGrow: 1, gap: 8, padding: 12, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
            <View style={{ height: 64, borderRadius: 14, backgroundColor: tints[i][0], alignItems: 'center', justifyContent: 'center' }}>
              {icon === 'jar' ? <JarArt size={44} /> : <Icon name={icon as IconName} size={34} color={tints[i][1]} />}
            </View>
            <Text style={{ fontFamily: fonts[800], fontSize: 14, lineHeight: 19, color: colors.ink }}>{text}</Text>
          </View>
        ))}
      </View>
      <WhiteCard style={{ gap: 10 }}>
        {st.points.map((p, n) => (
          <View key={p} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
            <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: colors.plum, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 14, color: colors.white }}>{n + 1}</Text>
            </View>
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 21, color: colors.ink }}>{p}</Text>
          </View>
        ))}
      </WhiteCard>
    </Screen>
  );
}

function PurseBox({ name, icon, amount, lines, bg, color }: { name: string; icon: IconName; amount?: number; lines: string[]; bg: string; color: string }) {
  return (
    <View style={{ flex: 1, gap: 6, paddingVertical: 14, paddingHorizontal: 12, borderRadius: 24, backgroundColor: bg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Dot icon={icon} bg={colors.white} color={color} size={36} iconSize={18} />
        <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 15, lineHeight: 19, color }}>{name}</Text>
      </View>
      <Text style={{ fontFamily: fonts[900], fontSize: 26, color }}>{amount === undefined ? '?' : rm(amount)}</Text>
      {lines.map((l) => (
        <Words key={l} style={{ fontFamily: fonts[700], fontSize: 13, lineHeight: 18, color: colors.ink }}>
          {l}
        </Words>
      ))}
    </View>
  );
}

// P13: two purses. Mariam's RM240 is split: RM120 next batch and RM50 for later stay in business; RM70 is her pay.
export function PursesScreen({ id, beat, next, back }: LessonCtx) {
  const split = useStore((st) => !!st.answers.pursesSplit);
  const setAnswers = useStore((st) => st.setAnswers);
  const m = splitSales(SALES, NEXT_BATCH, PAY);
  return (
    <Screen
      bottom={
        <BottomBar>
          {split ? <PrimaryButton label={s.common.next} icon="arrow" onPress={next} /> : <PrimaryButton label={P.split} icon="arrow" onPress={() => setAnswers({ pursesSplit: true })} />}
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={P.sub}>
        {P.title}
      </Title>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={P.sold(rm(SALES))}
        disabled={split}
        onPress={() => {
          tap();
          setAnswers({ pursesSplit: true });
        }}
        style={[{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
        <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Jar w={36} />
        </View>
        <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.ink }}>{P.sold(rm(SALES))}</Text>
      </Pressable>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <PurseBox
          name={P.business}
          icon="shop"
          amount={split ? m.business : undefined}
          lines={split ? [P.nextBatch(rm(m.nextBatch)), P.later(rm(m.later))] : [P.businessText]}
          bg="#F7F1FA"
          color={colors.plum}
        />
        <PurseBox name={P.home} icon="home" amount={split ? m.pay : undefined} lines={split ? [P.pay, P.same] : [P.homeText]} bg="#F2FAF5" color={GREEN_TXT} />
      </View>
      {split && (
        <>
          <Feedback tone="try" head={P.ruleTitle} text={P.rule} />
          <TeachCard icon="help" title={P.why} tint="lilac" />
          <Note icon="wallet" tone="lilac" text={P.how} />
          <Note icon="heart" tone="lilac" text={P.start} />
        </>
      )}
    </Screen>
  );
}

// Two purses quiz: "A customer pays RM12. Which purse?" and "RM5 for a school trip. Which purse?"
export function PurseQuizScreen({ id, beat, next, back }: LessonCtx) {
  const answers = useStore((st) => st.answers.purseQuiz);
  const setAnswers = useStore((st) => st.setAnswers);
  const pick = (q: number, p: Purse) =>
    setAnswers((a) => {
      const list = [...a.purseQuiz];
      while (list.length < P.quiz.length) list.push(null);
      list[q] = p;
      return { purseQuiz: list };
    });
  const done = P.quiz.every((_, q) => !!answers[q]);
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" disabled={!done} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24}>{P.quizTitle}</Title>
      {P.quiz.map((q, n) => {
        const a = answers[n];
        return (
          <View key={q.q} style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, lineHeight: 23, color: colors.plum }}>{q.q}</Text>
              <ListenButton flat size={40} label={`${s.common.listen}: ${q.q}`} />
            </View>
            <View style={{ gap: 8 }}>
              {(['business', 'home'] as const).map((p) => (
                <Choice
                  key={p}
                  icon={p === 'business' ? 'shop' : 'home'}
                  title={p === 'business' ? P.business : P.home}
                  on={a === p}
                  tone={a === p && p === q.answer ? 'good' : undefined}
                  onPress={() => pick(n, p)}
                />
              ))}
            </View>
            {a && <Feedback tone={a === q.answer ? 'good' : 'try'} head={a === q.answer ? q.yes : q.try} />}
          </View>
        );
      })}
    </Screen>
  );
}

const WEEK = s.m3.week;
/** What to do in a bad week, in words that fit her work. */
const useBadItems = () => (useWork() === 'service' ? WEEK.badItemsService : WEEK.badItems);

function WeekOption({ text, on, onPress }: { text: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      aria-checked={on}
      accessibilityLabel={text}
      onPress={() => {
        tap();
        onPress();
      }}
      style={[
        { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 14, backgroundColor: colors.white },
        on && { outlineWidth: 2.5, outlineStyle: 'solid', outlineColor: colors.accent },
      ]}>
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: 7,
          borderWidth: 2,
          borderColor: on ? colors.successFill : colors.dashed,
          backgroundColor: on ? colors.successFill : colors.white,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {on && <Icon name="check" size={14} strokeWidth={3.4} color={colors.white} />}
      </View>
      <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, lineHeight: 18, color: colors.ink }}>{text}</Text>
    </Pressable>
  );
}

// P14: good week, bad week. She taps what she will do. Never: a loan shark.
export function WeekScreen({ id, beat, next, back }: LessonCtx) {
  const plan = useStore((st) => st.answers.weekPlan);
  const badItems = useBadItems();
  const setAnswers = useStore((st) => st.setAnswers);
  const toggle = (side: 'good' | 'bad', k: string) =>
    setAnswers((a) => {
      const list = a.weekPlan[side];
      return { weekPlan: { ...a.weekPlan, [side]: list.includes(k) ? list.filter((x) => x !== k) : [...list, k] } };
    });
  const cols = [
    { side: 'good' as const, name: WEEK.good, icon: 'sun' as IconName, bg: '#FFF6E0', fg: '#7A5600', items: WEEK.goodItems },
    { side: 'bad' as const, name: WEEK.bad, icon: 'rain' as IconName, bg: '#EEF0FA', fg: '#3F4C8A', items: badItems },
  ];
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={WEEK.sub}>
        {WEEK.title}
      </Title>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        {cols.map((c) => (
          <View key={c.side} style={{ flex: 1, gap: 8, paddingVertical: 12, paddingHorizontal: 10, borderRadius: 24, backgroundColor: c.bg }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Icon name={c.icon} size={20} color={c.fg} />
              <Text style={{ fontFamily: fonts[900], fontSize: 16, color: c.fg }}>{c.name}</Text>
            </View>
            {c.items.map(([k, t]) => (
              <WeekOption key={k} text={t} on={plan[c.side].includes(k)} onPress={() => toggle(c.side, k)} />
            ))}
          </View>
        ))}
      </View>
      <Note icon="warn" text={WEEK.notLoan} />
    </Screen>
  );
}

const JAR = s.m3.jar;

/** Her jar's name: a picture card's words, or her own. */
export const jarName = (jar: SmallJar) => (jar.name ? (JAR.names.find(([k]) => k === jar.name)?.[3] ?? jar.name) : JAR.myJar);
/** Her saving goal: a quick button's words, or her own. */
export const jarGoal = (jar: SmallJar) => (jar.goal ? (JAR.goals.find(([k]) => k === jar.goal)?.[1] ?? jar.goal) : undefined);

// P15: name and start my jar.
export function JarScreen({ id, beat, next, back }: LessonCtx) {
  const jar = useStore((st) => st.answers.jar);
  const setAnswers = useStore((st) => st.setAnswers);
  const [sheet, setSheet] = useState<'name' | 'goal' | null>(null);
  const set = (patch: Partial<SmallJar>) => setAnswers((a) => ({ jar: { ...a.jar, ...patch } }));
  const isOwnName = !!jar.name && !JAR.names.some(([k]) => k === jar.name);
  const isOwnGoal = !!jar.goal && !JAR.goals.some(([k]) => k === jar.goal);

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton
            label={JAR.start}
            icon="check"
            onPress={() => {
              // Keep the start day if she already started; otherwise today.
              if (!jar.start) set({ start: dayKey(new Date()) });
              next();
            }}
          />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={JAR.sub}>
        {JAR.title}
      </Title>
      <WhiteCard style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12 }}>
        <JarArt size={56} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{JAR.myJar}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 22, lineHeight: 27, color: colors.plum }}>{jarName(jar)}</Text>
        </View>
      </WhiteCard>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {JAR.names.map(([k, icon, short]) => {
          const on = k === 'other' ? isOwnName : jar.name === k;
          return (
            <Pressable
              key={k}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={short}
              onPress={() => {
                tap();
                if (k === 'other') setSheet('name');
                else set({ name: k });
              }}
              style={[
                { width: '31%', flexGrow: 1, height: 76, borderRadius: 20, alignItems: 'center', justifyContent: 'center', gap: 4, backgroundColor: on ? colors.accentBg : colors.white },
                shadow.card,
                on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
              ]}>
              <Icon name={icon as IconName} size={24} color={colors.plum} />
              <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{short}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{JAR.howMuch}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {JAR.goals.map(([k, t]) => {
          const on = k === 'own' ? isOwnGoal : jar.goal === k;
          return (
            <Pressable
              key={k}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={on && k === 'own' ? `${t}: ${jar.goal}` : t}
              onPress={() => {
                tap();
                if (k === 'own') setSheet('goal');
                else set({ goal: k });
              }}
              style={[
                { minHeight: 44, paddingHorizontal: 14, borderRadius: 999, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? colors.accentBg : colors.white },
                shadow.card,
                on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
              ]}>
              <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>{on && k === 'own' ? jar.goal : t}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted }}>{JAR.anyAmount}</Text>
      <Note icon="heart" tone="lilac" text={JAR.safe} />
      <FillSheet visible={sheet === 'name'} title={JAR.ownTitle} sub={JAR.ownField} value={isOwnName ? jar.name : undefined} onClose={() => setSheet(null)} onSave={(t) => t && set({ name: t })} />
      <FillSheet
        visible={sheet === 'goal'}
        title={JAR.ownGoalTitle}
        sub={JAR.ownGoalField}
        value={isOwnGoal ? jar.goal : undefined}
        onClose={() => setSheet(null)}
        onSave={(t) => t && set({ goal: t })}
      />
    </Screen>
  );
}

function PlanList({ title, icon, color, items }: { title: string; icon: IconName; color: string; items: string[] }) {
  return (
    <View style={{ gap: 4 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Icon name={icon} size={18} color={color} />
        <Text style={{ fontFamily: fonts[900], fontSize: 15, color }}>{title}</Text>
      </View>
      {items.length ? (
        items.map((t) => (
          <Text key={t} style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.ink }}>
            · {t}
          </Text>
        ))
      ) : (
        <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted }}>{s.m3.savingPlan.nothing}</Text>
      )}
    </View>
  );
}

/** Her saving plan (3.3 Show, and My Kit): two purses, good week and bad week, and her jar. */
export function SavingPlanCard() {
  const badItems = useBadItems();
  const a = useStore((st) => st.answers);
  const sp = s.m3.savingPlan;
  const pick = (items: readonly (readonly [string, string])[], ids: string[]) => items.filter(([k]) => ids.includes(k)).map(([, t]) => t);
  const good = pick(WEEK.goodItems, a.weekPlan.good);
  const bad = pick(badItems, a.weekPlan.bad);
  const goal = jarGoal(a.jar);
  return (
    <>
      <WhiteCard style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12 }}>
        <JarArt size={52} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{sp.jar}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 20, lineHeight: 25, color: colors.plum }}>{jarName(a.jar)}</Text>
          {goal ? <Text style={{ fontFamily: fonts[800], fontSize: 14, color: GREEN_TXT }}>{goal}</Text> : null}
        </View>
      </WhiteCard>
      <TeachCard icon="wallet" title={sp.purses} text={sp.pursesText} tint="lilac" />
      <WhiteCard style={{ gap: 12 }}>
        <PlanList title={sp.good} icon="sun" color="#7A5600" items={good} />
        <PlanList title={sp.bad} icon="rain" color="#3F4C8A" items={bad} />
      </WhiteCard>
    </>
  );
}

// 3.3 Show: her saving plan.
export function SavingPlanScreen({ id, beat, next, back }: LessonCtx) {
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.m3.savingPlan.save} icon="check" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.m3.savingPlan.sub}>
        {s.m3.savingPlan.title}
      </Title>
      <SavingPlanCard />
    </Screen>
  );
}

// ---- P16: the small jar challenge on Home (4 weeks). ----

const SJ = s.m3.smallJar;

const dayName = (key: string) => fromKey(key).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

/** The small jar card on Home. One tap ticks a day. Amounts are optional and only shown as a private total. Missed days are never shown as failures. */
export function JarCard() {
  const jar = useStore((st) => st.answers.jar);
  const setAnswers = useStore((st) => st.setAnswers);
  const [amountFor, setAmountFor] = useState<string | null>(null);
  // Hidden each time Home opens: others may see the screen on a shared phone.
  const [showTotal, setShowTotal] = useState(false);
  const today = dayKey(new Date());
  const set = (f: (j: SmallJar) => Partial<SmallJar>) => setAnswers((a) => ({ jar: { ...a.jar, ...f(a.jar) } }));
  const start = (key = today) => set(() => ({ start: key, days: [], amounts: {} }));

  if (!jar.start) {
    return (
      <View style={[{ gap: 12, padding: 16, borderRadius: 28, backgroundColor: colors.white }, shadow.card]}>
        <JarHead title={jarName(jar)} sub={SJ.title} />
        <Text style={{ fontFamily: fonts[800], fontSize: 15, color: GREEN_TXT }}>{SJ.none}</Text>
        <PrimaryButton label={JAR.start} icon="check" grow={false} onPress={() => start()} />
      </View>
    );
  }

  const weeks = jarWeeks(jar.start);
  const now = jarWeekNow(jar.start, today);
  const inChallenge = new Set(weeks.flat());
  const ticked = jar.days.filter((d) => inChallenge.has(d));
  const amounts = ticked.map((d) => jar.amounts[d]).filter((n): n is number => n !== undefined);
  const sum = total(amounts);
  const savedToday = jar.days.includes(today);
  const over = now > 4;

  const toggle = (key: string) =>
    set((j) => {
      if (j.days.includes(key)) {
        const amounts = { ...j.amounts };
        delete amounts[key];
        return { days: j.days.filter((d) => d !== key), amounts };
      }
      return { days: [...j.days, key] };
    });
  const setAmount = (key: string, n: number | undefined) =>
    set((j) => {
      const amounts = { ...j.amounts };
      if (n === undefined) delete amounts[key];
      else amounts[key] = n;
      return { amounts, days: j.days.includes(key) ? j.days : [...j.days, key] };
    });

  return (
    <View style={[{ gap: 12, padding: 16, borderRadius: 28, backgroundColor: colors.white }, shadow.card]}>
      <JarHead title={jarName(jar)} sub={over ? SJ.title : SJ.week(now)} />
      <View accessibilityRole="list" style={{ gap: 5 }}>
        <View style={{ flexDirection: 'row', gap: 5 }}>
          <View style={{ width: 26 }} />
          {SJ.days.map((d, i) => (
            <Text key={i} style={{ flex: 1, textAlign: 'center', fontFamily: fonts[900], fontSize: 12, color: colors.muted }}>
              {d}
            </Text>
          ))}
        </View>
        {weeks.slice(0, Math.min(now, 4)).map((w, wi) => (
          <View key={w[0]} style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}>
            <Text style={{ width: 26, fontFamily: fonts[900], fontSize: 12, color: colors.muted }}>{SJ.weekLabel(wi + 1)}</Text>
            {w.map((key) => {
              const on = jar.days.includes(key);
              // Days before she started, and days to come, are quiet: never shown as missed.
              const future = key > today || key < jar.start!;
              const isToday = key === today;
              return (
                <Pressable
                  key={key}
                  accessibilityRole="checkbox"
                  aria-checked={on}
                  accessibilityLabel={on ? SJ.dayDone(dayName(key)) : SJ.day(dayName(key))}
                  disabled={future}
                  onPress={() => {
                    tap();
                    toggle(key);
                  }}
                  style={{
                    flex: 1,
                    height: 36,
                    borderRadius: 10,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: on ? colors.successFill : future ? '#FBF3F7' : isToday ? colors.white : ROSE,
                    borderWidth: isToday && !on ? 2.5 : 0,
                    borderColor: colors.accent,
                  }}>
                  {on ? <Icon name="check" size={18} strokeWidth={3} color={colors.white} /> : isToday ? <Icon name="plus" size={16} strokeWidth={3} color={colors.coralText} /> : null}
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
      <Text style={{ fontFamily: fonts[800], fontSize: 15, color: GREEN_TXT }}>{over ? SJ.finished(ticked.length) : ticked.length ? SJ.saved(ticked.length) : SJ.none}</Text>
      {sum > 0 && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={showTotal ? `${SJ.total(rm(sum))} ${SJ.hideTotal}` : SJ.showTotal}
          onPress={() => {
            tap();
            setShowTotal(!showTotal);
          }}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44 }}>
          <Icon name="eye" size={18} color={colors.plum} />
          <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.plum }}>{showTotal ? SJ.total(rm(sum)) : SJ.showTotal}</Text>
          {showTotal && <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{SJ.hideTotal}</Text>}
        </Pressable>
      )}
      {over ? (
        <View style={{ gap: 8 }}>
          <PrimaryButton label={SJ.again} icon="refresh" grow={false} onPress={() => start()} />
          <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{SJ.againAnyDay}</Text>
        </View>
      ) : (
        <View style={{ gap: 8, padding: 12, borderRadius: 20, backgroundColor: ROSE }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: savedToday ? GREEN_TXT : colors.ink }}>{savedToday ? SJ.savedToday : SJ.today}</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {!savedToday && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={SJ.yes}
                onPress={() => {
                  tap();
                  toggle(today);
                }}
                style={{ flex: 1, height: 48, borderRadius: 999, backgroundColor: colors.successFill, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <Icon name="check" size={18} strokeWidth={3} color={colors.white} />
                <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.white }}>{SJ.yes}</Text>
              </Pressable>
            )}
            <SecondaryButton label={jar.amounts[today] !== undefined ? SJ.changeAmount : SJ.addAmount} icon="plus" grow={savedToday} onPress={() => setAmountFor(today)} />
          </View>
          <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{SJ.optional}</Text>
        </View>
      )}
      {amountFor && (
        <AmountSheet visible title={SJ.amountTitle} sub={SJ.amountSub} value={jar.amounts[amountFor]} quick={[1, 2, 5]} onClose={() => setAmountFor(null)} onSave={(n) => setAmount(amountFor, n)} />
      )}
    </View>
  );
}

function JarHead({ title, sub }: { title: string; sub: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Dot icon="jar" bg={GREEN_BG} color={GREEN_TXT} size={48} iconSize={24} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{sub}</Text>
        <Text style={{ fontFamily: fonts[900], fontSize: 19, lineHeight: 24, color: colors.plum }}>{title}</Text>
      </View>
    </View>
  );
}
