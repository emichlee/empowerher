import { useState } from 'react';
import { Text, View } from 'react-native';

import { BottomBar, Icon, IconName, ListenButton, plain, PrimaryButton, PrivateNote, Screen, SecondaryButton, TextButton, Title, TopBar, VoiceSheet, WatchedStrip, Words, WordTip } from '@/components';
import { s } from '@/strings';
import { Answers, SortPile, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from '../engine';
import { Dot, LabelRow, Note, Pill, WhiteCard, YELLOW_BG } from '../m2/ui';
import { DragCard, DropArea, DropZone } from './drag';
import { budgetTotals, rm } from './money';
import { Choice, Feedback, MoneyField, GREEN_BG, GREEN_TXT, MoneyRow, ROSE, TeachCard } from './ui';

// Lesson 3.1 Needs, wants and my money plan (curriculum.md section 5). Screens P2 to P4.

// Needs and wants: what they mean (3 picture cards with audio).
export function MeaningsScreen({ id, beat, next, back }: LessonCtx) {
  const tints: [string, string][] = [
    [GREEN_BG, GREEN_TXT],
    ['#E7DDF4', colors.plum],
    [YELLOW_BG, '#7A5600'],
  ];
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <WatchedStrip text={s.lesson.watch['3.1'][0]} onPress={back} />
      <Title size={24} sub={s.m3.meanings.sub}>
        {s.m3.meanings.title}
      </Title>
      <WordTip />
      <View style={{ gap: 10 }}>
        {s.m3.meanings.cards.map((c, i) => (
          <WhiteCard key={c.name} style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Dot icon={c.icon as IconName} bg={tints[i][0]} color={tints[i][1]} size={48} iconSize={24} />
              <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 20, color: tints[i][1] }}>{c.name}</Text>
              <ListenButton flat label={`${s.common.listen}: ${c.name}`} />
            </View>
            <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>{c.text}</Text>
            <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 20, color: colors.muted }}>{c.eg}</Text>
          </WhiteCard>
        ))}
      </View>
    </Screen>
  );
}

const CARDS = s.m3.sort.cards;
const PILES: SortPile[] = ['need', 'want', 'depends'];
const PILE_LOOK: Record<SortPile, { color: string; bg: string }> = {
  need: { color: GREEN_TXT, bg: '#F2FAF5' },
  want: { color: colors.plum, bg: '#F7F1FA' },
  depends: { color: '#7A5600', bg: '#FFFBEB' },
};

