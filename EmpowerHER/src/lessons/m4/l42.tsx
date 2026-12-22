import { Href, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

import { BottomBar, Eyebrow, Icon, IconName, ListenButton, plain, PrimaryButton, Screen, SecondaryButton, Title, TopBar, WatchedStrip, Words, WordTip } from '@/components';
import { s } from '@/strings';
import { launchStarted, Order, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from '../engine';
import { byWork } from '../work';
import { CopyButton, Dot } from '../m2/ui';
import { rm } from '../m3/money';
import { Feedback, GREEN_TXT, MoneyRow, TeachCard } from '../m3/ui';
import { ChoiceCard, goalText, PlanCard } from './l41';
import { depositFor, orderTotal } from './sales';
import { boardOrders, boardRound, Box, lengthText, M4Note, OrderBoard, OrderSheet, placeOf, sampleOrders, salesInfo, startLaunch, useSales, what } from './ui';

// Lesson 4.2 Take orders without stress (curriculum.md section 6). Screens S11 to S13, then "Start my launch".

const M = s.m4;

function Next({ onPress, text = s.common.next, icon = 'arrow' as IconName }: { onPress: () => void; text?: string; icon?: IconName }) {
  return (
    <BottomBar>
      <PrimaryButton label={text} icon={icon} onPress={onPress} />
    </BottomBar>
  );
}

// Recap: her plan card and launch length.
export function PlanRecap({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const info = salesInfo(a);
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Eyebrow size={15}>{s.recap.eyebrow}</Eyebrow>
      <Title size={24} sub={M.planRecap.sub}>
        {M.planRecap.title}
      </Title>
      <PlanCard a={a} info={info} />
      {!info.practice && <M4Note icon="calendar" tone="rose" text={M.planRecap.length(lengthText(launchStarted(a.launch) ? a.launch.days : a.launchDays))} />}
    </Screen>
  );
}

/** The 3 practice tasks: add an order, move one to Ready, mark one Paid and Done. */
function practiceDone(orders: Order[]) {
  const practice = orders.filter((o) => o.round === 0);
  return [
    practice.some((o) => !o.sample),
    practice.some((o) => (o.id === 'sample0' || o.id === 'sample1' || !o.sample) && o.stage !== 'new'),
    practice.some((o) => o.stage === 'done' && o.paid),
  ];
}

// S11: my order board. Practice with 3 sample orders (before her first launch), or her real board when she does it again.
export function BoardScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const setAnswers = useStore((st) => st.setAnswers);
  const info = salesInfo(a);
  const [open, setOpen] = useState<Order | null | 'new'>(null);
  const round = boardRound(a);
  const orders = boardOrders(a);
  const practice = round === 0;

  // Before the first launch, the board starts with 3 sample orders (curriculum.md 4.2 step 3).
  const hasPractice = a.orders.some((o) => o.round === 0);
  useEffect(() => {
    if (practice && !hasPractice) setAnswers((x) => ({ orders: [...x.orders, ...sampleOrders(salesInfo(x))] }));
  }, [practice, hasPractice, setAnswers]);

  const done = practiceDone(a.orders);
  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={M.board.add} icon="plus" onPress={() => setOpen('new')} />
            <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <WatchedStrip text={`${s.lesson.watch['4.2'][0]} · 2 min`} onPress={back} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Title size={24}>{M.board.title}</Title>
        {practice && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{M.practice}</Text>}
      </View>
      <Text style={{ marginTop: -8, fontFamily: fonts[700], fontSize: 15, color: colors.muted }}>{M.board.sub}</Text>
      {practice && (
        <Box style={{ gap: 4, paddingVertical: 10 }}>
          {M.board.tasks.map((t, i) => (
            <View key={t} accessibilityRole="checkbox" aria-checked={done[i]} accessibilityLabel={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 32 }}>
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 8,
                  borderWidth: 2,
                  borderColor: done[i] ? colors.successFill : colors.dashed,
                  backgroundColor: done[i] ? colors.successFill : colors.white,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {done[i] && <Icon name="check" size={15} strokeWidth={3.4} color={colors.white} />}
              </View>
              <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, color: done[i] ? GREEN_TXT : colors.ink }}>{t}</Text>
            </View>
          ))}
        </Box>
      )}
      <OrderBoard orders={orders} info={info} onOpen={setOpen} />
      <M4Note icon="wallet" text={M.board.paidNote} />
      <M4Note icon="coins" tone="rose" text={`${M.board.writeNow} ${M.board.purse}`} />
      <WordTip />
      {open && <OrderSheet order={open === 'new' ? null : open} info={info} round={round} onClose={() => setOpen(null)} />}
    </Screen>
  );
}

