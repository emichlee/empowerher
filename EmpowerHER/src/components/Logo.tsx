import { Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { s } from '@/strings';
import { colors, fonts } from '@/theme';

// "Rising woman" mark. Source: brand/logo-mark.svg (viewBox 12 14 96 110).
export function LogoMark({ height, mode = 'light' }: { height: number; mode?: 'light' | 'dark' }) {
  const width = Math.round((height * 96) / 110);
  const body = mode === 'light' ? colors.plum : colors.white;
  const head = mode === 'light' ? colors.logoHead : colors.accent;
  return (
    <Svg width={width} height={height} viewBox="12 14 96 110" accessibilityLabel={s.common.logo}>
      <Path d="M60 64 C46 64 40 94 34 120 H86 C80 94 74 64 60 64 Z" fill={body} />
      <Path
        d="M22 22 Q40 66 60 70 Q80 66 98 22"
        fill="none"
        stroke={body}
        strokeWidth={12}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={60} cy={40} r={13} fill={head} />
    </Svg>
  );
}

// "Empower" in plum and "HER" in coral.
export function Wordmark({ size, letterSpacing = 0 }: { size: number; letterSpacing?: number }) {
  return (
    <Text
      style={{
        fontFamily: fonts[900],
        fontSize: size,
        lineHeight: Math.round(size * 1.1),
        letterSpacing,
        color: colors.plum,
      }}>
      Empower<Text style={{ color: colors.coral }}>HER</Text>
    </Text>
  );
}

// Small mark + wordmark, as used at the top of Welcome and Home.
export function LogoRow({ markHeight = 30, textSize = 18 }: { markHeight?: number; textSize?: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <LogoMark height={markHeight} />
      <Wordmark size={textSize} />
    </View>
  );
}
