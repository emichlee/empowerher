import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';

import { BottomBar, Eyebrow, Icon, IconName, ListenButton, PrimaryButton, Screen, SecondaryButton, tap, TextButton, Title, TopBar, WatchedStrip, Words } from '@/components';
import { s } from '@/strings';
import { useStore, WalletMove } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from '../engine';
import { ScamCard, ScamGame, scamScore } from '../m2/l21';
import { LINKS } from '../m2/links';
import { Dot, LabelRow, LinkRow, Note, WhiteCard, YELLOW_BG, YELLOW_CARD } from '../m2/ui';
import { jarName } from './l33';
import { jarWeeks, rm } from './money';
import { Choice, Feedback, GREEN_BG, GREEN_TXT, JarArt, MoneyRow, PracticeBackground, PracticeTag, ROSE, TeachCard, TickRow } from './ui';

// Lesson 3.4 Safe money (curriculum.md section 5). Screens P17 to P21.
// The practice wallet is pretend money only. The app never connects to a real e-wallet or bank,
// never moves real money, and never asks for a real PIN, TAC or OTP. The practice PIN is never saved.

// Recap: her jar, and how many days she ticked.
export function JarRecap({ id, beat, next, back }: LessonCtx) {
  const jar = useStore((st) => st.answers.jar);
  const r = s.m3.jarRecap;
  const days = jar.start ? jar.days.filter((d) => jarWeeks(jar.start!).flat().includes(d)).length : 0;
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Eyebrow size={15}>{s.recap.eyebrow}</Eyebrow>
      <Title size={24}>{r.title}</Title>
      {jar.start ? (
        <WhiteCard style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12 }}>
          <JarArt size={56} />
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={{ fontFamily: fonts[900], fontSize: 20, lineHeight: 25, color: colors.plum }}>{jarName(jar)}</Text>
            <Text style={{ fontFamily: fonts[800], fontSize: 15, lineHeight: 21, color: GREEN_TXT }}>{days ? r.ticked(days) : r.none}</Text>
          </View>
        </WhiteCard>
      ) : (
        <Note icon="star" tone="lilac" text={r.noJar} />
      )}
    </Screen>
  );
}

// What is an e-wallet?
export function EWalletScreen({ id, beat, next, back }: LessonCtx) {
  const e = s.m3.eWallet;
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <WatchedStrip text={s.lesson.watch['3.4'][0]} onPress={back} />
      <Title size={24} sub={e.sub}>
        {e.title}
      </Title>
      <View style={{ gap: 8 }}>
        {e.points.map(([icon, text]) => (
          <TeachCard key={text} icon={icon as IconName} title={text} tint="lilac" right={<ListenButton flat size={40} label={`${s.common.listen}: ${text}`} />} />
        ))}
      </View>
      <Note icon="wallet" tone="lilac" text={e.tng} />
      <Note icon="star" text={e.purse} />
    </Screen>
  );
}

// ---- P17 and P18: the practice wallet ----

const W = s.m3.wallet;
type Task = 'pay' | 'send' | 'getPaid' | 'receipt';
const TASKS: Task[] = ['pay', 'send', 'getPaid', 'receipt'];
// Pretend money (curriculum.md 3.4 step 4): RM50, pay RM8 in a shop, send RM5, get paid RM12.
const START = 50;
const AMOUNT = { pay: -8, send: -5, getPaid: 12 } as const;
type Move = WalletMove;

type Mode =
  | { m: 'home' }
  | { m: 'scan' }
  | { m: 'payCheck' }
  | { m: 'sendPick' }
  | { m: 'sendCheck'; who: string }
  | { m: 'pin'; then: Move }
  | { m: 'done'; move: Move }
  | { m: 'getPaid' }
  | { m: 'history' }
  | { m: 'receipt'; move: Move };

const timeNow = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

