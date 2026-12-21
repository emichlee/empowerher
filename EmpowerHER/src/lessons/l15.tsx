import { useState } from 'react';
import { Text, View } from 'react-native';

import {
  BottomBar,
  Chip,
  Field,
  IconCircle,
  IconName,
  PrimaryButton,
  RecordPanel,
  RoundButton,
  Screen,
  SecondaryButton,
  Sheet,
  TextButton,
  Title,
  TopBar,
  useVoice,
} from '@/components';
import { keepMedia, removeMedia } from '@/files';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow, Tint } from '@/theme';

import { label } from './common';
import { LessonCtx } from './engine';

type CardId = 'personal' | 'income' | 'first';
const CARDS: { id: CardId; icon: IconName; tint: Tint }[] = [
  { id: 'personal', icon: 'star', tint: 'amber' },
  { id: 'income', icon: 'coins', tint: 'mint' },
  { id: 'first', icon: 'arrow', tint: 'lilac' },
];

/** The goal sentence as plain text, e.g. for My Kit. Empty blanks show as ___. */
export function goalText(card: CardId, goals: Record<string, string>) {
  return s.l15.parts[card].map((p) => (p.startsWith('{') ? goals[p.slice(1, -1)] || '___' : p)).join('');
}

function Blank({ value, onPress }: { value?: string; onPress: () => void }) {
  return (
    <Text
      accessibilityRole="button"
      onPress={onPress}
      suppressHighlighting
      style={{
        backgroundColor: colors.coralBg,
        color: value ? colors.coralText : colors.accent,
        textDecorationLine: 'underline',
        textDecorationColor: colors.accent,
      }}>
      {' '}
      {value || '______'}{' '}
    </Text>
  );
}

// 1.5 Do: fill the gaps (or speak, or write her own way). Saves to the goal card.
export function L15Goals({ id, beat, next, back }: LessonCtx) {
  const goals = useStore((st) => st.answers.goals);
  const recs = useStore((st) => st.answers.goalRecordings);
  const own = useStore((st) => st.answers.goalsOwnWords);
  const ideas = useStore((st) => st.answers.ideas);
  const fav = useStore((st) => st.answers.favouriteIdea);
  const setAnswers = useStore((st) => st.setAnswers);
  const [blank, setBlank] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [saying, setSaying] = useState<CardId | null>(null);
  const [writing, setWriting] = useState(false);
  const [ownDraft, setOwnDraft] = useState(own ?? '');

  const favName = ideas.find((i) => i.id === fav)?.name;
  const suggestions = (key: string) => {
    const base = s.l15.suggestions[key] ?? [];
    return key === 'i2' && favName ? [favName.toLowerCase(), ...base] : base;
  };

  const openBlank = (key: string) => {
    setDraft(goals[key] ?? '');
    setBlank(key);
  };
  const saveBlank = (value: string) => {
    if (!blank) return;
    const v = value.trim();
    setAnswers((a) => ({ goals: { ...a.goals, [blank]: v } }));
    setBlank(null);
  };

  const hasAny = Object.values(goals).some(Boolean) || !!own || Object.keys(recs).length > 0;

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.l15.save} icon="check" onPress={next} disabled={!hasAny} />
          <TextButton label={s.common.skip} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.l15.sub}>
        {s.l15.title}
      </Title>

      {CARDS.map((c) => (
        <View key={c.id} style={[{ gap: 10, padding: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <IconCircle icon={c.icon} tint={c.tint} size={40} iconSize={20} />
            <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{s.l15[c.id]}</Text>
            {recs[c.id] && <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.success }}>{s.l15.recorded}</Text>}
            <RoundButton icon="mic" label={s.l15.sayIt} bg={colors.coralBg} color={colors.coralText} onPress={() => setSaying(c.id)} />
          </View>
          <Text style={{ fontFamily: fonts[800], fontSize: 18, lineHeight: 32, color: colors.ink }}>
            {s.l15.parts[c.id].map((p, i) =>
              p.startsWith('{') ? <Blank key={i} value={goals[p.slice(1, -1)]} onPress={() => openBlank(p.slice(1, -1))} /> : <Text key={i}>{p}</Text>,
            )}
          </Text>
        </View>
      ))}

      {own ? (
        <View style={[{ gap: 6, padding: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{s.l15.myWords}</Text>
          <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 23, color: colors.ink }}>{own}</Text>
        </View>
      ) : null}
      <TextButton label={s.l15.ownWay} icon="pencil" color={colors.plum} onPress={() => setWriting(true)} />

      <Sheet visible={!!blank} onClose={() => setBlank(null)} title={blank ? s.l15.blankTitles[blank] : ''}>
        <Field
          value={draft}
          onChangeText={setDraft}
          keyboardType={blank === 'i1' ? 'number-pad' : 'default'}
          maxLength={blank === 'i1' ? 6 : 50}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={() => saveBlank(draft)}
        />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {blank &&
            suggestions(blank).map((t) => <Chip key={t} icon={blank === 'i1' ? 'coins' : 'bulb'} label={blank === 'i1' ? `RM ${t}` : t} onPress={() => saveBlank(t)} />)}
        </View>
        <PrimaryButton label={s.l15.saveBlank} icon="check" grow={false} onPress={() => saveBlank(draft)} disabled={!draft.trim()} />
      </Sheet>

      <Sheet visible={writing} onClose={() => setWriting(false)} title={s.l15.ownTitle}>
        <Field value={ownDraft} onChangeText={setOwnDraft} placeholder={s.l15.ownPlaceholder} maxLength={300} multiline autoFocus />
        <PrimaryButton
          label={s.l15.saveBlank}
          icon="check"
          grow={false}
          onPress={() => {
            setAnswers({ goalsOwnWords: ownDraft.trim() || undefined });
            setWriting(false);
          }}
        />
      </Sheet>

      {saying && (
        <SaySheet
          saved={recs[saying]}
          onClose={() => setSaying(null)}
          onKeep={async (uri) => {
            const kept = await keepMedia(uri, 'audio');
            removeMedia(recs[saying]);
            setAnswers((a) => ({ goalRecordings: { ...a.goalRecordings, [saying]: kept } }));
            setSaying(null);
          }}
          onDelete={() => {
            removeMedia(recs[saying]);
            setAnswers((a) => {
              const { [saying]: _gone, ...rest } = a.goalRecordings;
              return { goalRecordings: rest };
            });
          }}
        />
      )}
    </Screen>
  );
}

function SaySheet({ saved, onClose, onKeep, onDelete }: { saved?: string; onClose: () => void; onKeep: (uri: string) => void; onDelete: () => void }) {
  const v = useVoice(30, saved);
  return (
    <Sheet visible onClose={onClose} title={s.l15.sayTitle} sub={s.l15.saySub}>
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
        <PrimaryButton label={s.common.keep} icon="check" disabled={!v.uri || v.recording} onPress={() => (v.uri && v.uri !== saved ? onKeep(v.uri) : onClose())} />
      </View>
    </Sheet>
  );
}