// P2: sorting game. 12 cards into Need, Want or It depends. No answer is wrong.
export function SortScreen({ id, beat, next, back }: LessonCtx) {
  const sort = useStore((st) => st.answers.sort);
  const recording = useStore((st) => st.answers.sortRecording);
  const setAnswers = useStore((st) => st.setAnswers);
  const [last, setLast] = useState<{ pile: SortPile; usual: SortPile } | null>(null);
  const [talk, setTalk] = useState(false);
  const i = CARDS.findIndex((_, n) => !sort[n]);
  const done = i < 0;
  const card = done ? undefined : CARDS[i];

  const put = (pile: SortPile) => {
    if (done) return;
    setAnswers((a) => {
      const list = [...a.sort];
      while (list.length < CARDS.length) list.push(null);
      list[i] = pile;
      return { sort: list };
    });
    setLast({ pile, usual: CARDS[i].usual });
  };

  return (
    <Screen
      bottom={
        done ? (
          <BottomBar>
            <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
          </BottomBar>
        ) : undefined
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <LabelRow label={s.m3.sort.eyebrow} meta={s.m2.of(done ? CARDS.length : i + 1, CARDS.length)} />
      <Title size={24} sub={done ? s.m3.sort.doneSub : s.m3.sort.sub}>
        {done ? s.m3.sort.doneTitle : s.m3.sort.title}
      </Title>
      <DropArea>
        {card && (
          <View style={{ alignItems: 'center', zIndex: 10 }}>
            <DragCard
              label={card.name}
              onDrop={(z) => put(z as SortPile)}
              style={[
                { width: 170, alignItems: 'center', gap: 8, padding: 12, borderRadius: 24, backgroundColor: colors.white, transform: [{ rotate: '-3deg' }] },
                { boxShadow: '0 10px 24px rgba(91,42,110,0.18)' },
              ]}>
              <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: colors.coralBg, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={card.icon as IconName} size={32} color={colors.coralText} />
              </View>
              <Text style={{ fontFamily: fonts[900], fontSize: 18, lineHeight: 23, color: colors.ink, textAlign: 'center' }}>{card.name}</Text>
            </DragCard>
            <View style={{ position: 'absolute', right: 28, top: 0 }}>
              <ListenButton size={40} label={`${s.common.listen}: ${card.name}`} />
            </View>
          </View>
        )}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {PILES.map((p) => {
            const look = PILE_LOOK[p];
            const inPile = CARDS.filter((_, n) => sort[n] === p);
            return (
              <DropZone
                key={p}
                id={p}
                label={card ? s.m3.sort.put(card.name, s.m3.sort.piles[p]) : s.m3.sort.piles[p]}
                onPress={() => put(p)}
                style={(hover) => ({
                  flex: 1,
                  minWidth: 0,
                  minHeight: 150,
                  gap: 6,
                  paddingTop: 10,
                  paddingBottom: 12,
                  paddingHorizontal: 6,
                  borderRadius: 22,
                  borderWidth: 2.5,
                  borderStyle: 'dashed',
                  borderColor: look.color,
                  backgroundColor: hover ? colors.white : look.bg,
                  transform: [{ scale: hover ? 1.03 : 1 }],
                })}>
                <Text style={{ textAlign: 'center', fontFamily: fonts[900], fontSize: 15, color: look.color }}>{s.m3.sort.piles[p]}</Text>
                {inPile.map((c) => (
                  <View
                    key={c.name}
                    style={[
                      { flexDirection: 'row', alignItems: 'center', gap: 6, height: 40, paddingLeft: 6, paddingRight: 8, borderRadius: 14, backgroundColor: colors.white, overflow: 'hidden' },
                      shadow.card,
                    ]}>
                    <View style={{ width: 28, height: 28, flexShrink: 0, borderRadius: 14, backgroundColor: ROSE, alignItems: 'center', justifyContent: 'center' }}>
                      <Icon name={c.icon as IconName} size={16} color={colors.plum} />
                    </View>
                    <Text numberOfLines={1} style={{ flex: 1, fontFamily: fonts[800], fontSize: 13, color: colors.ink }}>
                      {c.short}
                    </Text>
                  </View>
                ))}
              </DropZone>
            );
          })}
        </View>
      </DropArea>
      {last && !done && <SortFeedback {...last} />}
      {done && (
        <>
          <WhiteCard>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Dot icon="users" bg="#E7DDF4" color={colors.plum} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={{ fontFamily: fonts[900], fontSize: 16, lineHeight: 21, color: colors.ink }}>{s.m3.sort.talk}</Text>
                <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{s.m3.sort.talkSub}</Text>
              </View>
            </View>
            <SecondaryButton label={recording ? s.m3.sort.recorded : s.m3.sort.record} icon="mic" onPress={() => setTalk(true)} />
          </WhiteCard>
          <TextButton label={s.m3.sort.again} icon="refresh" onPress={() => setAnswers({ sort: [] })} />
        </>
      )}
      {talk && (
        <VoiceSheet
          title={s.m3.sort.talk}
          sub={s.m3.sort.talkSub}
          saved={recording}
          onClose={() => setTalk(false)}
          onKeep={(uri) => {
            setAnswers({ sortRecording: uri });
            setTalk(false);
          }}
          onDelete={() => setAnswers({ sortRecording: undefined })}
        />
      )}
    </Screen>
  );
}

/** Kind feedback after each card. Most families' pile: green. Another pile: a gentle yellow "Maybe". "It depends" is always OK. */
function SortFeedback({ pile, usual }: { pile: SortPile; usual: SortPile }) {
  const k = s.m3.sort.kind;
  if (pile === usual) return <Feedback head={k.yes} />;
  if (usual === 'depends') return <Feedback head={k.dataYes} />;
  if (pile === 'depends') return <Feedback head={k.depends} text={k.dependsMost(s.m3.sort.piles[usual])} />;
  return <Feedback tone="warn" head={k.maybe(k.pileWord[usual])} />;
}

// A money plan has 4 parts, and three simple rules.
export function PartsScreen({ id, beat, next, back }: LessonCtx) {
  const tints = ['green', 'lilac', 'yellow', 'green'] as const;
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24}>{s.m3.parts.title}</Title>
      <View style={{ gap: 8 }}>
        {s.m3.parts.items.map((p, i) => (
          <TeachCard key={p.name} icon={p.icon as IconName} title={p.name} text={p.text} tint={tints[i]} right={<ListenButton flat size={40} label={`${s.common.listen}: ${plain(p.name)}`} />} />
        ))}
      </View>
      <WhiteCard>
        <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{s.m3.parts.rulesTitle}</Text>
        {s.m3.parts.rules.map((r, n) => (
          <View key={r} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: colors.plum, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 14, color: colors.white }}>{n + 1}</Text>
            </View>
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>{r}</Text>
          </View>
        ))}
      </WhiteCard>
    </Screen>
  );
}

