import { Text, View } from 'react-native';

import { s } from '@/strings';
import { colors, fonts } from '@/theme';

import { goTab } from './BottomNav';
import { RoundButton } from './Buttons';
import { ListenButton } from './ListenButton';

export type Beat = 0 | 1 | 2 | 3; // Watch, Do, Show, Feel

type Props = {
  label: string;
  onBack?: () => void;
  /** Lesson beat: shows "Lesson 1.x · Watch" over 4 bars. */
  beat?: Beat;
  /** Set-up steps: [current index, total], shows bars only. */
  steps?: [number, number];
  /** false: no Home button (set-up, and pages with the bottom menu, which has Home). */
  home?: boolean;
};

// Back and Home buttons, label (with progress bars), Listen button. Every step is saved, so she can go Home any time.
export function TopBar({ label, onBack, beat, steps, home = !steps }: Props) {
  let middle;
  if (beat !== undefined) {
    middle = (
      <>
        <Text style={labelStyle(13)}>
          {label} · {s.beats[beat]}
        </Text>
        <Bars count={4} width={34} colorAt={(i) => (i < beat ? colors.plum : i === beat ? colors.accent : colors.track)} />
      </>
    );
  } else if (steps) {
    const [n, total] = steps;
    middle = (
      <>
        <Text style={labelStyle(13)}>{label}</Text>
        <Bars count={total} width={48} colorAt={(i) => (i <= n ? colors.plum : colors.track)} />
      </>
    );
  } else {
    middle = <Text style={labelStyle(14)}>{label}</Text>;
  }

  return (
    // zIndex keeps the Listen "coming soon" bubble above the content below the bar.
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, zIndex: 10, elevation: 10 }}>
      {onBack ? <RoundButton icon="back" label={s.common.back} onPress={onBack} /> : <View style={{ width: 44 }} />}
      {home && <RoundButton icon="home" label={s.common.home} onPress={() => goTab('/home')} />}
      <View style={{ flex: 1, alignItems: 'center', gap: 6 }}>{middle}</View>
      <ListenButton />
    </View>
  );
}

function Bars({ count, width, colorAt }: { count: number; width: number; colorAt: (i: number) => string }) {
  return (
    <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: 'center', gap: 4 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {Array.from({ length: count }, (_, i) => (
        <View key={i} style={{ width, flexShrink: 1, height: 6, borderRadius: 999, backgroundColor: colorAt(i) }} />
      ))}
    </View>
  );
}

const labelStyle = (size: number) => ({ fontFamily: fonts[800], fontSize: size, color: colors.muted });
