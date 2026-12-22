import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import {
  BottomBar,
  Icon,
  IconCircle,
  IconName,
  ListenButton,
  PrimaryButton,
  PrivateNote,
  RecordPanel,
  Screen,
  SecondaryButton,
  SoonBubble,
  tap,
  TextButton,
  Title,
  TopBar,
  useSoon,
  useVoice,
} from '@/components';
import { removeMedia } from '@/files';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from './engine';
import { byWork, useWork } from './work';
import { productFor } from './ideas';

// 1.4 Do: say it out loud. Read the script aloud (30 seconds), listen back, keep or delete. Prototype screen 16.
export function SayScreen({ id, beat, next, back }: LessonCtx) {
  const work = useWork();
  const nickname = useStore((st) => st.nickname);
  const ideas = useStore((st) => st.answers.ideas);
  const fav = useStore((st) => st.answers.favouriteIdea);
  const goals = useStore((st) => st.answers.goals);
  const saved = useStore((st) => st.answers.pitchRecording);
  const setAnswers = useStore((st) => st.setAnswers);
  const v = useVoice(30, saved);

  // Fill the script from what she already made; leave a gap where we don't know.
  const favIdea = ideas.find((i) => i.id === fav);
  const fill: Record<string, string | undefined> = {
    name: nickname.trim() || undefined,
    product: goals.i2 || (favIdea ? productFor(favIdea.mix) : undefined),
    price: undefined,
  };
  const hasGap = Object.values(fill).some((x) => !x);

  const keep = async () => {
    if (v.uri && v.uri !== saved) {
      const kept = await v.keep();
      if (!kept) return;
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
      <Title size={24} sub={s.say.sub}>
        {s.say.title}
      </Title>
      <View style={[{ gap: 8, padding: 18, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
        <Text style={{ fontFamily: fonts[900], fontSize: 21, lineHeight: 31, color: colors.ink }}>
          “
          {byWork(s.say.script, work).map((p, i) => {
            if (!p.startsWith('{')) return <Text key={i}>{p}</Text>;
            const key = p.slice(1, -1);
            const val = fill[key] ?? (key === 'price' ? s.say.priceBlank : s.say.blank);
            return (
              <Text key={i} style={{ color: colors.coralText }}>
                {val}
              </Text>
            );
          })}
          ”
        </Text>
        {hasGap && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{s.say.gapHint}</Text>}
      </View>
      <RecordPanel v={v} privateText={s.recorder.privateKeep} />
    </Screen>
  );
}

// 1.4 Do: hear Mariam's intro and the manual's sample lines (new screen N9).
export function ExampleScreen({ id, beat, next, back }: LessonCtx) {
  const work = useWork();
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.speak.exampleSub}>
        {s.speak.exampleTitle}
      </Title>
      <View style={[{ gap: 14, padding: 18, borderRadius: 28, backgroundColor: colors.plum }, shadow.hero]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <IconCircle icon="flower" tint="coral" size={44} iconSize={22} />
          <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, color: colors.white }}>{s.speak.mariam}</Text>
          <PlayWhite />
        </View>
        <Text style={{ fontFamily: fonts[900], fontSize: 21, lineHeight: 30, color: colors.white }}>{s.speak.mariamLine}</Text>
      </View>
      <View style={{ gap: 8 }}>
        <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{s.speak.more}</Text>
        {byWork(s.speak.lines, work).map((l) => (
          <View key={l} style={[{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>{l}</Text>
            <ListenButton size={40} flat />
          </View>
        ))}
      </View>
    </Screen>
  );
}

// White play circle on the plum card (placeholder audio, like Listen).
function PlayWhite() {
  const [hint, showHint] = useSoon();
  return (
    <View style={{ zIndex: 10 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={s.common.listen}
        onPress={showHint}
        style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="play" size={24} color={colors.coral} />
      </Pressable>
      {hint && <SoonBubble text={s.common.listenSoon} style={{ right: 0, top: 58, width: 170 }} />}
    </View>
  );
}

const TIP_ICONS: IconName[] = ['person', 'eye', 'smile', 'leaf'];

// 1.4 Do: body language (new screen N10). Pictures only: the camera mirror needs expo-camera,
// which is not in the app yet (see PLAN.md Phase 4).
export function BodyScreen({ id, beat, next, back }: LessonCtx) {
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.speak.ready} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.speak.bodySub}>
        {s.speak.bodyTitle}
      </Title>
      <View style={{ gap: 10 }}>
        {s.speak.tips.map(([t, d], i) => (
          <View key={t} style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
            <IconCircle icon={TIP_ICONS[i]} tint="lilac" size={48} iconSize={24} />
            <View style={{ flex: 1, gap: 1 }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.ink }}>{t}</Text>
              <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted }}>{d}</Text>
            </View>
          </View>
        ))}
      </View>
    </Screen>
  );
}

// 1.4 Do: phrasebank (new screen N11). Tap a phrase to practise it; Listen; say it back. Nothing is recorded.
export function PhrasesScreen({ id, beat, next, back }: LessonCtx) {
  const phrases = byWork(s.speak.phrases, useWork());
  const [now, setNow] = useState(0);
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.speak.phrasesSub}>
        {s.speak.phrasesTitle}
      </Title>
      <View style={{ gap: 10 }}>
        {phrases.map(([en, ms], i) => {
          const on = i === now;
          return (
            <View
              key={en}
              style={[
                { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: on ? colors.accentBg : colors.white, zIndex: phrases.length - i },
                shadow.card,
                on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
              ]}>
              <ListenButton variant="play" />
              <Pressable
                accessibilityRole="button"
                aria-selected={on}
                accessibilityLabel={`${en} ${ms}`}
                onPress={() => {
                  tap();
                  setNow(i);
                }}
                style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44 }}>
                <View style={{ flex: 1, gap: 1 }}>
                  <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{en}</Text>
                  <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted }}>{ms}</Text>
                </View>
                {on && (
                  <View style={{ paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, backgroundColor: colors.coral }}>
                    <Text style={{ fontFamily: fonts[900], fontSize: 12, color: colors.white }}>{s.speak.sayIt}</Text>
                  </View>
                )}
              </Pressable>
            </View>
          );
        })}
      </View>
      <PrivateNote text={s.speak.nothingRecorded} />
    </Screen>
  );
}
