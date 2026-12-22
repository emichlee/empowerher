import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Confetti,
  BottomBar,
  Face,
  FACE_LEVELS,
  FaceLevel,
  Icon,
  ListenButton,
  LogoMark,
  RoundButton,
  PrimaryButton,
  Screen,
  SecondaryButton,
  SoonBubble,
  tap,
  TextButton,
  Title,
  TopBar,
  useSoon,
  Blobs,
} from '@/components';
import { s } from '@/strings';
import { doneCount, isUnlocked, LessonId, MODULES, moduleOf, useStore } from '@/store';
import { colors, fonts, shadow, space } from '@/theme';

import { isLastInModule, label, LessonCtx, lessonUrl, nextLessonId, toModule } from './engine';
import { doneText } from './praise';
import { challengeFor, ThisWeekBlock } from './thisWeek';


// Watch: the 1.1 pattern, used for every lesson. The video is a placeholder.
export function WatchScreen({ id, beat, next, back }: LessonCtx) {
  const [hint, showHint] = useSoon();
  const [title, caption] = s.lesson.watch[id];
  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={s.common.again} icon="refresh" onPress={showHint} />
            <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title>{title}</Title>
      <View style={[{ height: 380, borderRadius: 28, backgroundColor: colors.plum, overflow: 'hidden' }, shadow.hero]}>
        <View style={{ position: 'absolute', right: -50, top: -40, width: 220, height: 220, borderRadius: 110, backgroundColor: colors.plumSoft }} />
        <View style={{ position: 'absolute', left: 0, right: 0, top: 70, alignItems: 'center' }}>
          <LogoMark height={150} mode="dark" />
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s.lesson.play}
          onPress={showHint}
          style={{
            position: 'absolute',
            left: '50%',
            top: 140,
            marginLeft: -40,
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: colors.white,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Icon name="play" size={36} color={colors.coral} />
        </Pressable>
        {hint && <SoonBubble text={s.soon.video} style={{ top: 70, alignSelf: 'center' }} />}
        <View
          style={{
            position: 'absolute',
            left: 14,
            right: 14,
            bottom: 14,
            paddingVertical: 10,
            paddingHorizontal: 14,
            borderRadius: 16,
            backgroundColor: 'rgba(30,12,38,0.72)',
          }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.white, textAlign: 'center' }}>{caption}</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 14 }}>
        <Text style={metaStyle}>{s.lesson.watchMeta[0]}</Text>
        <Text style={metaStyle}>·</Text>
        <Text style={metaStyle}>{s.lesson.watchMeta[1]}</Text>
      </View>
    </Screen>
  );
}

const metaStyle = { fontFamily: fonts[800], fontSize: 14, color: colors.muted };

// Feel: one tap on a face. Saved with the lesson.
export function FeelScreen({ id, beat, next, back }: LessonCtx) {
  const saved = useStore((st) => st.lessons[id].feel);
  const setFeel = useStore((st) => st.setFeel);
  const [pick, setPick] = useState<FaceLevel | undefined>(saved);
  const last = isLastInModule(id);
  return (
    <Screen
      background={<Blobs second />}
      bottom={
        <BottomBar>
          <PrimaryButton
            label={last ? s.lesson.finishModule(moduleOf(id)) : s.common.done}
            icon={last ? 'arrow' : 'check'}
            disabled={pick === undefined}
            onPress={() => {
              if (pick !== undefined) setFeel(id, pick);
              next();
            }}
          />
          <TextButton label={s.common.skip} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <View style={{ height: 120 }} />
      <Title size={28} sub={s.lesson.feelSub}>
        {s.lesson.feelTitle}
      </Title>
      <View style={{ flexDirection: 'row', gap: 4 }}>
        {FACE_LEVELS.map((l) => {
          const on = pick === l;
          return (
            <Pressable
              key={l}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={s.faces[l]}
              onPress={() => {
                tap();
                setPick(l);
              }}
              style={[
                { flex: 1, alignItems: 'center', gap: 6, paddingVertical: 10, borderRadius: 20 },
                on && { backgroundColor: colors.white, outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum },
              ]}>
              <Face level={l} size={54} />
              <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.ink, textAlign: 'center' }}>{s.faces[l]}</Text>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

// Lesson done: big tick, saved message, Module 1 progress.
export function DoneScreen({ id }: { id: LessonId }) {
  const insets = useSafeAreaInsets();
  const lessons = useStore((st) => st.lessons);
  const m = moduleOf(id);
  const n = doneCount(lessons, m);
  const nextId = nextLessonId(id);
  const answers = useStore((st) => st.answers);
  const challenge = challengeFor(id, answers);
  // 4.3 waits for the launch to end, so after 4.2 she goes to the launch card on Home (curriculum.md section 6).
  const open = !!nextId && isUnlocked(lessons, nextId, answers);
  const toHome = () => {
    if (router.canDismiss()) router.dismissAll();
    router.replace('/home');
  };
  return (
    <Screen
      scroll={false}
      background={<Confetti />}
      contentStyle={{ justifyContent: 'center' }}
      bottom={
        <BottomBar>
          {nextId && open && <PrimaryButton label={s.lesson.nextLesson} icon="arrow" onPress={() => router.replace(lessonUrl(nextId, 'watch'))} />}
          {nextId && !open && <PrimaryButton label={s.lesson.toLaunch} icon="rocket" onPress={toHome} />}
          <SecondaryButton label={s.lesson.backToLessons} onPress={() => toModule(id)} />
        </BottomBar>
      }>
      <View style={{ position: 'absolute', top: insets.top + space.screenTop, left: space.screenX, zIndex: 10 }}>
        <RoundButton icon="home" label={s.common.home} onPress={toHome} />
      </View>
      <View style={{ position: 'absolute', top: insets.top + space.screenTop, right: space.screenX, zIndex: 10 }}>
        <ListenButton />
      </View>
      <View style={{ alignItems: 'center', gap: 16 }}>
        <View
          style={{
            width: 128,
            height: 128,
            borderRadius: 64,
            backgroundColor: colors.successFill,
            borderWidth: 10,
            borderColor: colors.successRing,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Icon name="check" size={60} strokeWidth={3} color={colors.white} />
        </View>
        <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 32, lineHeight: 38, color: colors.plum, textAlign: 'center' }}>
          {s.lesson.doneTitle(id)}
        </Text>
        <Text style={{ maxWidth: 290, fontFamily: fonts[700], fontSize: 17, lineHeight: 24, color: colors.muted, textAlign: 'center' }}>
          {doneText(id, answers)}
        </Text>
        <View style={{ alignItems: 'center', gap: 8, marginTop: 10 }}>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {MODULES[m].map((lid) => (
              <View key={lid} style={{ width: 26, height: 10, borderRadius: 999, backgroundColor: lessons[lid].done ? colors.plum : colors.track }} />
            ))}
          </View>
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{s.lesson.lessonsDone(n)}</Text>
        </View>
        {challenge && <ThisWeekBlock challenge={challenge} />}
      </View>
    </Screen>
  );
}
