import { Href, Redirect, router, useLocalSearchParams } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Icon, Screen, SoonBubble, tap, TopBar, useSoon } from '@/components';
import { LESSON_ICONS } from '@/lessons';
import { lessonUrl } from '@/lessons/engine';
import { s } from '@/strings';
import { doneCount, isModuleN, isUnlocked, LessonId, MODULES, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

// New screen N1 (Module 1) and M1 (Module 2): a module's 4 lessons. Each opens after the one before it.
export default function ModulePage() {
  const { n } = useLocalSearchParams<{ n: string }>();
  const lessons = useStore((st) => st.lessons);
  const lastScreen = useStore((st) => st.lastScreen);

  const m = Number(n);
  if (!isModuleN(m)) return <Redirect href="/home" />;

  const list = MODULES[m] as readonly LessonId[];
  const done = doneCount(lessons, m);
  const current = list.find((id) => !lessons[id].done && isUnlocked(lessons, id));

  const open = (id: LessonId) => {
    // Resume a half-finished lesson where she left off.
    const resume = lastScreen?.startsWith(`/lesson/${id}/`) ? (lastScreen as Href) : lessonUrl(id, 'watch');
    router.push(resume);
  };

  return (
    <Screen>
      <TopBar label={s.home.moduleN(m)} onBack={() => (router.canGoBack() ? router.back() : router.replace('/home'))} />
      <View style={{ gap: 6 }}>
        <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 30, lineHeight: 36, color: colors.plum }}>
          {s.modules[m - 1]}
        </Text>
        <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 22, color: colors.muted }}>{s.module1.subs[m]}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 }}>
          <View style={{ flex: 1, height: 10, borderRadius: 999, backgroundColor: colors.track, overflow: 'hidden' }}>
            <View style={{ width: `${(done / list.length) * 100}%`, height: '100%', borderRadius: 999, backgroundColor: colors.plum }} />
          </View>
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{s.module1.progress(done)}</Text>
        </View>
      </View>
      <View style={{ gap: 12 }}>
        {list.map((id) => (
          <Bubble
            key={id}
            id={id}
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
  state,
  resuming,
  onPress,
}: {
  id: LessonId;
  state: 'done' | 'current' | 'locked';
  resuming: boolean;
  onPress: () => void;
}) {
  const [hint, showHint] = useSoon();
  const name = s.lesson.names[id];
  const minutes = s.module1.minutes(s.lesson.minutes[id]);
  const icon = LESSON_ICONS[id];

  if (state === 'current') {
    const action = resuming ? s.module1.continue : s.module1.start;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${s.lesson.label(id)}. ${name}. ${minutes}. ${action}`}
        onPress={() => {
          tap();
          onPress();
        }}
        style={({ pressed }) => [
          { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingLeft: 14, paddingRight: 12, borderRadius: 28, backgroundColor: colors.plum, opacity: pressed ? 0.9 : 1 },
          shadow.button,
        ]}>
        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={26} color={colors.white} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: '#FFC9BC' }}>{s.lesson.label(id)}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 18, lineHeight: 23, color: colors.white }}>{name}</Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 13, color: '#EBD9F0' }}>{minutes}</Text>
        </View>
        <View style={{ height: 44, paddingHorizontal: 14, borderRadius: 999, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Icon name="play" size={16} color={colors.coral} />
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.coral }}>{action}</Text>
        </View>
      </Pressable>
    );
  }

  const done = state === 'done';
  return (
    <View style={{ zIndex: hint ? 10 : 0 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${s.lesson.label(id)}. ${name}. ${done ? s.module1.doneLabel : minutes}`}
        aria-disabled={!done}
        onPress={() => {
          if (done) {
            tap();
            onPress();
          } else showHint();
        }}
        style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 28, backgroundColor: colors.white }, shadow.card]}>
        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: done ? colors.successBg : colors.chipDim, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={24} color={done ? colors.success : colors.muted} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{s.lesson.label(id)}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{name}</Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 13, color: done ? colors.success : colors.muted }}>{done ? s.module1.doneLabel : minutes}</Text>
        </View>
        {done ? (
          <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: colors.successFill, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="check" size={16} strokeWidth={3} color={colors.white} />
          </View>
        ) : (
          <Icon name="lock" size={20} color={colors.muted} />
        )}
      </Pressable>
      {hint && <SoonBubble text={id.endsWith('.1') ? s.module1.lockedModule : s.module1.lockedHint} style={{ top: 70, alignSelf: 'center' }} />}
    </View>
  );
}