// Messages ready to send (curriculum.md 4.2 step 4, Example E). One tap to copy.
export function MessagesScreen({ id, beat, next, back }: LessonCtx) {
  const info = useSales();
  const place = placeOf(info);
  const two = what(2, info.unit);
  // No price yet: a blank she fills in, never a made-up number she might send.
  const total = info.price !== undefined ? rm(orderTotal(2, info.price, info.bundle)) : M.messages.noPrice;
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={M.messages.sub}>
        {M.messages.title}
      </Title>
      <View style={{ gap: 10 }}>
        {byWork(M.messages.items, info.work).map(([icon, title, fn]) => {
          const text = fn(two, place, total, info.short.toLowerCase());
          return (
            <Box key={title} style={{ gap: 8 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Dot icon={icon as IconName} bg="#E7DDF4" color={colors.plum} size={36} iconSize={18} />
                <Words style={{ flex: 1, fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{title}</Words>
              </View>
              <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.ink }}>“{text}”</Text>
              <CopyButton text={text} label={`${M.copy}: ${plain(title)}`} />
            </Box>
          );
        })}
      </View>
    </Screen>
  );
}

/** Half of a big order (20 items for the quiz, 10 for the example sentence). Mariam's price if she has none yet. */
function halfFor(n: number, price?: number) {
  return rm(depositFor(n * (price ?? 12)));
}

// Big orders and deposits: teaching cards (curriculum.md 4.2 step 5).
export function DepositCardsScreen({ id, beat, next, back }: LessonCtx) {
  const info = useSales();
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Eyebrow size={15}>{M.deposit.eyebrow}</Eyebrow>
      <View style={{ gap: 10 }}>
        {M.deposit.cards.map(([icon, title, text]) => {
          const half = halfFor(10, info.price);
          const t = typeof text === 'function' ? (info.service ? M.deposit.sayService(half) : text(half)) : text;
          return <TeachCard key={title} icon={icon as IconName} title={title} text={t} right={<ListenButton flat size={40} label={`${s.common.listen}: ${plain(title)}`} />} />;
        })}
      </View>
    </Screen>
  );
}

// S12: the deposit quiz. "Someone orders 20 jars for a wedding. What do you do?"
export function DepositQuizScreen({ id, beat, next, back }: LessonCtx) {
  const pick = useStore((st) => st.answers.depositPick);
  const setAnswers = useStore((st) => st.setAnswers);
  const info = useSales();
  const n = 20;
  const ask = info.service ? M.deposit.askService(n, info.hasProduct ? info.short.toLowerCase() : M.deposit.yourService) : M.deposit.ask(n, what(n, info.unit).replace(/^\d+ /, ''));
  const fb = pick !== undefined ? M.deposit.feedback[pick] : undefined;
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Eyebrow size={15}>{M.deposit.eyebrow}</Eyebrow>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
        <Dot icon="users" bg="#E7DDF4" color={colors.plum} />
        <View style={[{ flex: 1, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 22, borderTopLeftRadius: 6, backgroundColor: colors.white }, shadow.card]}>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{M.deposit.who}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 18, lineHeight: 24, color: colors.ink }}>{ask}</Text>
        </View>
      </View>
      <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{M.deposit.q}</Text>
      <View style={{ gap: 8 }}>
        {M.deposit.options.map(([icon, t], i) => {
          const title = typeof t === 'function' ? t(halfFor(n, info.price)) : t;
          return <QuizChoice key={i} icon={icon as IconName} title={title} on={pick === i} good={pick !== undefined && i === M.deposit.best} onPress={() => setAnswers({ depositPick: i })} />;
        })}
      </View>
      {fb && <Feedback tone={fb[0] as 'good' | 'try'} head={fb[1]} text={fb[2]} />}
    </Screen>
  );
}

