import { Text, View } from 'react-native';

import { BottomBar, Eyebrow, FaceSlider, PrimaryButton, Screen, TextButton, TopBar } from '@/components';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label } from './common';
import { LessonCtx } from './engine';

// 1.6 Do: the 8 confidence statements, one per screen (step = statement index). Saves the "before" answers.
export function L16Meter({ id, beat, step, next, back }: LessonCtx) {
  const answer = useStore((st) => st.answers.meterBefore[step] ?? null);
  const setAnswers = useStore((st) => st.setAnswers);

  const set = (v: number | null) =>
    setAnswers((a) => {
      const m = [...a.meterBefore];
      m[step] = v as (typeof m)[number];
      return { meterBefore: m };
    });

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} disabled={answer === null} />
          <TextButton label={s.l16.skip} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Eyebrow>{s.l16.eyebrow}</Eyebrow>
        <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.muted }}>{s.l16.count(step + 1)}</Text>
      </View>
      <View style={[{ gap: 14, paddingVertical: 24, paddingHorizontal: 20, borderRadius: 28, backgroundColor: colors.white }, shadow.card]}>
        <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.muted }}>{s.l16.ask}</Text>
        <Text style={{ fontFamily: fonts[900], fontSize: 27, lineHeight: 34, color: colors.plum }}>“{s.l16.statements[step]}”</Text>
      </View>
      <FaceSlider value={answer} onChange={set} />
    </Screen>
  );
}
