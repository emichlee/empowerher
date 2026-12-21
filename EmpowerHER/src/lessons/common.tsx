import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import {
  BottomBar,
  Face,
  FACE_LEVELS,
  FaceLevel,
  Icon,
  LogoMark,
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
import { doneCount, LESSONS, LessonId, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx, lessonUrl, nextLessonId, toModule } from './engine';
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
  const last = id === LESSONS[LESSONS.length - 1];
  return (
    <Screen
      background={<Blobs second />}
      bottom={
        <BottomBar>
          <PrimaryButton
            label={last ? s.lesson.finishModule : s.common.done}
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

const CONFETTI: [number, number, string, number, 'r' | 'c'][] = [
  [40, 90, colors.accent, 20, 'r'],
  [320, 120, colors.gold, -15, 'c'],
  [22, 250, colors.plum, 35, 'r'],
  [362, 330, colors.successFill, 10, 'r'],
  [190, 70, colors.successFill, 0, 'c'],
  [352, 190, colors.accent, -30, 'r'],
  [30, 360, colors.gold, 45, 'r'],
  [260, 60, colors.plum, 60, 'c'],
];

export function Confetti({ pieces = CONFETTI, big = false }: { pieces?: typeof CONFETTI; big?: boolean }) {
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}>
      {pieces.map(([x, y, c, r, sh], i) => {
        const [w, h] = sh === 'c' ? (big ? [14, 14] : [12, 12]) : big ? [10, 24] : [10, 22];
        return (
          <View
            key={i}
            style={{
              position: 'absolute',
              left: `${(x / 390) * 100}%`,
              top: y,
              width: w,
              height: h,
              borderRadius: sh === 'c' ? w / 2 : 3,
              backgroundColor: c,
              transform: [{ rotate: `${r}deg` }],
            }}
          />
        );
      })}
    </View>
  );
}

// Lesson done: big tick, saved message, Module 1 progress.
export function DoneScreen({ id }: { id: LessonId }) {
  const lessons = useStore((st) => st.lessons);
  const n = doneCount(lessons);
  const nextId = nextLessonId(id);
  const challenge = challengeFor(id);
  return (
    <Screen
      scroll={false}
      background={<Confetti />}
      contentStyle={{ justifyContent: 'center' }}
      bottom={
        <BottomBar>
          {nextId && <PrimaryButton label={s.lesson.nextLesson} icon="arrow" onPress={() => router.replace(lessonUrl(nextId, 'watch'))} />}
          <SecondaryButton label={s.lesson.backToLessons} onPress={toModule} />
        </BottomBar>
      }>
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
          {s.lesson.doneText[id]}
        </Text>
        <View style={{ alignItems: 'center', gap: 8, marginTop: 10 }}>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {Object.values(lessons).map((l, i) => (
              <View key={i} style={{ width: 26, height: 10, borderRadius: 999, backgroundColor: l.done ? colors.plum : colors.track }} />
            ))}
          </View>
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{s.lesson.lessonsDone(n)}</Text>
        </View>
        {challenge && <ThisWeekBlock challenge={challenge} />}
      </View>
    </Screen>
  );
}
