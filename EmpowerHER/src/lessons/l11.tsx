import { Text, View } from 'react-native';

import { BottomBar, PrimaryButton, RecordPanel, Screen, SecondaryButton, TextButton, Title, TopBar, useVoice } from '@/components';
import { keepMedia, removeMedia } from '@/files';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label } from './common';
import { LessonCtx } from './engine';

// 1.1 Do: a 20-second voice note, her name and one thing she is good at. Private.
export function L11Record({ id, beat, next, back }: LessonCtx) {
  const saved = useStore((st) => st.answers.introRecording);
  const setAnswers = useStore((st) => st.setAnswers);
  const v = useVoice(20, saved);

  const keep = async () => {
    if (v.uri && v.uri !== saved) {
      const kept = await keepMedia(v.uri, 'audio');
      removeMedia(saved);
      setAnswers({ introRecording: kept });
    }
    next();
  };

  const again = () => {
    v.clear();
    v.start();
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={s.common.again} icon="refresh" onPress={again} disabled={v.recording} />
            <PrimaryButton label={s.common.keep} icon="check" onPress={keep} disabled={!v.uri || v.recording} />
          </View>
          <TextButton label={s.common.skip} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24}>{s.l11.title}</Title>
      <View style={[{ paddingVertical: 14, paddingHorizontal: 16, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
        <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 23, color: colors.muted }}>
          {s.l11.examplePrefix}
          <Text style={{ fontFamily: fonts[800], color: colors.ink }}>{s.l11.example}</Text>
        </Text>
      </View>
      <RecordPanel v={v} />
    </Screen>
  );
}