const FAMILY = s.m3.family;
const KIND_LOOK = {
  fixed: { bg: '#E7DDF4', fg: colors.plum, bar: colors.plum },
  flex: { bg: YELLOW_BG, fg: '#7A5600', bar: '#E0B54A' },
  save: { bg: GREEN_BG, fg: GREEN_TXT, bar: colors.successFill },
} as const;

// P3: the practice family budget (Example C). She drags (or taps) each money-out card into the plan.
export function FamilyScreen({ id, beat, next, back }: LessonCtx) {
  const placed = useStore((st) => st.answers.familyPlaced);
  const fix = useStore((st) => st.answers.familyFix);
  const setAnswers = useStore((st) => st.setAnswers);
  const place = (cid: string) => setAnswers((a) => (a.familyPlaced.includes(cid) ? {} : { familyPlaced: [...a.familyPlaced, cid] }));
  const inPlan = FAMILY.costs.filter((c) => placed.includes(c.id));
  const tray = FAMILY.costs.filter((c) => !placed.includes(c.id));
  const t = budgetTotals(
    FAMILY.income,
    inPlan.map((c) => c.amount),
  );
  const all = tray.length === 0;

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" disabled={!all || fix === undefined} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <LabelRow label={FAMILY.eyebrow} meta={s.m3.pretend} />
      <Title size={24} sub={FAMILY.sub}>
        {FAMILY.title}
      </Title>
      <WhiteCard style={{ gap: 8, padding: 14, borderRadius: 22 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: GREEN_TXT }}>{FAMILY.moneyIn(rm(t.in))}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.coralText }}>{FAMILY.outSoFar(rm(t.out))}</Text>
        </View>
        <View style={{ flexDirection: 'row', height: 18, borderRadius: 999, overflow: 'hidden', backgroundColor: colors.track }}>
          {inPlan.map((c) => (
            <View key={c.id} style={{ width: `${(c.amount / t.in) * 100}%`, backgroundColor: KIND_LOOK[c.kind].bar, borderRightWidth: 1, borderRightColor: colors.white }} />
          ))}
        </View>
        <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{FAMILY.incomeLine}</Text>
      </WhiteCard>
      <DropArea>
        <DropZone
          id="plan"
          label={FAMILY.planBox}
          onPress={() => tray[0] && place(tray[0].id)}
          style={(hover) => ({
            gap: 6,
            padding: 6,
            borderRadius: 20,
            borderWidth: 2.5,
            borderStyle: 'dashed',
            borderColor: hover ? colors.accent : 'transparent',
            backgroundColor: hover ? colors.accentBg : 'transparent',
          })}>
          {FAMILY.costs.map((c) => {
            const on = placed.includes(c.id);
            const look = KIND_LOOK[c.kind];
            return (
              <View
                key={c.id}
                style={[
                  { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 16, backgroundColor: on ? colors.white : 'transparent' },
                  on ? shadow.card : { borderWidth: 2, borderStyle: 'dashed', borderColor: colors.dashed },
                ]}>
                <Dot icon={c.icon as IconName} bg={look.bg} color={look.fg} size={32} iconSize={16} />
                <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, color: on ? colors.ink : colors.muted }}>{c.name}</Text>
                <View style={{ paddingVertical: 2, paddingHorizontal: 8, borderRadius: 999, backgroundColor: look.bg }}>
                  <Text style={{ fontFamily: fonts[900], fontSize: 12, color: look.fg }}>{FAMILY.kinds[c.kind]}</Text>
                </View>
                <Text style={{ width: 62, textAlign: 'right', fontFamily: fonts[900], fontSize: 15, color: colors.ink }}>{on ? rm(c.amount) : '?'}</Text>
              </View>
            );
          })}
        </DropZone>
        {!all && (
          <View style={{ gap: 8 }}>
            <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{FAMILY.tray}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {tray.map((c) => (
                <DragCard
                  key={c.id}
                  label={`${c.name}, ${rm(c.amount)}`}
                  onDrop={() => place(c.id)}
                  onTap={() => place(c.id)}
                  style={[{ flexDirection: 'row', alignItems: 'center', gap: 8, height: 48, paddingLeft: 6, paddingRight: 14, borderRadius: 16, backgroundColor: colors.white }, shadow.tile]}>
                  <Dot icon={c.icon as IconName} bg={KIND_LOOK[c.kind].bg} color={KIND_LOOK[c.kind].fg} size={34} iconSize={17} />
                  <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>{c.name}</Text>
                  <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{rm(c.amount)}</Text>
                </DragCard>
              ))}
            </View>
          </View>
        )}
      </DropArea>
      {all && (
        <>
          <Feedback head={FAMILY.result(rm(t.in), rm(t.out), rm(t.left))} text={FAMILY.leftNote} />
          <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 23, color: colors.plum }}>{FAMILY.question}</Text>
          <View style={{ gap: 8 }}>
            {FAMILY.fixes.map(([icon, t2], n) => (
              <Choice key={t2} icon={icon as IconName} title={t2} on={fix === n} tone={fix === n ? 'good' : undefined} onPress={() => setAnswers({ familyFix: n })} />
            ))}
          </View>
          {fix !== undefined && <Feedback head={FAMILY.fixYes} />}
        </>
      )}
      <Note icon="help" tone="lilac" text={FAMILY.tip} />
    </Screen>
  );
}

