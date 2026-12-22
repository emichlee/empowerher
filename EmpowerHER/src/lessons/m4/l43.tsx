import { router } from 'expo-router';
import { ComponentRef, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { BottomBar, DashedButton, Icon, IconName, ListenButton, plain, PlayBar, PrimaryButton, PrivateNote, Screen, SecondaryButton, tap, Title, TopBar, VoiceSheet, Words, WordTip } from '@/components';
import { s } from '@/strings';
import { removeMedia } from '@/files';
import { Answers, KstCol, KstNote, lookBack, ProudPhoto, RoundPlan, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx, lessonUrl } from '../engine';
import { byWork, workKind } from '../work';
import { Pill } from '../m2/ui';
import { plural, rm } from '../m3/money';
import { Feedback, GREEN_TXT, TeachCard } from '../m3/ui';
import { planCount, planTasks, soldLittle } from './sales';
import { AddProudSheet, asSeller, Box, capture, DeleteSheet, longDate, M4Note, newId, ProudPhotoSheet, ProudWall, roundResults, salesInfo, SalesInfo, shareImage } from './ui';

// Lesson 4.3 Look back and improve (curriculum.md section 6). Screens S15 to S17.
// The results are added up from her order board with small pure functions (sales.ts).

const M = s.m4;
const R = M.results;

/** Confetti-style shapes (no emoji), for the celebrate card. */
export function Shapes() {
  const bits: [number, number, string, number, boolean][] = [
    [20, 14, colors.accent, 20, false],
    [300, 24, '#E0B54A', 0, true],
    [260, 110, '#9FD9B9', 0, false],
    [60, 112, '#FFC9BC', 0, true],
    [150, 10, '#9FD9B9', 30, false],
  ];
  return (
    <>
      {bits.map(([x, y, c, r, round], i) => (
        <View key={i} pointerEvents="none" style={{ position: 'absolute', left: x, top: y, width: round ? 9 : 12, height: round ? 9 : 7, borderRadius: round ? 5 : 3, backgroundColor: c, transform: [{ rotate: `${r}deg` }] }} />
      ))}
    </>
  );
}

export function Stat({ label: l, value, green }: { label: string; value: string; green?: boolean }) {
  return (
    <View style={[{ width: '47%', flexGrow: 1, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: green ? '#F2FAF5' : colors.white }, shadow.card]}>
      <Words style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{l}</Words>
      <Text style={{ fontFamily: fonts[900], fontSize: 24, color: green ? GREEN_TXT : colors.ink }}>{value}</Text>
    </View>
  );
}

/** The 4 numbers: sold (of her goal, if it is a number), money in (paid only), cost, profit. */
function StatGrid({ a, info }: { a: Answers; info: SalesInfo }) {
  const r = roundResults(a);
  const counted = !a.launch.plan || a.launch.plan.goalKind === 'number';
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      <Stat label={byWork(R.sold, info.work)} value={counted ? R.soldOf(r.sold, r.goal) : String(r.sold)} />
      <Stat label={R.moneyIn} value={rm(r.moneyIn)} />
      <Stat label={R.cost} value={r.hasCost ? rm(r.cost) : '?'} />
      <Stat label={R.profit} value={r.hasCost ? rm(r.profit) : '?'} green={r.hasCost && r.profit >= 0} />
      {!r.hasCost && <View style={{ width: '100%' }}><M4Note icon="coins" tone="rose" text={R.noCost} /></View>}
    </View>
  );
}