export function WalletScreen({ id, beat, next, back }: LessonCtx) {
  const done = useStore((st) => st.answers.wallet) as Task[];
  const friendDone = useStore((st) => st.answers.walletFriend);
  const setAnswers = useStore((st) => st.setAnswers);
  const [mode, setMode] = useState<Mode>({ m: 'home' });
  const mark = (t: Task, patch: object = {}) => setAnswers((a) => ({ ...patch, wallet: a.wallet.includes(t) ? a.wallet : [...a.wallet, t] }));

  // The balance and history follow every pretend payment, also when she does a task again.
  // Before payments were kept, only the tasks were: use those until her next payment.
  const kept = useStore((st) => st.answers.walletMoves);
  const moves: Move[] =
    kept ??
    done.filter((t) => t !== 'receipt').map((t) => ({ task: t, who: t === 'pay' ? W.shop : t === 'send' ? (friendDone ?? W.friends[0][0]) : W.customer, amount: AMOUNT[t] }));
  const add = (m: Move) => ({ walletMoves: [...moves, m] });
  const balance = START + moves.reduce((n, m) => n + m.amount, 0);
  const nextTask = TASKS.find((t) => !done.includes(t));
  const home = () => setMode({ m: 'home' });

  const start = (t: Task) => setMode(t === 'pay' ? { m: 'scan' } : t === 'send' ? { m: 'sendPick' } : t === 'getPaid' ? { m: 'getPaid' } : { m: 'history' });

  let body: React.ReactNode;
  let bottom: React.ReactNode;
  let onBack: () => void = home;
  let title: string | undefined;

  switch (mode.m) {
    case 'home': {
      onBack = back;
      body = (
        <>
          <View style={{ gap: 4, padding: 18, borderRadius: 28, backgroundColor: colors.plum, boxShadow: '0 8px 18px rgba(91,42,110,0.25)' }}>
            <Words style={{ fontFamily: fonts[800], fontSize: 14, color: '#EBD9F0' }}>{W.balance}</Words>
            <Text accessibilityLiveRegion="polite" style={{ fontFamily: fonts[900], fontSize: 38, lineHeight: 44, color: colors.white }}>
              {rm(balance).replace(/^RM(\d+)$/, 'RM$1.00')}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {(
              [
                ['qr', W.actions.pay, 'pay'],
                ['send', W.actions.send, 'send'],
                ['receipt', W.actions.history, 'receipt'],
              ] as [IconName, string, Task][]
            ).map(([icon, t, task]) => (
              <Pressable
                key={task}
                accessibilityRole="button"
                accessibilityLabel={t}
                disabled={balance < (task === 'pay' ? -AMOUNT.pay : task === 'send' ? -AMOUNT.send : 0)}
                onPress={() => {
                  tap();
                  start(task);
                }}
                style={[
                  { flex: 1, height: 76, borderRadius: 20, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', gap: 4 },
                  shadow.card,
                  nextTask === task && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
                ]}>
                <Icon name={icon} size={26} color={colors.plum} />
                <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.plum }}>{t}</Text>
              </Pressable>
            ))}
          </View>
          <WhiteCard style={{ gap: 2, paddingVertical: 10 }}>
            <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum, paddingBottom: 2 }}>{W.tasksTitle(done.length)}</Text>
            {TASKS.map((t) => {
              const on = done.includes(t);
              return (
                <View key={t} accessibilityRole="text" aria-checked={on} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 36 }}>
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 8,
                      borderWidth: 2,
                      borderColor: on ? colors.successFill : colors.dashed,
                      backgroundColor: on ? colors.successFill : colors.white,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    {on && <Icon name="check" size={15} strokeWidth={3.4} color={colors.white} />}
                  </View>
                  <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, color: on ? colors.muted : colors.ink }}>{W.tasks[t]}</Text>
                </View>
              );
            })}
          </WhiteCard>
          {!nextTask && <Feedback head={W.allDone} />}
          {balance < -AMOUNT.pay && (
            <>
              <Note icon="wallet" tone="lilac" text={W.low} />
              <SecondaryButton label={W.topUp} icon="plus" onPress={() => setAnswers(add({ task: 'topUp', who: W.startLine, amount: START }))} />
            </>
          )}
        </>
      );
      bottom = nextTask ? (
        <PrimaryButton label={W.go[nextTask]} icon={nextTask === 'send' ? 'send' : nextTask === 'pay' ? 'qr' : nextTask === 'getPaid' ? 'coins' : 'receipt'} disabled={nextTask === 'pay' && balance < -AMOUNT.pay} onPress={() => start(nextTask)} />
      ) : (
        <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
      );
      break;
    }
    case 'scan':
      title = W.scanTitle;
      body = (
        <>
          <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 22, color: colors.muted }}>{W.scanSub}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={W.qrLabel}
            onPress={() => {
              tap();
              setMode({ m: 'payCheck' });
            }}
            style={[{ alignSelf: 'center', alignItems: 'center', gap: 10, padding: 18, borderRadius: 28, backgroundColor: colors.white }, shadow.card]}>
            <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{W.shop}</Text>
            <PretendQr size={200} />
          </Pressable>
        </>
      );
      bottom = <SecondaryButton label={W.backToWallet} icon="back" onPress={home} />;
      break;
    case 'payCheck':
    case 'sendCheck': {
      const pay = mode.m === 'payCheck';
      const who = pay ? W.shop : mode.who;
      const amount = pay ? 8 : 5;
      title = pay ? W.payTitle : W.sendTitle;
      body = (
        <CheckSend
          key={mode.m}
          toLabel={pay ? W.payTo : W.sendTo}
          who={who}
          sub={pay ? undefined : W.friends.find(([n]) => n === who)?.[1]}
          amount={amount}
          checks={[pay ? W.shopRight : W.nameRight, W.amountRight]}
          action={pay ? W.pay : W.send}
          onGo={() => setMode({ m: 'pin', then: { task: pay ? 'pay' : 'send', who, amount: -amount } })}
        />
      );
      bottom = null;
      break;
    }
    case 'sendPick':
      title = W.sendPick;
      body = (
        <View style={{ gap: 8 }}>
          {W.friends.map(([name, sub]) => (
            <Pressable
              key={name}
              accessibilityRole="button"
              accessibilityLabel={`${name}. ${sub}`}
              onPress={() => {
                tap();
                setMode({ m: 'sendCheck', who: name });
              }}
              style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
              <Avatar name={name} size={44} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.ink }}>{name}</Text>
                <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{sub}</Text>
              </View>
              <Icon name="arrow" size={18} color={colors.muted} />
            </Pressable>
          ))}
        </View>
      );
      bottom = <SecondaryButton label={W.backToWallet} icon="back" onPress={home} />;
      break;
    case 'pin':
      title = W.pinTitle;
      body = (
        <PracticePin
          onDone={() => {
            const mv = mode.then;
            mark(mv.task as Task, { ...add(mv), ...(mv.task === 'send' ? { walletFriend: mv.who } : {}) });
            setMode({ m: 'done', move: mv });
          }}
        />
      );
      onBack = () => setMode(mode.then.task === 'pay' ? { m: 'payCheck' } : { m: 'sendCheck', who: mode.then.who });
      bottom = null;
      break;
    case 'done':
      body = (
        <>
          <View style={{ alignItems: 'center', gap: 8, paddingVertical: 6 }}>
            <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: colors.successFill, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check" size={38} strokeWidth={3.4} color={colors.white} />
            </View>
            <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 28, color: colors.plum }}>
              {mode.move.task === 'pay' ? W.paid : W.sent}
            </Text>
          </View>
          <ReceiptCard move={mode.move} />
        </>
      );
      bottom = <PrimaryButton label={W.backToWallet} icon="wallet" onPress={home} />;
      break;
    case 'getPaid': {
      const got = done.includes('getPaid');
      title = W.tasks.getPaid;
      body = (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
            <Dot icon="users" bg="#E7DDF4" color={colors.plum} />
            <View style={[{ flex: 1, gap: 2, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 22, borderTopLeftRadius: 6, backgroundColor: colors.white }, shadow.card]}>
              <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{W.customer}</Text>
              <Text style={{ fontFamily: fonts[900], fontSize: 18, lineHeight: 24, color: colors.ink }}>{W.getPaidMsg}</Text>
            </View>
          </View>
          <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 23, color: colors.plum }}>{W.getPaidQ}</Text>
          <History moves={[{ task: 'getPaid', who: W.customer, amount: AMOUNT.getPaid }, ...moves.filter((m) => m.task !== 'getPaid').reverse()]} highlight={0} />
          {got && <Feedback head={W.getPaidWell} />}
        </>
      );
      bottom = got ? <PrimaryButton label={W.backToWallet} icon="wallet" onPress={home} /> : <PrimaryButton label={W.getPaidYes} icon="check" onPress={() => mark('getPaid', add({ task: 'getPaid', who: W.customer, amount: AMOUNT.getPaid }))} />;
      break;
    }
    case 'history':
      title = W.historyTitle;
      body = moves.length ? (
        <>
          <Text style={{ fontFamily: fonts[700], fontSize: 15, color: colors.muted }}>{W.historyTap}</Text>
          <History
            moves={[...moves].reverse()}
            onPick={(mv) => {
              mark('receipt');
              setMode({ m: 'receipt', move: mv });
            }}
          />
        </>
      ) : (
        <Note icon="receipt" tone="lilac" text={W.historyEmpty} />
      );
      bottom = <SecondaryButton label={W.backToWallet} icon="back" onPress={home} />;
      break;
    case 'receipt':
      body = <ReceiptCard move={mode.move} />;
      onBack = () => setMode({ m: 'history' });
      bottom = <PrimaryButton label={W.backToWallet} icon="wallet" onPress={home} />;
      break;
  }

  return (
    <Screen background={<PracticeBackground />} bottom={bottom ? <BottomBar>{bottom}</BottomBar> : undefined}>
      <TopBar label={label(id)} beat={beat} onBack={onBack} />
      <PracticeTag />
      {title ? <Title size={24}>{title}</Title> : null}
      {body}
    </Screen>
  );
}