const LINES = s.m3.mine.lines;

// P4: her own plan (optional, private, rough numbers). Skip goes straight to the Show.
// Another person may look after the money at home, and she may not know the bills. Both are fine: that line is left out.
export function MineScreen({ id, beat, next, back, jump }: LessonCtx) {
  const plan = useStore((st) => st.answers.myPlan);
  const leftOut = useStore((st) => st.answers.myPlanLeftOut) ?? {};
  const setAnswers = useStore((st) => st.setAnswers);
  const [i, setI] = useState(() => {
    const open = LINES.findIndex((l) => plan[l.id] === undefined && !leftOut[l.id]);
    return open < 0 ? LINES.length - 1 : open;
  });
  const line = LINES[i];
  const value = plan[line.id];
  const set = (v: number | undefined) =>
    setAnswers((a) => {
      const myPlan = { ...a.myPlan };
      const myPlanLeftOut = { ...a.myPlanLeftOut };
      if (v === undefined) delete myPlan[line.id];
      else {
        myPlan[line.id] = v;
        delete myPlanLeftOut[line.id];
      }
      return { myPlan, myPlanLeftOut };
    });
  const mark = leftOut[line.id];
  // The amount box keeps its own text while she types, so start it again when a button changes the amount.
  const [fresh, setFresh] = useState(0);
  const leaveOut = (why: 'unknown' | 'other') => {
    setAnswers((a) => {
      const myPlan = { ...a.myPlan };
      const myPlanLeftOut = { ...a.myPlanLeftOut };
      if (mark === why) delete myPlanLeftOut[line.id];
      else {
        myPlanLeftOut[line.id] = why;
        delete myPlan[line.id];
      }
      return { myPlan, myPlanLeftOut };
    });
    setFresh((n) => n + 1);
  };
  const guess = FAMILY.costs.find((c) => c.id === line.id)?.amount;

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={s.m3.mine.skip} icon="skip" onPress={() => jump('show')} />
            <PrimaryButton label={s.common.next} icon="arrow" onPress={() => (i < LINES.length - 1 ? setI(i + 1) : next())} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={i > 0 ? () => setI(i - 1) : back} />
      <LabelRow label={s.m3.mine.eyebrow} meta={s.m3.optional} />
      <Title size={24} sub={s.m3.mine.sub}>
        {s.m3.mine.title}
      </Title>
      <PrivateNote text={s.m3.privateNote} />
      <WhiteCard style={{ gap: 12, padding: 14, borderRadius: 22 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Dot icon={line.icon as IconName} bg={YELLOW_BG} color="#7A5600" />
          <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{line.q}</Text>
          <ListenButton flat size={40} label={`${s.common.listen}: ${line.q}`} />
        </View>
        <MoneyField key={`${line.id}${fresh}`} value={value} onChange={set} label={line.q} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Pill label={s.m3.mine.dontKnow} icon="help" grow={false} on={mark === 'unknown'} onPress={() => leaveOut('unknown')} />
          <Pill label={s.m3.mine.other} icon="users" grow={false} on={mark === 'other'} onPress={() => leaveOut('other')} />
        </View>
        {mark && <Note icon="heart" tone="lilac" text={mark === 'other' ? s.m3.mine.otherSaid : guess !== undefined ? `${s.m3.mine.dontKnowSaid} ${s.m3.mine.guess(rm(guess))}` : s.m3.mine.dontKnowSaid} />}
        {mark === 'unknown' && guess !== undefined && (
          <SecondaryButton
            label={s.m3.mine.useGuess(rm(guess))}
            icon="check"
            onPress={() => {
              set(guess);
              setFresh((n) => n + 1);
            }}
          />
        )}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{s.m3.mine.of(i + 1, LINES.length)}</Text>
          <Text style={{ flex: 1, textAlign: 'right', fontFamily: fonts[800], fontSize: 14, lineHeight: 19, color: colors.muted }}>{s.m3.mine.lowMonth}</Text>
        </View>
      </WhiteCard>
      {i > 0 || Object.keys(plan).length > 0 ? <PlanTotals plan={plan} /> : null}
    </Screen>
  );
}

/** Totals of a money plan, by part. */
export function planParts(a: Pick<Answers, 'myPlan'>) {
  const sum = (kind: string) => LINES.filter((l) => l.kind === kind).reduce((n, l) => n + (a.myPlan[l.id] ?? 0), 0);
  const fixed = sum('fixed');
  const flex = sum('flex');
  const saving = sum('save');
  const t = budgetTotals([a.myPlan.in], [fixed, flex, saving]);
  return { moneyIn: t.in, fixed, flex, saving, left: t.left };
}

function PlanTotals({ plan }: { plan: Record<string, number> }) {
  const p = planParts({ myPlan: plan });
  return (
    <WhiteCard style={{ gap: 0 }}>
      {plan.in !== undefined && <MoneyRow left={s.m3.budgetCard.moneyIn} right={rm(p.moneyIn)} />}
      <MoneyRow left={s.m3.budgetCard.fixed} right={rm(p.fixed)} />
      <MoneyRow left={s.m3.budgetCard.flex} right={rm(p.flex)} />
      <MoneyRow left={s.m3.budgetCard.saving} right={rm(p.saving)} line={false} />
    </WhiteCard>
  );
}

const familyParts = () => {
  const by = (k: string) => FAMILY.costs.filter((c) => c.kind === k).reduce((n, c) => n + c.amount, 0);
  const t = budgetTotals(
    FAMILY.income,
    FAMILY.costs.map((c) => c.amount),
  );
  return { moneyIn: t.in, fixed: by('fixed'), flex: by('flex'), saving: by('save'), left: t.left };
};

/** The budget card (3.1 Show, and My Kit): her own plan if she made one, or the practice family's. */
export function BudgetCard({ a }: { a: Answers }) {
  const mine = Object.keys(a.myPlan).length > 0;
  const p = mine ? planParts(a) : familyParts();
  // Without her money in, there is no "left", and nothing is "too much".
  const hasIn = !mine || a.myPlan.in !== undefined;
  const over = hasIn && p.left < 0;
  const missing = mine ? LINES.filter((l) => l.id !== 'saving' && a.myPlan[l.id] === undefined).map((l) => s.m3.budgetCard.lineNames[l.id]) : [];
  return (
    <WhiteCard style={{ gap: 0, padding: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 8 }}>
        <Dot icon="list" bg={GREEN_BG} color={GREEN_TXT} />
        <Words style={{ flex: 1, fontFamily: fonts[900], fontSize: 19, color: colors.plum }}>{mine ? s.m3.budgetCard.mine : s.m3.budgetCard.family}</Words>
      </View>
      {hasIn && <MoneyRow left={s.m3.budgetCard.moneyIn} right={rm(p.moneyIn)} bold color={GREEN_TXT} />}
      <MoneyRow left={s.m3.budgetCard.fixed} right={rm(p.fixed)} />
      <MoneyRow left={s.m3.budgetCard.flex} right={rm(p.flex)} />
      <MoneyRow left={s.m3.budgetCard.saving} right={rm(p.saving)} line={hasIn} />
      {hasIn && (
        <MoneyRow left={over ? s.m3.budgetCard.over : missing.length ? s.m3.budgetCard.leftSoFar : s.m3.budgetCard.left} right={rm(Math.abs(p.left))} bold color={over ? colors.coralText : colors.plum} line={false} />
      )}
      {missing.length > 0 && (
        <Text style={{ paddingTop: 6, fontFamily: fonts[700], fontSize: 14, lineHeight: 20, color: colors.muted }}>
          {s.m3.budgetCard.notCounted(missing.join(', '))} {s.m3.budgetCard.notCountedOk}
        </Text>
      )}
      {over && <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 20, color: colors.muted }}>{s.m3.budgetCard.overNote}</Text>}
    </WhiteCard>
  );
}

// 3.1 Show: the budget card.
export function BudgetCardScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.m3.budgetCard.save} icon="check" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.m3.savedPrivate}>
        {Object.keys(a.myPlan).length > 0 ? s.m3.budgetCard.mine : s.m3.budgetCard.family}
      </Title>
      <BudgetCard a={a} />
      <Note icon="help" tone="lilac" text={FAMILY.tip} />
    </Screen>
  );
}
