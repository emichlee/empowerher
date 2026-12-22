import { useState } from 'react';
import { Text, View } from 'react-native';

import {
  BottomBar,
  Grid3,
  Icon,
  IconCircle,
  IconName,
  PickCard,
  PrimaryButton,
  RecordPanel,
  Screen,
  SecondaryButton,
  Sheet,
  TextButton,
  Tick,
  Title,
  TopBar,
  useVoice,
} from '@/components';
import { keepMedia, removeMedia } from '@/files';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from './engine';
import { skillInfo } from './skills';

const PROMISE_ICONS: IconName[] = ['lock', 'skip', 'check', 'pausec'];

// 1.1 Do: My safe space (new screen N2). The app's promises, then promises she taps for herself. Skippable.
export function SafeSpace({ id, beat, next, back }: LessonCtx) {
  const promises = useStore((st) => st.answers.promises);
  const setAnswers = useStore((st) => st.setAnswers);
  const toggle = (i: number) => {
    const key = `p${i}`;
    setAnswers((a) => ({ promises: a.promises.includes(key) ? a.promises.filter((k) => k !== key) : [...a.promises, key] }));
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={s.common.skipShort} onPress={next} />
            <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24}>{s.safe.title}</Title>
      <View style={[{ gap: 12, padding: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon name="shield" size={20} color={colors.success} />
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.success }}>{s.safe.ours}</Text>
        </View>
        {s.safe.promises.map((t, i) => (
          <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <IconCircle icon={PROMISE_ICONS[i]} tint="mint" size={36} iconSize={18} />
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 16, lineHeight: 21, color: colors.ink }}>{t}</Text>
          </View>
        ))}
      </View>
      <View style={{ gap: 10 }}>
        <View style={{ gap: 2 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{s.safe.yours}</Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 15, color: colors.muted }}>{s.safe.yoursSub}</Text>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {s.safe.mine.map((t, i) => (
            <Tick key={t} label={t} on={promises.includes(`p${i}`)} onPress={() => toggle(i)} />
          ))}
        </View>
      </View>
    </Screen>
  );
}

// 1.1 Show: a 20-second voice note, her name and one thing she is good at. Private.
// If she prefers not to record, she taps one card from her map instead.
export function IntroRecord({ id, beat, next, back }: LessonCtx) {
  const saved = useStore((st) => st.answers.introRecording);
  const introCard = useStore((st) => st.answers.introCard);
  const picked = useStore((st) => st.answers.skills);
  const setAnswers = useStore((st) => st.setAnswers);
  const v = useVoice(20, saved);
  const [picking, setPicking] = useState(false);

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
          <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
            <TextButton label={s.intro.tapCard} icon="hand" color={colors.plum} onPress={() => setPicking(true)} />
            <TextButton label={s.common.skipShort} onPress={next} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24}>{s.intro.title}</Title>
      <View style={[{ paddingVertical: 14, paddingHorizontal: 16, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
        <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 23, color: colors.muted }}>
          {s.intro.examplePrefix}
          <Text style={{ fontFamily: fonts[800], color: colors.ink }}>{s.intro.example}</Text>
        </Text>
      </View>
      {introCard && !v.uri && (
        <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.success, textAlign: 'center' }}>{s.intro.cardSaved(skillInfo(introCard).name)}</Text>
      )}
      <RecordPanel v={v} />

      <Sheet visible={picking} onClose={() => setPicking(false)} title={s.intro.cardTitle}>
        {picked.length ? (
          <Grid3 count={picked.length}>
            {picked.map((k) => {
              const info = skillInfo(k);
              return (
                <PickCard
                  key={k}
                  role="radio"
                  name={info.name}
                  icon={info.icon}
                  on={introCard === k}
                  onPress={() => {
                    setAnswers({ introCard: k });
                    setPicking(false);
                    next();
                  }}
                />
              );
            })}
          </Grid3>
        ) : (
          <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.muted, textAlign: 'center' }}>{s.intro.noCards}</Text>
        )}
      </Sheet>
    </Screen>
  );
}
