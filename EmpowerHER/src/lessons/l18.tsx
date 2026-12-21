import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import {
  BottomBar,
  Icon,
  IconCircle,
  IconName,
  PrimaryButton,
  RecordPanel,
  Screen,
  SecondaryButton,
  tap,
  TextButton,
  Title,
  TopBar,
  useVoice,
} from '@/components';
import { keepMedia } from '@/files';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label } from './common';
import { LessonCtx } from './engine';

const LEVEL_COLOURS = [
  [colors.successBg, colors.success],
  ['#FFF1C2', '#8A6100'],
  [colors.coralBg, colors.coralText],
] as const;

function LevelPill({ level }: { level: number }) {
  const [bg, fg] = LEVEL_COLOURS[level];
  return (
    <View style={{ paddingVertical: 2, paddingHorizontal: 10, borderRadius: 999, backgroundColor: bg }}>
      <Text style={{ fontFamily: fonts[800], fontSize: 14, color: fg }}>{s.l18.levels[level]}</Text>
    </View>
  );
}

function Header({ situation, level }: { situation: number; level: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 8 }}>
      <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{s.l18.situations[situation]}</Text>
      <LevelPill level={level} />
    </View>
  );
}

function Them({ text }: { text: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8 }}>
      <IconCircle icon="leaf" tint="mint" size={36} iconSize={18} />
      <View style={[{ maxWidth: 250, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, borderBottomLeftRadius: 6, backgroundColor: colors.white }, shadow.card]}>
        <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 22, color: colors.ink }}>{text}</Text>
      </View>
    </View>
  );
}

function Me({ text }: { text: string }) {
  return (
    <View style={{ alignSelf: 'flex-end', maxWidth: 260, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, borderBottomRightRadius: 6, backgroundColor: colors.plum }}>
      <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 22, color: colors.white }}>{text}</Text>
    </View>
  );
}

