import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import {
  BottomBar,
  Field,
  Icon,
  IconCircle,
  IconName,
  PrimaryButton,
  RecordPanel,
  Screen,
  SecondaryButton,
  Sheet,
  tap,
  TextButton,
  Title,
  TopBar,
  useVoice,
  WatchedStrip,
} from '@/components';
import { keepMedia, removeMedia } from '@/files';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label } from './common';
import { LessonCtx } from './engine';

export type SkillId = keyof typeof s.l12.skills;

// The 8 picture cards from the curriculum (1.2).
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

/** A picked card: one of the 8, or her own ("own:<text>"). */
export function skillInfo(key: string): { name: string; icon: IconName } {
  if (key.startsWith('own:')) return { name: key.slice(4), icon: 'star' };
  const k = SKILLS.find((x) => x.id === key);
  return k ? { name: s.l12.skills[k.id], icon: k.icon } : { name: key, icon: 'star' };
}

const cardStyle = { width: '30%' as const, flexGrow: 1, height: 96, borderRadius: 22 };

function SkillCard({ name, icon, on, onPress }: { name: string; icon: IconName; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      aria-checked={on}
      accessibilityLabel={name}
      onPress={() => {
        tap();
        onPress();
      }}
      style={[
        cardStyle,
        { paddingVertical: 8, paddingHorizontal: 6, alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: on ? colors.accentBg : colors.white },
        shadow.card,
        on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
      ]}>
      {on && (
        <View style={{ position: 'absolute', right: 8, top: 8, width: 22, height: 22, borderRadius: 11, backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="check" size={14} strokeWidth={3.4} color={colors.white} />
        </View>
      )}
      <Icon name={icon} size={28} color={on ? colors.plum : colors.muted} />
      <Text numberOfLines={2} style={{ fontFamily: fonts[800], fontSize: 13, lineHeight: 16, color: colors.ink, textAlign: 'center' }}>
        {name}
      </Text>
    </Pressable>
  );
}

// 1.2 Do: tap picture cards, add her own, optionally record someone saying what she is good at.
export function L12Skills({ id, beat, next, back, jump }: LessonCtx) {
  const skills = useStore((st) => st.answers.skills);
  const own = useStore((st) => st.answers.ownSkills);
  const askRecording = useStore((st) => st.answers.askRecording);
  const setAnswers = useStore((st) => st.setAnswers);
  const [adding, setAdding] = useState(false);
  const [text, setText] = useState('');
  const [asking, setAsking] = useState(false);

  const toggle = (key: string) =>
    setAnswers((a) => ({ skills: a.skills.includes(key) ? a.skills.filter((k) => k !== key) : [...a.skills, key] }));

  const addOwn = () => {
    const t = text.trim().slice(0, 30);
    if (t && !own.includes(t)) setAnswers((a) => ({ ownSkills: [...a.ownSkills, t], skills: [...a.skills, `own:${t}`] }));
    setText('');
    setAdding(false);
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <WatchedStrip onPress={() => jump('watch')} />
      <Title size={24} sub={s.l12.sub}>
        {s.l12.title}
      </Title>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {SKILLS.map((k) => (
          <SkillCard key={k.id} name={s.l12.skills[k.id]} icon={k.icon} on={skills.includes(k.id)} onPress={() => toggle(k.id)} />
        ))}
        {own.map((t) => (
          <SkillCard key={t} name={t} icon="star" on={skills.includes(`own:${t}`)} onPress={() => toggle(`own:${t}`)} />
        ))}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s.l12.addOwn}
          onPress={() => {
            tap();
            setAdding(true);
          }}
          style={[cardStyle, { borderWidth: 2.5, borderStyle: 'dashed', borderColor: colors.dashed, alignItems: 'center', justifyContent: 'center', gap: 6 }]}>
          <Icon name="plus" size={28} color={colors.plum} />
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.plum }}>{s.l12.addOwn}</Text>
        </Pressable>
        {/* Keep the last row left-aligned. */}
        {Array.from({ length: (3 - ((SKILLS.length + own.length + 1) % 3)) % 3 }, (_, i) => (
          <View key={`pad${i}`} style={[cardStyle, { height: 0 }]} />
        ))}
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={s.l12.ask}
        onPress={() => {
          tap();
          setAsking(true);
        }}
        style={[
          { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 20, backgroundColor: colors.white },
          shadow.card,
        ]}>
        <IconCircle icon="mic" tint="coral" size={40} iconSize={20} />
        <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, lineHeight: 19, color: colors.ink }}>{s.l12.ask}</Text>
        <Text style={{ fontFamily: fonts[800], fontSize: 13, color: askRecording ? colors.success : colors.muted }}>
          {askRecording ? s.l12.askSaved : s.l12.askOptional}
        </Text>
      </Pressable>

      <Sheet visible={adding} onClose={() => setAdding(false)} title={s.l12.addOwnTitle}>
        <Field value={text} onChangeText={setText} placeholder={s.l12.addOwnPlaceholder} maxLength={30} autoFocus returnKeyType="done" onSubmitEditing={addOwn} />
        <PrimaryButton label={s.l12.add} icon="plus" onPress={addOwn} disabled={!text.trim()} grow={false} />
      </Sheet>

      {asking && (
        <AskSheet
          saved={askRecording}
          onClose={() => setAsking(false)}
          onKeep={async (uri) => {
            const kept = await keepMedia(uri, 'audio');
            removeMedia(askRecording);
            setAnswers({ askRecording: kept });
            setAsking(false);
          }}
          onDelete={() => {
            removeMedia(askRecording);
            setAnswers({ askRecording: undefined });
          }}
        />
      )}
    </Screen>
  );
}

function AskSheet({
  saved,
  onClose,
  onKeep,
  onDelete,
}: {
  saved?: string;
  onClose: () => void;
  onKeep: (uri: string) => void;
  onDelete: () => void;
}) {
  const v = useVoice(30, saved);
  return (
    <Sheet visible onClose={onClose} title={s.l12.askTitle} sub={s.l12.askSub}>
      <RecordPanel v={v} />
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <SecondaryButton
          label={s.common.delete}
          icon="trash"
          disabled={!v.uri || v.recording}
          onPress={() => {
            v.clear();
            onDelete();
          }}
        />
        <PrimaryButton
          label={s.common.keep}
          icon="check"
          disabled={!v.uri || v.recording}
          onPress={() => (v.uri && v.uri !== saved ? onKeep(v.uri) : onClose())}
        />
      </View>
      <TextButton label={s.common.skip} onPress={onClose} />
    </Sheet>
  );
}
