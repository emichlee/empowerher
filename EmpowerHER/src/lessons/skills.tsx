import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import {
  BottomBar,
  DashedButton,
  Field,
  gridCell,
  Grid3,
  Icon,
  IconName,
  PickCard,
  PrimaryButton,
  PrivateNote,
  Screen,
  Sheet,
  tap,
  Title,
  TopBar,
  VoiceSheet,
} from '@/components';
import { s } from '@/strings';
import { Answers, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from './engine';

export type SkillId = keyof typeof s.skills.skills;
export type StrengthId = keyof typeof s.skills.strengths;

// The 8 picture cards from the curriculum's skills map (1.1).
export const SKILLS: { id: SkillId; icon: IconName }[] = [
  { id: 'cooking', icon: 'pot' },
  { id: 'sewing', icon: 'scissors' },
  { id: 'children', icon: 'child' },
  { id: 'drawing', icon: 'pencil' },
  { id: 'organising', icon: 'list' },
  { id: 'fixing', icon: 'wrench' },
  { id: 'talking', icon: 'chat' },
  { id: 'phone', icon: 'phone' },
];

// "Strengths people see in me" (1.1), from the manual's strength mapping.
export const STRENGTHS: { id: StrengthId; icon: IconName }[] = [
  { id: 'patience', icon: 'moon' },
  { id: 'courage', icon: 'star' },
  { id: 'faith', icon: 'sun' },
  { id: 'kindness', icon: 'heart' },
  { id: 'hardWork', icon: 'hand' },
  { id: 'calm', icon: 'leaf' },
];

/** A picked card: a skill, a strength, or her own ("own:<text>" typed, "voice:<uri>" said). */
export function skillInfo(key: string): { name: string; icon: IconName } {
  if (key.startsWith('own:')) return { name: key.slice(4), icon: 'star' };
  if (key.startsWith('voice:')) return { name: s.skills.voiceCard, icon: 'mic' };
  const k = SKILLS.find((x) => x.id === key);
  if (k) return { name: s.skills.skills[k.id], icon: k.icon };
  const st = STRENGTHS.find((x) => x.id === key);
  if (st) return { name: s.skills.strengths[st.id], icon: st.icon };
  return { name: key, icon: 'star' };
}

type Own = 'ownSkills' | 'ownStrengths';

function useCards(own: Own) {
  const picked = useStore((st) => st.answers.skills);
  const mine = useStore((st) => st.answers[own]);
  const setAnswers = useStore((st) => st.setAnswers);
  const toggle = (key: string) =>
    setAnswers((a) => ({ skills: a.skills.includes(key) ? a.skills.filter((k) => k !== key) : [...a.skills, key] }));
  const addOwn = (key: string) =>
    setAnswers((a: Answers) => (a[own].includes(key) ? {} : { [own]: [...a[own], key], skills: [...a.skills, key] }));
  return { picked, mine, toggle, addOwn };
}

/** Her own cards: typed ones show the text, said ones are numbered. */
function ownName(key: string, list: string[]) {
  if (!key.startsWith('voice:')) return skillInfo(key).name;
  const voices = list.filter((k) => k.startsWith('voice:'));
  return voices.length > 1 ? s.skills.voiceCardN(voices.indexOf(key) + 1) : s.skills.voiceCard;
}

function Tabs({ on, onSkills, onStrengths }: { on: 0 | 1; onSkills: () => void; onStrengths: () => void }) {
  const tabs: [string, IconName, () => void][] = [
    [s.skills.tabSkills, 'hand', onSkills],
    [s.skills.tabStrengths, 'heart', onStrengths],
  ];
  return (
    <View style={{ flexDirection: 'row', padding: 4, borderRadius: 999, backgroundColor: colors.chipDim }}>
      {tabs.map(([t, icon, go], i) => {
        const active = on === i;
        return (
          <Pressable
            key={t}
            accessibilityRole="tab"
            aria-selected={active}
            accessibilityLabel={t}
            onPress={() => {
              if (active) return;
              tap();
              go();
            }}
            style={[
              { flex: 1, height: 44, borderRadius: 999, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
              active && [{ backgroundColor: colors.white }, shadow.card],
            ]}>
            <Icon name={icon} size={18} color={active ? colors.plum : colors.muted} />
            <Text style={{ fontFamily: fonts[active ? 900 : 800], fontSize: 15, color: active ? colors.plum : colors.muted }}>{t}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function OwnSheets({ mode, onClose, addOwn }: { mode: 'write' | 'say' | null; onClose: () => void; addOwn: (key: string) => void }) {
  const [text, setText] = useState('');
  const add = () => {
    const t = text.trim().slice(0, 30);
    if (t) addOwn(`own:${t}`);
    setText('');
    onClose();
  };
  return (
    <>
      <Sheet visible={mode === 'write'} onClose={onClose} title={s.skills.addOwnTitle}>
        <Field value={text} onChangeText={setText} placeholder={s.skills.addOwnPlaceholder} maxLength={30} autoFocus returnKeyType="done" onSubmitEditing={add} />
        <PrimaryButton label={s.skills.add} icon="plus" onPress={add} disabled={!text.trim()} grow={false} />
      </Sheet>
      {mode === 'say' && (
        <VoiceSheet
          title={s.skills.sayOwnTitle}
          sub={s.skills.sayOwnSub}
          maxSec={20}
          onClose={onClose}
          onKeep={(uri) => {
            addOwn(`voice:${uri}`);
            onClose();
          }}
        />
      )}
    </>
  );
}

// 1.1 Do: skills map, page 1 (prototype screen 10, with tabs from the new strengths screen).
export function SkillsScreen({ id, beat, next, back, jump, step }: LessonCtx) {
  const { picked, mine, toggle, addOwn } = useCards('ownSkills');
  const [mode, setMode] = useState<'write' | 'say' | null>(null);
  const count = SKILLS.length + mine.length + 1;

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Tabs on={0} onSkills={() => {}} onStrengths={() => jump('do', step + 1)} />
      <Title size={24} sub={s.skills.sub}>
        {s.skills.title}
      </Title>
      <Grid3 count={count}>
        {SKILLS.map((k) => (
          <PickCard key={k.id} name={s.skills.skills[k.id]} icon={k.icon} on={picked.includes(k.id)} onPress={() => toggle(k.id)} />
        ))}
        {mine.map((k) => (
          <PickCard key={k} name={ownName(k, mine)} icon={skillInfo(k).icon} on={picked.includes(k)} onPress={() => toggle(k)} />
        ))}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s.skills.addOwn}
          onPress={() => {
            tap();
            setMode('write');
          }}
          style={[gridCell, { height: 96, borderRadius: 22, borderWidth: 2.5, borderStyle: 'dashed', borderColor: colors.dashed, alignItems: 'center', justifyContent: 'center', gap: 6 }]}>
          <Icon name="plus" size={28} color={colors.plum} />
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.plum }}>{s.skills.addOwn}</Text>
        </Pressable>
      </Grid3>
      <DashedButton label={s.skills.sayOwn} icon="mic" onPress={() => setMode('say')} />
      <PrivateNote />
      <OwnSheets mode={mode} onClose={() => setMode(null)} addOwn={addOwn} />
    </Screen>
  );
}

// 1.1 Do: skills map, page 2: "Strengths people see in me" (new screen N3).
export function StrengthsScreen({ id, beat, next, back, jump, step }: LessonCtx) {
  const { picked, mine, toggle, addOwn } = useCards('ownStrengths');
  const [mode, setMode] = useState<'write' | 'say' | null>(null);

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Tabs on={1} onSkills={() => jump('do', step - 1)} onStrengths={() => {}} />
      <Title size={24} sub={s.skills.sub}>
        {s.skills.strengthsTitle}
      </Title>
      <Grid3 count={STRENGTHS.length + mine.length}>
        {STRENGTHS.map((k) => (
          <PickCard key={k.id} name={s.skills.strengths[k.id]} icon={k.icon} on={picked.includes(k.id)} onPress={() => toggle(k.id)} />
        ))}
        {mine.map((k) => (
          <PickCard key={k} name={ownName(k, mine)} icon={skillInfo(k).icon} on={picked.includes(k)} onPress={() => toggle(k)} />
        ))}
      </Grid3>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <DashedButton label={s.skills.writeOwn} icon="type" onPress={() => setMode('write')} />
        <DashedButton label={s.skills.sayOwn} icon="mic" onPress={() => setMode('say')} />
      </View>
      <PrivateNote />
      <OwnSheets mode={mode} onClose={() => setMode(null)} addOwn={addOwn} />
    </Screen>
  );
}