function Avatar({ name, size }: { name: string; size: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: '#E7DDF4', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: fonts[900], fontSize: size * 0.42, color: colors.plum }}>{name[0]}</Text>
    </View>
  );
}

/** P18: check the name and the amount before you pay or send. Both ticks, then Pay or Send. */
function CheckSend({ toLabel, who, sub, amount, checks, action, onGo }: { toLabel: string; who: string; sub?: string; amount: number; checks: string[]; action: string; onGo: () => void }) {
  const [ticked, setTicked] = useState<number[]>([]);
  const all = ticked.length === checks.length;
  return (
    <>
      <WhiteCard style={{ alignItems: 'center', gap: 8, padding: 18, borderRadius: 28 }}>
        <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{toLabel}</Text>
        {sub ? <Avatar name={who} size={60} /> : <Dot icon="shop" bg="#E7DDF4" color={colors.plum} size={60} iconSize={28} />}
        <Text style={{ fontFamily: fonts[900], fontSize: 22, color: colors.plum, textAlign: 'center' }}>{who}</Text>
        {sub ? <Text style={{ fontFamily: fonts[700], fontSize: 15, color: colors.muted }}>{sub}</Text> : null}
        <Text style={{ fontFamily: fonts[900], fontSize: 36, color: colors.ink }}>{`RM${amount.toFixed(2)}`}</Text>
      </WhiteCard>
      <View style={{ gap: 2 }}>
        {checks.map((c, n) => (
          <TickRow key={c} label={c} on={ticked.includes(n)} onPress={() => setTicked((x) => (x.includes(n) ? x.filter((y) => y !== n) : [...x, n]))} />
        ))}
      </View>
      <Note icon="lock" text={W.pinNote} />
      <PrimaryButton label={action} icon="send" disabled={!all} onPress={onGo} />
    </>
  );
}

