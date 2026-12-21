import { Text, View } from 'react-native';

import { BottomBar, PrimaryButton, RecordPanel, Screen, SecondaryButton, TextButton, Title, TopBar, useVoice } from '@/components';
import { keepMedia, removeMedia } from '@/files';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label } from './common';
import { LessonCtx } from './engine';

const lower = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);

// 1.7 Show: read the script aloud (30 seconds), listen back, keep or delete.
export function L17Say({ id, beat, next, back }: LessonCtx) {
  const nickname = useStore((st) => st.nickname);
  const ideas = useStore((st) => st.answers.ideas);
  const fav = useStore((st) => st.answers.favouriteIdea);
  const goals = useStore((st) => st.answers.goals);
  const saved = useStore((st) => st.answers.pitchRecording);
  const setAnswers = useStore((st) => st.setAnswers);
  const v = useVoice(30, saved);

  // Fill the script from what she already made; leave a gap where we don't know.
  const favName = ideas.find((i) => i.id === fav)?.name;
  const fill: Record<string, string | undefined> = {
    name: nickname.trim() || undefined,
    product: goals.i2 || (favName ? lower(favName) : undefined),
    price: undefined,
  };
  const hasGap = Object.values(fill).some((x) => !x);

  const keep = async () => {
    if (v.uri && v.uri !== saved) {
      const kept = await keepMedia(v.uri, 'audio');
      removeMedia(saved);
      setAnswers({ pitchRecording: kept });
    }
    next();
  };

  const del = () => {
    v.clear();
    removeMedia(saved);
    setAnswers({ pitchRecording: undefined });
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={s.common.delete} icon="trash" onPress={del} disabled={!v.uri || v.recording} />
            <PrimaryButton label={s.common.keep} icon="check" onPress={keep} disabled={!v.uri || v.recording} />
          </View>
          <TextButton label={s.common.skip} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.l17.sub}>
        {s.l17.title}
      </Title>
      <View style={[{ gap: 8, padding: 18, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
        <Text style={{ fontFamily: fonts[900], fontSize: 21, lineHeight: 31, color: colors.ink }}>
          “
          {s.l17.script.map((p, i) => {
            if (!p.startsWith('{')) return <Text key={i}>{p}</Text>;
            const key = p.slice(1, -1);
            const val = fill[key] ?? (key === 'price' ? s.l17.priceBlank : s.l17.blank);
            return (
              <Text key={i} style={{ color: colors.coralText }}>
                {val}
              </Text>
            );
          })}
          ”
        </Text>
        {hasGap && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{s.l17.gapHint}</Text>}
      </View>
      <RecordPanel v={v} privateText={s.recorder.privateKeep} />
    </Screen>
  );
}
