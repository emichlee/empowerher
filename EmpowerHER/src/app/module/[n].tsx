import { Href, Redirect, router, useLocalSearchParams } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Icon, Screen, SoonBubble, tap, TopBar, useSoon } from '@/components';
import { LESSON_ICONS } from '@/lessons';
import { lessonUrl } from '@/lessons/engine';
import { s } from '@/strings';
import { doneCount, isUnlocked, LESSONS, LessonId, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

// Prototype screen 5: Module 1 lessons as bubbles. Each opens after the one before it.
export default function ModulePage() {
  const { n } = useLocalSearchParams<{ n: string }>();
  const lessons = useStore((st) => st.lessons);
  const lastScreen = useStore((st) => st.lastScreen);

  if (n !== '1') return <Redirect href="/home" />;

  const done = doneCount(lessons);
  const current = LESSONS.find((id) => !lessons[id].done && isUnlocked(lessons, id));

  const open = (id: LessonId) => {
    // Resume a half-finished lesson where she left off.
    const resume = lastScreen?.startsWith(`/lesson/${id}/`) ? (lastScreen as Href) : lessonUrl(id, 'watch');
    router.push(resume);
  };

  return (
    <Screen>
      <TopBar label={s.module1.top} onBack={() => (router.canGoBack() ? router.back() : router.replace('/home'))} />
      <View style={{ gap: 6 }}>
        <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 30, lineHeight: 36, color: colors.plum }}>
          {s.module1.title}
        </Text>
        <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 22, color: colors.muted }}>{s.module1.sub}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 }}>
          <View style={{ flex: 1, height: 10, borderRadius: 999, backgroundColor: colors.track, overflow: 'hidden' }}>
            <View style={{ width: `${(done / 8) * 100}%`, height: '100%', borderRadius: 999, backgroundColor: colors.plum }} />
          </View>
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{s.module1.progress(done)}</Text>
        </View>
      </View>
      <View style={{ gap: 10 }}>
        {LESSONS.map((id, i) => (
          <Bubble
            key={id}
            id={id}
            align={i % 2 === 0 ? 'flex-start' : 'flex-end'}
            state={lessons[id].done ? 'done' : id === current ? 'current' : 'locked'}
            resuming={id === current && !!lastScreen?.startsWith(`/lesson/${id}/`)}
            onPress={() => open(id)}
          />
        ))}
      </View>
    </Screen>
  );
}

function Bubble({
  id,
  align,
  state,
  resuming,
  onPress,
}: {
  id: LessonId;
  align: 'flex-start' | 'flex-end';
  state: 'done' | 'current' | 'locked';
  resuming: boolean;
  onPress: () => void;
}) {
  const [hint, showHint] = useSoon();
  const name = `${id} ${s.lesson.names[id]}`;
  const icon = LESSON_ICONS[id];

  if (state === 'current') {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${name}. ${resuming ? s.module1.continue : s.module1.start}`}
        onPress={() => {
          tap();
          onPress();
        }}
        style={({ pressed }) => [
          {
            alignSelf: align,
            width: 300,
            minHeight: 58,
            paddingLeft: 10,
            paddingRight: 8,
            borderRadius: 999,
            backgroundColor: colors.plum,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            opacity: pressed ? 0.9 : 1,
          },
          shadow.button,
        ]}>
        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={20} color={colors.white} />
        </View>
        <Text numberOfLines={2} style={{ flex: 1, fontFamily: fonts[900], fontSize: 16, lineHeight: 19, color: colors.white }}>
          {name}
        </Text>
        <View style={{ height: 40, paddingHorizontal: 14, borderRadius: 999, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Icon name="play" size={16} color={colors.coral} />
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.coral }}>{resuming ? s.module1.continue : s.module1.start}</Text>
        </View>
      </Pressable>
    );
  }

  const done = state === 'done';
  return (
    <View style={{ alignSelf: align, zIndex: hint ? 10 : 0 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${name}. ${done ? s.module1.doneLabel : ''}`}
        aria-disabled={!done}
        onPress={() => {
          if (done) {
            tap();
            onPress();
          } else showHint();
        }}
        style={[
          {
            width: 268,
            height: 52,
            paddingLeft: 8,
            paddingRight: 16,
            borderRadius: 999,
            backgroundColor: colors.white,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
          },
          shadow.card,
        ]}>
        <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: done ? colors.successBg : colors.chipDim, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={18} color={done ? colors.success : colors.muted} />
        </View>
        <Text numberOfLines={1} style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, color: done ? colors.ink : colors.muted }}>
          {name}
        </Text>
        {done ? (
          <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: colors.successFill, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="check" size={16} strokeWidth={3} color={colors.white} />
          </View>
        ) : (
          <Icon name="lock" size={18} color={colors.muted} />
        )}
      </Pressable>
      {hint && <SoonBubble text={s.module1.lockedHint} style={{ top: 56, alignSelf: 'center' }} />}
    </View>
  );
}