/** The practice PIN: any 6 numbers. Held only while she taps; never saved. */
function PracticePin({ onDone }: { onDone: () => void }) {
  const [pin, setPin] = useState('');
  const press = (d: string) => {
    tap();
    const p = (pin + d).slice(0, 6);
    setPin(p);
    if (p.length === 6) {
      setPin('');
      onDone();
    }
  };
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];
  return (
    <>
      <Text style={{ fontFamily: fonts[700], fontSize: 16, color: colors.muted }}>{W.pinSub}</Text>
      <View accessibilityLabel={`${pin.length} / 6`} style={{ flexDirection: 'row', justifyContent: 'center', gap: 14, paddingVertical: 8 }}>
        {Array.from({ length: 6 }, (_, i) => (
          <View key={i} style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: i < pin.length ? colors.plum : colors.white, borderWidth: 2, borderColor: colors.plum }} />
        ))}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10, paddingHorizontal: 20 }}>
        {keys.map((k, i) =>
          k === '' ? (
            <View key={i} style={{ width: '28%', height: 56 }} />
          ) : (
            <Pressable
              key={i}
              accessibilityRole="button"
              accessibilityLabel={k === 'del' ? W.pinDelete : W.pinDigit(k)}
              onPress={() => (k === 'del' ? setPin((p) => p.slice(0, -1)) : press(k))}
              style={[{ width: '28%', height: 56, borderRadius: 18, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' }, shadow.card]}>
              {k === 'del' ? <Icon name="back" size={22} color={colors.plum} /> : <Text style={{ fontFamily: fonts[900], fontSize: 24, color: colors.ink }}>{k}</Text>}
            </Pressable>
          ),
        )}
      </View>
      <Note icon="lock" text={W.pinNote} />
    </>
  );
}

function ReceiptCard({ move }: { move: Move }) {
  const inn = move.amount > 0;
  return (
    <WhiteCard style={{ gap: 0, padding: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 6 }}>
        <Dot icon="receipt" bg={GREEN_BG} color={GREEN_TXT} />
        <Words style={{ flex: 1, fontFamily: fonts[900], fontSize: 19, color: colors.plum }}>{W.receipt}</Words>
      </View>
      <MoneyRow left={inn ? W.receiptFrom : W.receiptTo} right={move.who} />
      <MoneyRow left={W.receiptAmount} right={`${inn ? '+' : '−'}RM${Math.abs(move.amount).toFixed(2)}`} bold color={inn ? GREEN_TXT : colors.ink} />
      <MoneyRow left={W.receiptTime} right={W.receiptToday(timeNow())} line={false} />
    </WhiteCard>
  );
}

function History({ moves, highlight, onPick }: { moves: Move[]; highlight?: number; onPick?: (m: Move) => void }) {
  return (
    <WhiteCard style={{ gap: 0, paddingVertical: 6 }}>
      {moves.map((mv, i) => {
        const inn = mv.amount > 0;
        const row = (
          <View
            style={[
              { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingVertical: 6, borderBottomWidth: i < moves.length - 1 ? 1.5 : 0, borderBottomColor: ROSE },
              i === highlight && { marginHorizontal: -8, paddingHorizontal: 8, borderRadius: 14, backgroundColor: '#F2FAF5' },
            ]}>
            <Dot icon={mv.task === 'pay' ? 'shop' : mv.task === 'send' ? 'send' : 'coins'} bg={inn ? GREEN_BG : '#E7DDF4'} color={inn ? GREEN_TXT : colors.plum} size={36} iconSize={18} />
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>{mv.who}</Text>
            <Text style={{ fontFamily: fonts[900], fontSize: 16, color: inn ? GREEN_TXT : colors.ink }}>{`${inn ? '+' : '−'}RM${Math.abs(mv.amount).toFixed(2)}`}</Text>
          </View>
        );
        return onPick ? (
          <Pressable
            key={i}
            accessibilityRole="button"
            accessibilityLabel={`${mv.who}, ${inn ? '+' : '−'}${rm(Math.abs(mv.amount))}`}
            onPress={() => {
              tap();
              onPick(mv);
            }}>
            {row}
          </Pressable>
        ) : (
          <View key={i}>{row}</View>
        );
      })}
      <MoneyRow left={W.startLine} right={rm(START)} color={colors.muted} line={false} />
    </WhiteCard>
  );
}

/** A pretend QR code: a picture only. The camera is never used. */
function PretendQr({ size }: { size: number }) {
  const n = 21;
  const c = size / n;
  const finder = (x: number, y: number) => ((x < 7 || x >= n - 7) && y < 7 ? true : x < 7 && y >= n - 7);
  const cells: [number, number][] = [];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      if (finder(x, y)) continue;
      // A fixed pattern, so it looks the same every time.
      if ((x * 7 + y * 13 + ((x * y) % 5)) % 3 === 0) cells.push([x, y]);
    }
  const box = (x: number, y: number, k: string) => (
    <>
      <Rect key={`${k}a`} x={x * c} y={y * c} width={7 * c} height={7 * c} fill={colors.ink} />
      <Rect key={`${k}b`} x={(x + 1) * c} y={(y + 1) * c} width={5 * c} height={5 * c} fill={colors.white} />
      <Rect key={`${k}c`} x={(x + 2) * c} y={(y + 2) * c} width={3 * c} height={3 * c} fill={colors.ink} />
    </>
  );
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width={size} height={size}>
        {cells.map(([x, y]) => (
          <Rect key={`${x}-${y}`} x={x * c} y={y * c} width={c} height={c} fill={colors.ink} />
        ))}
        {box(0, 0, 'tl')}
        {box(n - 7, 0, 'tr')}
        {box(0, n - 7, 'bl')}
      </Svg>
    </View>
  );
}