// 1.8 Do: choose a situation, a level and a way to practise. The AI partner is hidden in v1.
export function L18Choose({ id, beat, next, back }: LessonCtx) {
  const setup = useStore((st) => st.answers.practiceSetup);
  const setAnswers = useStore((st) => st.setAnswers);
  const set = (p: Partial<typeof setup>) => setAnswers((a) => ({ practiceSetup: { ...a.practiceSetup, ...p } }));
  const modes: { id: 'pick' | 'say'; icon: IconName }[] = [
    { id: 'pick', icon: 'hand' },
    { id: 'say', icon: 'mic' },
  ];

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.l18.start} icon="play" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24}>{s.l18.title}</Title>
      <View style={{ gap: 8 }}>
        {s.l18.situations.map((t, i) => {
          const on = setup.situation === i;
          return (
            <Pressable
              key={t}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={t}
              onPress={() => {
                tap();
                set({ situation: i });
              }}
              style={[
                { minHeight: 48, paddingHorizontal: 14, borderRadius: 16, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 10 },
                shadow.card,
                on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum },
              ]}>
              <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: on ? colors.plum : colors.chipDim, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontFamily: fonts[900], fontSize: 13, color: on ? colors.white : colors.muted }}>{i + 1}</Text>
              </View>
              <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>{t}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {s.l18.levels.map((t, i) => {
          const on = setup.level === i;
          return (
            <Pressable
              key={t}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={t}
              onPress={() => {
                tap();
                set({ level: i });
              }}
              style={[{ flex: 1, height: 44, borderRadius: 999, backgroundColor: on ? colors.plum : colors.white, alignItems: 'center', justifyContent: 'center' }, shadow.card]}>
              <Text style={{ fontFamily: fonts[800], fontSize: 15, color: on ? colors.white : colors.plum }}>{t}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        {modes.map((m) => {
          const on = setup.mode === m.id;
          const [name, desc] = s.l18.modes[m.id];
          return (
            <Pressable
              key={m.id}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={name}
              onPress={() => {
                tap();
                set({ mode: m.id });
              }}
              style={[
                { flex: 1, height: 92, borderRadius: 20, backgroundColor: on ? colors.accentBg : colors.white, alignItems: 'center', justifyContent: 'center', gap: 4 },
                shadow.card,
                on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
              ]}>
              <Icon name={m.icon} size={24} color={colors.plum} />
              <Text style={{ fontFamily: fonts[900], fontSize: 14, color: colors.ink }}>{name}</Text>
              <Text style={{ fontFamily: fonts[700], fontSize: 12, color: colors.muted }}>{desc}</Text>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

// 1.8 Show: "Pick a reply" chat, or "Say it" recording, depending on her choice.
export function L18Practice(ctx: LessonCtx) {
  const mode = useStore((st) => st.answers.practiceSetup.mode);
  return mode === 'say' ? <L18Say {...ctx} /> : <L18Chat {...ctx} />;
}

// Show the replies in a different order each turn, so the best one isn't always first.
const ORDERS = [
  [0, 1, 2],
  [1, 2, 0],
  [2, 0, 1],
  [1, 0, 2],
  [0, 2, 1],
];
const orderFor = (situation: number, turn: number) => ORDERS[(situation * 2 + turn) % ORDERS.length];

function L18Chat({ id, beat, next, back }: LessonCtx) {
  const { situation, level } = useStore((st) => st.answers.practiceSetup);
  const setAnswers = useStore((st) => st.setAnswers);
  const script = s.l18.scripts[situation];
  const [picks, setPicks] = useState<number[]>([]);
  const turn = picks.length;

  const choose = (i: number) => {
    const all = [...picks, i];
    setPicks(all);
    if (all.length >= script.turns.length) {
      setAnswers((a) => ({ practice: [...a.practice, { situation, level, mode: 'pick', picks: all, at: Date.now() }] }));
      setTimeout(next, 600);
    }
  };

  return (
    <Screen>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Header situation={situation} level={level} />
      <View style={{ gap: 10 }}>
        {script.turns.slice(0, turn + 1).map((t, ti) => (
          <View key={ti} style={{ gap: 10 }}>
            <Them text={t.them[level]} />
            {picks[ti] !== undefined && <Me text={t.replies[picks[ti]].text} />}
          </View>
        ))}
      </View>
      {turn < script.turns.length && (
        <View style={{ gap: 8, marginTop: 4 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{s.l18.chooseReply}</Text>
          {orderFor(situation, turn).map((i, pos) => {
            const r = script.turns[turn].replies[i];
            return (
            <Pressable
              key={i}
              accessibilityRole="button"
              accessibilityLabel={r.text}
              onPress={() => {
                tap();
                choose(i);
              }}
              style={[
                { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 18, backgroundColor: colors.white, minHeight: 50 },
                shadow.card,
              ]}>
              <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: colors.coralBg, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontFamily: fonts[900], fontSize: 14, color: colors.coralText }}>{'ABC'[pos]}</Text>
              </View>
              <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.ink }}>{r.text}</Text>
              <Icon name="speaker" size={18} color={colors.muted} />
            </Pressable>
            );
          })}
        </View>
      )}
    </Screen>
  );
}

function L18Say({ id, beat, next, back }: LessonCtx) {
  const { situation, level } = useStore((st) => st.answers.practiceSetup);
  const setAnswers = useStore((st) => st.setAnswers);
  const v = useVoice(30);
  const first = s.l18.scripts[situation].turns[0];
  const best = first.replies.find((r) => r.q === 2) ?? first.replies[0];

  const keep = async () => {
    const kept = v.uri ? await keepMedia(v.uri, 'audio') : undefined;
    setAnswers((a) => ({ practice: [...a.practice, { situation, level, mode: 'say', recording: kept, at: Date.now() }] }));
    next();
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.keep} icon="check" onPress={keep} disabled={!v.uri || v.recording} />
          <TextButton label={s.common.skip} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Header situation={situation} level={level} />
      <Them text={first.them[level]} />
      <Title size={20}>{s.l18.yourTurn}</Title>
      <View style={{ gap: 4, padding: 14, borderRadius: 20, backgroundColor: colors.coralBg }}>
        <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>{s.l18.youCouldSay}</Text>
        <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>“{best.text}”</Text>
      </View>
      <RecordPanel v={v} privateText={s.recorder.privateKeep} />
    </Screen>
  );
}

// 1.8 Show: kind feedback. One thing she did well first, then one thing to try.
export function L18Feedback({ id, beat, next, back, jump }: LessonCtx) {
  const nickname = useStore((st) => st.nickname);
  const last = useStore((st) => st.answers.practice[st.answers.practice.length - 1]);
  const addBadge = useStore((st) => st.addBadge);

  useEffect(() => {
    if (last) addBadge('practice');
  }, [last, addBadge]);

  const script = s.l18.scripts[last?.situation ?? 0];
  let well: string = s.l18.genericWell;
  let tryNext = script.extra;
  if (last?.mode === 'say') {
    well = s.l18.sayWell;
  } else if (last?.picks) {
    const chosen = last.picks.map((p, t) => script.turns[t].replies[p]);
    well = chosen.find((r) => r.q === 2)?.well ?? chosen.find((r) => r.well)?.well ?? well;
    tryNext = chosen.find((r) => r.q < 2)?.tip ?? tryNext;
  }

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
          <SecondaryButton label={s.l18.again} icon="refresh" onPress={() => jump('do')} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={28}>{s.l18.niceWork(nickname.trim())}</Title>
      <View style={{ gap: 10, padding: 18, borderRadius: 24, backgroundColor: colors.successBg }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.successFill, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="check" size={20} strokeWidth={3} color={colors.white} />
          </View>
          <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.successText }}>{s.l18.didWell}</Text>
        </View>
        <Text style={{ fontFamily: fonts[700], fontSize: 17, lineHeight: 25, color: colors.ink }}>{well}</Text>
      </View>
      <View style={{ gap: 10, padding: 18, borderRadius: 24, backgroundColor: colors.coralBg }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <IconCircle icon="bulb" size={36} iconSize={20} bg={colors.coral} color={colors.white} />
          <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.coralText }}>{s.l18.tryNext}</Text>
        </View>
        <Text style={{ fontFamily: fonts[700], fontSize: 17, lineHeight: 25, color: colors.ink }}>{tryNext}</Text>
      </View>
      {last && (
        <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 999, backgroundColor: colors.white }, shadow.card]}>
          <IconCircle icon="medal" tint="yellow" size={44} iconSize={24} />
          <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 16, color: colors.ink }}>{s.l18.badge}</Text>
        </View>
      )}
    </Screen>
  );
}