function QuizChoice({ icon, title, on, good, onPress }: { icon: IconName; title: string; on: boolean; good: boolean; onPress: () => void }) {
  // The best answer gets a green outline once she has picked.
  return (
    <View style={good && !on ? { borderRadius: 20, outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.successFill } : undefined}>
      <ChoiceCard icon={icon} title={title} on={on} onPress={onPress} />
    </View>
  );
}

// S13: it's OK to say no. A phrasebank she can hear or copy (curriculum.md 4.2 step 6).
export function SayNoScreen({ id, beat, next, back }: LessonCtx) {
  const info = useSales();
  const phrases = byWork(M.sayNo.phrases, info.work)(placeOf(info));
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={M.sayNo.sub}>
        {M.sayNo.title}
      </Title>
      <View style={{ gap: 8 }}>
        {phrases.map((t) => (
          <View key={t} style={[{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10, paddingLeft: 14, paddingRight: 10, borderRadius: 18, backgroundColor: colors.white }, shadow.card]}>
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.ink }}>“{t}”</Text>
            <ListenButton flat size={40} label={`${s.common.listen}: ${t}`} />
            <CopyButton text={t} label={M.copy} />
          </View>
        ))}
      </View>
      <M4Note icon="shield" tone="rose" text={M.sayNo.personal} />
    </Screen>
  );
}

// Ready to launch (Show): her goal, batch, launch length, first customers and advert. "Start my launch" puts the launch card on Home.
// "I'm learning for now": the same plan as an example, with no launch. She can read how a launch works if she wants.
export function ReadyScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const setAnswers = useStore((st) => st.setAnswers);
  const info = salesInfo(a);
  const R = M.ready;
  const started = launchStarted(a.launch);
  const learn = info.practice;
  const rows: [string, string][] = [[R.goal, goalText(info)]];
  if (!info.service) rows.push([R.batch, M.plan.batchText(info.batch)]);
  if (!learn) rows.push([R.length, lengthText(started ? a.launch.days : a.launchDays)]);
  rows.push([R.customers, a.customers.length ? a.customers.map((c) => c.nick).join(', ') : R.none]);
  rows.push([R.advert, a.advert.mode ? R.advertModes[a.advert.mode] : R.none]);
  return (
    <Screen
      bottom={
        <Next
          text={started || learn ? s.common.next : R.start}
          icon={started || learn ? 'arrow' : 'rocket'}
          onPress={() => {
            if (!started && !learn) setAnswers((x) => startLaunch(x));
            next();
          }}
        />
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={learn ? R.subLearn : R.sub}>
        {learn ? R.titleLearn : R.title}
      </Title>
      <Box style={{ gap: 0, paddingVertical: 6 }}>
        {rows.map(([l, v], i) => (
          <MoneyRow key={l} left={l} right={<Text style={{ flexShrink: 1, textAlign: 'right', fontFamily: fonts[900], fontSize: 15, color: colors.ink }}>{v}</Text>} line={i < rows.length - 1} />
        ))}
      </Box>
      {learn ? (
        <>
          <M4Note icon="heart" tone="green" text={R.noteLearn} />
          <SecondaryButton label={M.launchSteps.title} icon="book" onPress={() => router.push('/launch-steps' as Href)} />
        </>
      ) : (
        !a.launch.ended && <M4Note icon="rocket" tone="green" text={started ? R.started : R.onHome} />
      )}
    </Screen>
  );
}