// S15: celebrate first, then her results from the order board.
export function ResultsScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const info = salesInfo(a);
  const r = roundResults(a);
  // A next round has her own plan. With her own goal, she says if she reached it (sales are not compared).
  const plan = a.launch.plan;
  const own = !!plan && plan.goalKind !== 'number';
  const little = !own && soldLittle(r.sold, r.goal);
  const steps = plan && a.launch.start ? planCount(planTasks(plan, a.launch.days, a.launch.start), a.launch.ticks) : undefined;
  return (
    <Screen
      bottom={
        <BottomBar>
          {/* Sold little: straight to keep, stop, try (curriculum.md 4.3 step 2). */}
          <PrimaryButton label={R.next} icon="arrow" onPress={() => (little ? router.push(lessonUrl(id, 'do', 2)) : next())} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <View style={{ alignItems: 'center', gap: 6, paddingVertical: 18, paddingHorizontal: 16, borderRadius: 28, backgroundColor: colors.plum, overflow: 'hidden' }}>
        <Shapes />
        <Icon name="award" size={36} color={colors.white} />
        <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 24, color: colors.white }}>
          {R.did}
        </Text>
        <Text style={{ fontFamily: fonts[700], fontSize: 15, color: '#EBD9F0' }}>{r.sold ? R.started : R.tried}</Text>
      </View>
      {own && plan && <ReachedBox plan={plan} />}
      <StatGrid a={a} info={info} />
      {!!steps?.of && <M4Note icon="check" tone="green" text={M.round.card.steps(steps.done, steps.of)} />}
      {r.notPaid.length > 0 && <M4Note icon="clock" tone="rose" text={R.notPaid(r.notPaid.map((o) => o.nick).join(', '), rm(r.notPaidTotal))} />}
      {little && <M4Note icon="heart" tone="green" text={R.little} />}
      <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted, textAlign: 'center' }}>
        {R.fromBoard} {R.paidOnly}
      </Text>
      <WordTip />
    </Screen>
  );
}

/** "Did you reach your goal?" Yes, almost or not yet: every answer gets a kind reply. */
function ReachedBox({ plan }: { plan: RoundPlan }) {
  const reached = useStore((st) => st.answers.launch.reached);
  const setAnswers = useStore((st) => st.setAnswers);
  const Q = M.round.reached;
  if (!plan.goalText && !plan.goalVoice) return null;
  const reply = reached && Q.replies[reached];
  return (
    <>
      <Box>
        <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 18, color: colors.plum }}>
          {Q.title}
        </Text>
        {plan.goalText ? <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>“{plan.goalText}”</Text> : null}
        {plan.goalVoice ? <PlayBar uri={plan.goalVoice} label={M.round.goal.voice} /> : null}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {(['yes', 'almost', 'notYet'] as const).map((k) => {
            const [icon, t] = Q.choices[k];
            return <Pill key={k} label={t} icon={icon as IconName} on={reached === k} onPress={() => setAnswers((x) => ({ launch: { ...x.launch, reached: k } }))} />;
          })}
        </View>
      </Box>
      {reply && <Feedback head={reply[0]} text={reply[1]} />}
    </>
  );
}

// What customers said: her feedback voice notes play back; she taps what she heard most.
export function HeardScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const setAnswers = useStore((st) => st.setAnswers);
  const info = salesInfo(a);
  const H = M.heard;
  const notes = Object.values(a.launch.ticks)
    .map((t) => t.recording)
    .filter((u): u is string => !!u);
  const tags = byWork(H.tags, info.work);
  const toggle = (t: string) => setAnswers((x) => ({ heard: x.heard.includes(t) ? x.heard.filter((y) => y !== t) : [...x.heard, t] }));
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={H.sub}>
        {H.title}
      </Title>
      {notes.length ? (
        <View style={{ gap: 8 }}>
          {notes.map((u, i) => (
            <PlayBar key={u} uri={u} label={H.noteN(i + 1)} />
          ))}
        </View>
      ) : (
        <M4Note icon="mic" tone="rose" text={H.none} />
      )}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {tags.map(([icon, t]) => {
          const on = a.heard.includes(t);
          return (
            <Pressable
              key={t}
              accessibilityRole="checkbox"
              aria-checked={on}
              accessibilityLabel={t}
              onPress={() => {
                tap();
                toggle(t);
              }}
              style={[{ height: 44, paddingHorizontal: 14, borderRadius: 999, backgroundColor: on ? colors.plum : colors.white, flexDirection: 'row', alignItems: 'center', gap: 6 }, shadow.card]}>
              <Icon name={(on ? 'check' : icon) as IconName} size={16} strokeWidth={on ? 3 : 2.2} color={on ? colors.white : colors.plum} />
              <Text style={{ fontFamily: fonts[800], fontSize: 15, color: on ? colors.white : colors.plum }}>{t}</Text>
            </Pressable>
          );
        })}
      </View>
      <PrivateNote />
    </Screen>
  );
}