// Money: real or scam? The same game as lesson 2.1, with 6 new cards.
export function MoneyScamScreen(ctx: LessonCtx) {
  const answers = useStore((st) => st.answers.moneyScam);
  const setAnswers = useStore((st) => st.setAnswers);
  return <ScamGame ctx={ctx} cards={s.m3.scam.cards as readonly ScamCard[]} answers={answers} save={(a) => setAnswers({ moneyScam: a })} />;
}

const A = s.m3.aisha;

// P19: Aisha's hard week. Each choice plays a short scene, then kind feedback.
export function AishaScreen({ id, beat, next, back }: LessonCtx) {
  const tried = useStore((st) => st.answers.aisha);
  const setAnswers = useStore((st) => st.setAnswers);
  const [pick, setPick] = useState<number | null>(null);
  const c = pick === null ? undefined : A.choices[pick];
  const choose = (n: number) => {
    setPick(n);
    setAnswers((a) => (a.aisha.includes(n) ? {} : { aisha: [...a.aisha, n] }));
  };
  return (
    <Screen
      bottom={
        <BottomBar>
          {c && tried.length < A.choices.length ? (
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <SecondaryButton label={A.tryAnother} icon="refresh" onPress={() => setPick(null)} />
              <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
            </View>
          ) : (
            <PrimaryButton label={s.common.next} icon="arrow" disabled={tried.length === 0} onPress={next} />
          )}
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={c ? () => setPick(null) : back} />
      <LabelRow label={A.eyebrow} meta={tried.length ? A.tried(tried.length) : A.meta} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 24, backgroundColor: '#EEF0FA' }}>
        <Dot icon="rain" bg={colors.white} color="#3F4C8A" size={48} iconSize={24} />
        <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 17, lineHeight: 23, color: colors.ink }}>{A.introPlain}</Text>
        <ListenButton flat size={40} label={`${s.common.listen}: ${A.introPlain}`} />
      </View>
      {!c ? (
        <View style={{ gap: 8 }}>
          {A.choices.map((ch, n) => (
            <Choice
              key={ch.name}
              icon={ch.icon as IconName}
              title={ch.name}
              sub={ch.sub || undefined}
              on={tried.includes(n)}
              tone={tried.includes(n) ? (ch.tone === 'warn' ? 'sel' : 'good') : undefined}
              onPress={() => choose(n)}
            />
          ))}
        </View>
      ) : (
        <>
          <Choice icon={c.icon as IconName} title={c.name} sub={c.sub || undefined} on tone={c.tone === 'warn' ? 'sel' : 'good'} onPress={() => setPick(null)} />
          <View style={{ gap: 8 }}>
            {c.scene.map(([icon, text], n) => (
              <View key={text} style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
                <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: colors.plum, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontFamily: fonts[900], fontSize: 14, color: colors.white }}>{n + 1}</Text>
                </View>
                <Dot icon={icon as IconName} bg={c.tone === 'warn' && n > 0 ? YELLOW_BG : GREEN_BG} color={c.tone === 'warn' && n > 0 ? '#7A5600' : GREEN_TXT} size={36} iconSize={18} />
                <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.ink }}>{text}</Text>
              </View>
            ))}
          </View>
          <Feedback tone={c.tone === 'warn' ? 'warn' : 'good'} head={c.head} text={c.text || undefined} />
        </>
      )}
    </Screen>
  );
}

