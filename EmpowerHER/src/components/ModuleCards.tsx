import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { doneCount, isModuleN, moduleDone, ModuleN, MODULES, useStore } from '@/store';
import { s } from '@/strings';
import { colors, fonts, shadow, Tint, tints } from '@/theme';

import { tap } from './Buttons';
import { Icon, IconName } from './Icon';
import { SoonBubble, useSoon } from './Soon';

// The module cards: small ones on Home (prototype screen 21), and big ones on the Modules page.
// A module opens when the one before it is done. Finished modules stay open, to do again.

export const MODULE_ICONS: { icon: IconName; tint: Tint }[] = [
  { icon: 'star', tint: 'amber' },
  { icon: 'phone', tint: 'coral' },
  { icon: 'coins', tint: 'mint' },
  { icon: 'shop', tint: 'lilac' },
];

type ModuleStatus = 'done' | 'going' | 'start' | 'locked' | 'soon';

/** Has she opened any lesson of this module? */
export function useStarted() {
  const lessons = useStore((st) => st.lessons);
  const lastScreen = useStore((st) => st.lastScreen);
  return (m: number) => isModuleN(m) && MODULES[m].some((id) => lessons[id].done || lessons[id].beat > 0 || lessons[id].step > 0 || !!lastScreen?.startsWith(`/lesson/${id}/`));
}

function useModule(n: number) {
  const lessons = useStore((st) => st.lessons);
  const started = useStarted();
  const status: ModuleStatus = !isModuleN(n)
    ? 'soon'
    : moduleDone(lessons, n)
      ? 'done'
      : n > 1 && !moduleDone(lessons, (n - 1) as ModuleN)
        ? 'locked'
        : started(n)
          ? 'going'
          : 'start';
  const done = isModuleN(n) ? doneCount(lessons, n) : 0;
  const closed = status === 'soon' || status === 'locked';
  const { icon, tint } = MODULE_ICONS[n - 1];
  const [bg, fg] = closed ? [colors.chipDim, colors.muted] : tints[tint];
  const text = {
    done: s.home.status.done,
    going: s.home.inProgress(Math.min(done + 1, 4), 4),
    start: s.home.status.start,
    locked: s.home.status.locked(n - 1),
    soon: s.home.status.soon,
  }[status];
  const textColor = status === 'done' ? colors.success : closed ? colors.muted : colors.coralText;
  return { status, done, closed, icon, bg, fg, text, textColor, hintText: status === 'locked' ? s.home.moduleLocked(n - 1) : s.home.moduleSoon };
}

function DoneTick() {
  return (
    <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: colors.successFill, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name="check" size={15} strokeWidth={3} color={colors.white} />
    </View>
  );
}

/** Small card on Home, two in a row. */
export function ModuleCard({ n, name }: { n: number; name: string }) {
  const [hint, showHint] = useSoon();
  const m = useModule(n);
  return (
    <View style={{ width: '47%', flexGrow: 1, zIndex: hint ? 8 : 0 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${s.home.moduleN(n)}. ${name}. ${m.text}`}
        aria-disabled={m.closed}
        onPress={() => {
          if (m.closed) return showHint();
          tap();
          router.push(`/module/${n}`);
        }}
        style={({ pressed }) => [{ minHeight: 132, padding: 14, borderRadius: 24, backgroundColor: colors.white, gap: 8, opacity: pressed ? 0.9 : 1 }, shadow.card]}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: m.bg, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={m.icon} size={22} color={m.fg} />
          </View>
          {m.status === 'done' && <DoneTick />}
          {m.closed && <Icon name="lock" size={18} color={colors.muted} />}
        </View>
        <Text style={{ fontFamily: fonts[900], fontSize: 16, lineHeight: 20, color: m.closed ? colors.muted : colors.ink }}>{name}</Text>
        <Text style={{ fontFamily: fonts[800], fontSize: 13, color: m.textColor }}>{m.text}</Text>
      </Pressable>
      {hint && <SoonBubble text={m.hintText} style={{ top: 118, alignSelf: 'center', width: 160 }} />}
    </View>
  );
}

/** Big card on the Modules page: picture, name, where she is, and how many lessons are done. */
export function ModuleRow({ n, name }: { n: number; name: string }) {
  const [hint, showHint] = useSoon();
  const m = useModule(n);
  return (
    <View style={{ zIndex: hint ? 8 : 0 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${s.home.moduleN(n)}. ${name}. ${m.text}. ${s.home.lessonsDone(m.done, 4)}`}
        aria-disabled={m.closed}
        onPress={() => {
          if (m.closed) return showHint();
          tap();
          router.push(`/module/${n}`);
        }}
        style={({ pressed }) => [{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 28, backgroundColor: colors.white, opacity: pressed ? 0.9 : 1 }, shadow.card]}>
        <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: m.bg, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={m.icon} size={30} color={m.fg} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{s.home.moduleN(n)}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 19, lineHeight: 24, color: m.closed ? colors.muted : colors.ink }}>{name}</Text>
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: m.textColor }}>{m.text}</Text>
          {!m.closed && (
            <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ height: 8, marginTop: 2, borderRadius: 999, backgroundColor: colors.track, overflow: 'hidden' }}>
              <View style={{ width: `${(m.done / 4) * 100}%`, height: 8, borderRadius: 999, backgroundColor: m.status === 'done' ? colors.successFill : colors.plum }} />
            </View>
          )}
        </View>
        {m.status === 'done' ? <DoneTick /> : <Icon name={m.closed ? 'lock' : 'arrow'} size={20} color={m.closed ? colors.muted : colors.coral} />}
      </Pressable>
      {hint && <SoonBubble text={m.hintText} style={{ top: 84, alignSelf: 'center', width: 180 }} />}
    </View>
  );
}