export const KST_COLS: { id: KstCol; icon: IconName; color: string; bg: string }[] = [
  { id: 'keep', icon: 'check', color: GREEN_TXT, bg: '#F2FAF5' },
  { id: 'stop', icon: 'x', color: colors.coralText, bg: '#FFF1EC' },
  { id: 'try', icon: 'bulb', color: '#7A5600', bg: '#FFFBEB' },
];

/** "One thing you did well" and "One thing to try next" (4.3 step 4). */
export function kstFeedback(a: Answers) {
  const info = salesInfo(a);
  const r = roundResults(a);
  const well = byWork(M.kst.well, info.work)(r.sold, plural(info.unit, r.sold), r.hasCost && r.profit > 0 ? rm(r.profit) : undefined);
  const t = a.keepStopTry.try[0];
  const said = a.keepStopTry.notes.some((n) => n.col === 'try');
  return { well, toTry: t ? M.kst.tryPick(t) : said ? M.kst.tryOwn : M.kst.tryNone };
}

/** Her "try" ideas as words: the cards she picked, and "My voice note" if she said her own. */
export const tryIdeas = ({ keepStopTry: k }: Answers) => [...k.try, ...(k.notes.some((n) => n.col === 'try') ? [M.kst.ownNote] : [])];

/** Her own "Say my own" voice notes: which column, play, and delete (4.3). Without onDelete they only play (4.4). */
export function KstNotes({ notes, onDelete }: { notes: KstNote[]; onDelete?: (n: KstNote) => void }) {
  return (
    <View style={{ gap: 8 }}>
      {notes.map((n, i) => {
        const col = KST_COLS.find((c) => c.id === n.col)!;
        const name = M.kst.note(M.kst.cols[n.col], i + 1);
        return (
          <View key={n.id} style={[{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8, paddingLeft: 8, paddingRight: onDelete ? 4 : 8, borderRadius: 22, backgroundColor: colors.white }, shadow.card]}>
            <View style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: col.bg, alignItems: 'center', justifyContent: 'center', gap: 2 }}>
              <Icon name={col.icon} size={16} strokeWidth={3} color={col.color} />
              <Text style={{ fontFamily: fonts[900], fontSize: 13, color: col.color }}>{M.kst.cols[n.col]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <PlayBar uri={n.uri} label={name} />
            </View>
            {onDelete && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${M.kst.deleteNote}. ${name}`}
                onPress={() => {
                  tap();
                  onDelete(n);
                }}
                style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="trash" size={20} color={colors.muted} />
              </Pressable>
            )}
          </View>
        );
      })}
    </View>
  );
}

/** "Say my own": tap Keep, Stop or Try, then record. Every recording is a new note, so none is replaced. */
function OwnNoteSheet({ onClose }: { onClose: () => void }) {
  const setAnswers = useStore((st) => st.setAnswers);
  const [col, setCol] = useState<KstCol | null>(null);
  return (
    <VoiceSheet
      title={M.kst.own}
      sub={M.kst.ownSub}
      ready={col !== null}
      onClose={onClose}
      onKeep={(uri) => {
        if (col) setAnswers((x) => ({ keepStopTry: { ...x.keepStopTry, notes: [...x.keepStopTry.notes, { id: newId(), col, uri }] } }));
        onClose();
      }}>
      <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 10, padding: 3 }}>
        {KST_COLS.map((c) => {
          const on = col === c.id;
          return (
            <Pressable
              key={c.id}
              accessibilityRole="radio"
              aria-checked={on}
              accessibilityLabel={M.kst.cols[c.id]}
              onPress={() => {
                tap();
                setCol(c.id);
              }}
              style={[
                { flex: 1, height: 72, borderRadius: 20, backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center', gap: 4 },
                shadow.card,
                on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
              ]}>
              <Icon name={c.icon} size={22} strokeWidth={3} color={c.color} />
              <Text style={{ fontFamily: fonts[900], fontSize: 16, color: c.color }}>{M.kst.cols[c.id]}</Text>
            </Pressable>
          );
        })}
      </View>
    </VoiceSheet>
  );
}

// S16: keep, stop, try. Three columns of cards; she picks one or more in each, or records her own.
export function KstScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const setAnswers = useStore((st) => st.setAnswers);
  const [rec, setRec] = useState(false);
  const [removing, setRemoving] = useState<KstNote | null>(null);
  const kst = a.keepStopTry;
  const cards = byWork(M.kst.cards, salesInfo(a).work);
  const remove = (n: KstNote) => {
    removeMedia(n.uri);
    setAnswers((x) => ({ keepStopTry: { ...x.keepStopTry, notes: x.keepStopTry.notes.filter((y) => y.id !== n.id) } }));
  };
  const toggle = (c: KstCol, t: string) => setAnswers((x) => ({ keepStopTry: { ...x.keepStopTry, [c]: x.keepStopTry[c].includes(t) ? x.keepStopTry[c].filter((y) => y !== t) : [...x.keepStopTry[c], t] } }));
  const fb = kstFeedback(a);
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={M.kst.sub}>
        {M.kst.title}
      </Title>
      <View style={{ flexDirection: 'row', gap: 6 }}>
        {KST_COLS.map((c) => (
          <View key={c.id} style={{ flex: 1, minWidth: 0, gap: 6, paddingVertical: 10, paddingHorizontal: 5, borderRadius: 20, backgroundColor: c.bg }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
              <Icon name={c.icon} size={16} strokeWidth={3} color={c.color} />
              <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 15, color: c.color }}>
                {M.kst.cols[c.id]}
              </Text>
            </View>
            {/* Her old picks stay, even if her kind of work has changed since. */}
            {[...new Set<string>([...cards[c.id], ...kst[c.id]])].map((t) => {
              const on = kst[c.id].includes(t);
              return (
                <Pressable
                  key={t}
                  accessibilityRole="checkbox"
                  aria-checked={on}
                  accessibilityLabel={`${M.kst.cols[c.id]}: ${t}`}
                  onPress={() => {
                    tap();
                    toggle(c.id, t);
                  }}
                  style={[
                    { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, padding: 7, borderRadius: 12, backgroundColor: colors.white },
                    on && { outlineWidth: 2.5, outlineStyle: 'solid', outlineColor: colors.accent },
                  ]}>
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 6,
                      borderWidth: 2,
                      borderColor: on ? colors.successFill : colors.dashed,
                      backgroundColor: on ? colors.successFill : colors.white,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    {on && <Icon name="check" size={12} strokeWidth={3.4} color={colors.white} />}
                  </View>
                  <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 12, lineHeight: 16, color: colors.ink }}>{t}</Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
      {kst.notes.length > 0 && (
        <View style={{ gap: 8 }}>
          <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>
            {M.kst.notes}
          </Text>
          <KstNotes notes={kst.notes} onDelete={setRemoving} />
        </View>
      )}
      <View style={{ flexDirection: 'row' }}>
        <DashedButton label={kst.notes.length ? M.kst.ownMore : M.kst.own} icon="mic" onPress={() => setRec(true)} />
      </View>
      <View style={{ gap: 6, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 22, backgroundColor: colors.successBg }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon name="check" size={18} strokeWidth={3} color={colors.successText} />
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.successText }}>{M.kst.wellHead}</Text>
        </View>
        <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.ink }}>{fb.well}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 2 }}>
          <Icon name="bulb" size={18} color={colors.coralText} />
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.coralText }}>{M.kst.tryHead}</Text>
        </View>
        <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.ink }}>{fb.toTry}</Text>
      </View>
      {rec && <OwnNoteSheet onClose={() => setRec(false)} />}
      <DeleteSheet visible={!!removing} title={M.kst.deleteTitle} text={M.kst.deleteText} onClose={() => setRemoving(null)} onDelete={() => removing && remove(removing)} />
    </Screen>
  );
}

// Make it better: short teaching cards, from the manual's vocational sessions (curriculum.md 4.3 step 5).
// "I'm learning for now": the same cards as "If you start one day", in words for her own kind of work.
export function BetterScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const learn = lookBack(a) === 'learning';
  const work = learn ? workKind(a) : salesInfo(a).work;
  const T = learn ? M.learn.better : M.better;
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={T.sub}>
        {T.title}
      </Title>
      <View style={{ gap: 10 }}>
        {/* TODO: check with CSB — food hygiene guidance for home sellers ("Clean and safe" card). */}
        {byWork(M.better.cards, work).map(([icon, t, d]) => (
          <TeachCard key={t} icon={icon as IconName} title={t} text={d} right={<ListenButton flat size={40} label={`${s.common.listen}: ${plain(t)}`} />} />
        ))}
      </View>
      {(!learn || a.priceSheet.saved) && <SecondaryButton label={M.better.openSheet} icon="tag" onPress={() => router.push('/kit/priceSheet')} />}
    </Screen>
  );
}

// S17: my proud wall. Private photos of things she made and sold; she can add more any time.
export function ProudScreen({ id, beat, next, back }: LessonCtx) {
  const photos = useStore((st) => st.answers.proud);
  const [adding, setAdding] = useState(false);
  const [open, setOpen] = useState<ProudPhoto | null>(null);
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={M.proud.sub}>
        {M.proud.title}
      </Title>
      <ProudWall photos={photos} onAdd={() => setAdding(true)} onOpen={setOpen} />
      <PrivateNote text={M.proud.private} />
      <AddProudSheet visible={adding} onClose={() => setAdding(false)} />
      <ProudPhotoSheet photo={open} onClose={() => setOpen(null)} />
    </Screen>
  );
}

/** Her results card (4.3 Show, My Kit): what she sold and earned, for this round. Always her own launch, also while she is learning for now. */
export function ResultsCardView({ a: all }: { a: Answers }) {
  const a = asSeller(all);
  const info = salesInfo(a);
  const l = a.launch;
  return (
    <View style={[{ gap: 12, padding: 16, borderRadius: 26, backgroundColor: colors.bg }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.plum, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="trend" size={24} color={colors.white} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 19, lineHeight: 24, color: colors.plum }}>{info.name}</Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>
            {[M.resultsCard.round(Math.max(1, l.round)), l.start ? longDate(l.start) : ''].filter(Boolean).join(' · ')}
          </Text>
        </View>
      </View>
      <StatGrid a={a} info={info} />
    </View>
  );
}

// Show: her results card. She can share it with her CSB group if she wants.
export function ResultsCardScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const ref = useRef<ComponentRef<typeof View>>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const share = async () => {
    setMsg(null);
    const image = await capture(ref);
    if (!image || !(await shareImage(image, 'my-results.png'))) setMsg(M.card.cantShare);
  };
  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={M.resultsCard.share} icon="share" onPress={share} />
            <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={M.resultsCard.sub}>
        {M.resultsCard.title}
      </Title>
      <View ref={ref} collapsable={false}>
        <ResultsCardView a={a} />
      </View>
      {msg && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>{msg}</Text>}
      <PrivateNote />
    </Screen>
  );
}