// P20: loan shark warning signs, and what to do. 999 if in danger, 997 for scams.
export function LoanSignsScreen({ id, beat, next, back }: LessonCtx) {
  const g = s.m3.signs;
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={g.sub}>
        {g.title}
      </Title>
      <WhiteCard style={{ gap: 0, paddingVertical: 4 }}>
        {g.items.map(([icon, text], n) => (
          <View key={text} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, borderBottomWidth: n < g.items.length - 1 ? 1.5 : 0, borderBottomColor: ROSE }}>
            <Dot icon={icon as IconName} bg={colors.coralBg} color={colors.coralText} size={34} iconSize={17} />
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.ink }}>{text}</Text>
          </View>
        ))}
      </WhiteCard>
      <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{g.whatToDo}</Text>
      <TeachCard icon="x" title={g.dont} tint="coral" />
      {/* TODO: check with CSB what learners should do and who they can contact first. Add the official KPKT i-Kredit link after checking. */}
      <TeachCard icon="shield" title={g.licensed} tint="lilac" />
      <LinkRow icon="phone" title={g.call999} url={LINKS.call999} primary noIcon />
      <LinkRow icon="shield" title={g.call997} url={LINKS.call997} noIcon />
    </Screen>
  );
}

/** The safe money card (3.4 Show, and My Kit). */
export function SafeMoneyCard() {
  const a = useStore((st) => st.answers);
  const c = s.m3.safeCard;
  const cards = s.m3.scam.cards as readonly ScamCard[];
  return (
    <>
      <WhiteCard style={{ gap: 0, padding: 16 }}>
        <MoneyRow left={c.wallet(a.wallet.length)} right={<Icon name="wallet" size={20} color={colors.plum} />} />
        <MoneyRow left={c.scam(scamScore(a.moneyScam, cards), cards.length)} right={<Icon name="shield" size={20} color={colors.plum} />} line={false} />
      </WhiteCard>
      <View style={{ gap: 8, padding: 16, borderRadius: 24, backgroundColor: YELLOW_CARD, borderWidth: 2, borderColor: YELLOW_BG }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon name="warn" size={20} color="#7A5600" />
          <Text style={{ fontFamily: fonts[900], fontSize: 17, color: '#7A5600' }}>{c.redFlags}</Text>
        </View>
        {c.flags.map((f) => (
          <View key={f} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Icon name="x" size={16} strokeWidth={3} color={colors.coralText} />
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.ink }}>{f}</Text>
          </View>
        ))}
      </View>
    </>
  );
}

// 3.4 Show: her safe money card. "Save" goes to Feel; "Do it for real" goes on to the optional Touch 'n Go screen.
export function SafeMoneyScreen({ id, beat, next, back, jump }: LessonCtx) {
  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ gap: 10 }}>
            <SecondaryButton label={s.m3.safeCard.forReal} icon="link" onPress={next} />
            <PrimaryButton label={s.m3.safeCard.save} icon="check" onPress={() => jump('feel')} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.m3.safeCard.sub}>
        {s.m3.safeCard.title}
      </Title>
      <SafeMoneyCard />
    </Screen>
  );
}

// P21: do it for real (optional). The warnings first, then the Touch 'n Go download link and the 2 official guides.
// Nothing in the app connects to a real e-wallet.
export function RealTngScreen({ id, beat, next, back }: LessonCtx) {
  const r = s.m3.real;
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={r.finish} icon="check" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <LabelRow label={r.eyebrow} meta={r.meta} />
      <Title size={24}>{r.title}</Title>
      {/* TODO: check with CSB that these rules are still current (Malaysia started a new refugee registration system in 2026). */}
      <View style={{ gap: 10, padding: 16, borderRadius: 24, backgroundColor: YELLOW_CARD, borderWidth: 2, borderColor: YELLOW_BG }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon name="warn" size={20} color="#7A5600" />
          <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 16, color: '#7A5600' }}>{r.first}</Text>
          <ListenButton flat size={40} label={`${s.common.listen}: ${r.first}`} />
        </View>
        {r.rules.map(([icon, text]) => (
          <View key={text} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Dot icon={icon as IconName} bg={YELLOW_BG} color="#7A5600" size={32} iconSize={16} />
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, lineHeight: 19, color: colors.ink }}>{text}</Text>
          </View>
        ))}
      </View>
      <LinkRow icon="phone" title={r.getApp} sub={s.m2.opensStore} url={LINKS.tngApp} primary />
      <LinkRow icon="book" title={r.unhcr} sub={r.unhcrSub} url={LINKS.tngUnhcr} />
      <LinkRow icon="book" title={r.tng} sub={r.tngSub} url={LINKS.tngGuide} />
      <TextButton label={r.notNow} onPress={next} />
    </Screen>
  );
}
