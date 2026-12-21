import { ReactNode } from 'react';
import { Pressable, StyleProp, Text, View, ViewStyle } from 'react-native';

import { s } from '@/strings';
import { colors, fonts, radius, shadow, Tint, tints } from '@/theme';

import { tap } from './Buttons';
import { Icon, IconName } from './Icon';

// Screen title 26/32 plum 900, optional muted subtitle 16/23.
export function Title({ children, sub, size = 26 }: { children: string; sub?: string; size?: number }) {
  return (
    <View style={{ gap: 6 }}>
      <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: size, lineHeight: size + 6, color: colors.plum }}>
        {children}
      </Text>
      {sub && <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 23, color: colors.muted }}>{sub}</Text>}
    </View>
  );
}

// White rounded card with the soft shadow.
export function Card({
  children,
  style,
  onPress,
  selected,
  label,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  /** Plum outline (favourite / chosen). */
  selected?: boolean;
  label?: string;
}) {
  const base: StyleProp<ViewStyle> = [
    { backgroundColor: colors.white, borderRadius: radius.lg, padding: 16 },
    shadow.card,
    selected && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum },
    style,
  ];
  if (!onPress) return <View style={base}>{children}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [base, { opacity: pressed ? 0.9 : 1 }]}>
      {children}
    </Pressable>
  );
}

// Round tinted circle holding an icon (lesson bubbles, module cards, goal cards).
export function IconCircle({
  icon,
  size = 40,
  iconSize,
  tint,
  bg,
  color,
}: {
  icon: IconName;
  size?: number;
  iconSize?: number;
  tint?: Tint;
  bg?: string;
  color?: string;
}) {
  const [tBg, tFg] = tint ? tints[tint] : [colors.chipDim, colors.muted];
  return (
    <View
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: size / 2,
        backgroundColor: bg ?? tBg,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Icon name={icon} size={iconSize ?? Math.round(size / 2)} color={color ?? tFg} />
    </View>
  );
}

// Pill chip with an icon (skill chips in 1.3, Business Kit chips on the badge).
export function Chip({
  icon,
  label,
  dim,
  big,
  small,
  onPress,
}: {
  icon: IconName;
  label: string;
  /** Greyed out (already used). */
  dim?: boolean;
  big?: boolean;
  /** 36 high (badge screen). */
  small?: boolean;
  onPress?: () => void;
}) {
  const height = big ? 44 : small ? 36 : 40;
  const body = (
    <>
      <Icon name={icon} size={small ? 16 : 18} color={dim ? '#B9A6C1' : colors.plum} />
      <Text style={{ fontFamily: fonts[800], fontSize: 14, color: dim ? '#9A84A3' : colors.ink }}>{label}</Text>
    </>
  );
  const style: StyleProp<ViewStyle> = [
    {
      height,
      paddingLeft: small ? 12 : 10,
      paddingRight: small ? 12 : 14,
      borderRadius: 999,
      backgroundColor: dim ? colors.chipDim : colors.white,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      alignSelf: 'flex-start',
    },
    !dim && shadow.card,
  ];
  if (!onPress) return <View style={style}>{body}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [style, { minHeight: 44, opacity: pressed ? 0.85 : 1 }]}>
      {body}
    </Pressable>
  );
}

// "Watch first · 2 min … ✓ Watched" strip at the top of Do screens.
export function WatchedStrip({ text = s.watched.first, watched = true, onPress }: { text?: string; watched?: boolean; onPress?: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={text}
      onPress={() => {
        tap();
        onPress?.();
      }}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          paddingVertical: 8,
          paddingLeft: 8,
          paddingRight: 14,
          borderRadius: 999,
          backgroundColor: colors.white,
        },
        shadow.card,
      ]}>
      <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.plum, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="play" size={18} color={colors.white} />
      </View>
      <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{text}</Text>
      {watched && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Icon name="check" size={16} strokeWidth={3} color={colors.success} />
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.success }}>{s.watched.done}</Text>
        </View>
      )}
    </Pressable>
  );
}

// Lock icon + "Private. Only you can see this."
export function PrivateNote({ text = s.common.private }: { text?: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
      <Icon name="lock" size={16} color={colors.muted} />
      <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{text}</Text>
    </View>
  );
}

// Small capitals label, e.g. "NEW IDEA", "CONFIDENCE METER".
export function Eyebrow({ children, color = colors.coralText }: { children: string; color?: string }) {
  return <Text style={{ fontFamily: fonts[900], fontSize: 13, letterSpacing: 0.8, color }}>{children.toUpperCase()}</Text>;
}

// Tick box pill ("What do I already have?" in 1.3).
export function Tick({ label, on, onPress }: { label: string; on: boolean; onPress?: () => void }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      accessibilityLabel={label}
      onPress={() => {
        tap();
        onPress?.();
      }}
      style={[
        {
          height: 44,
          paddingLeft: 10,
          paddingRight: 14,
          borderRadius: 999,
          backgroundColor: colors.white,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
        },
        shadow.card,
      ]}>
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: 7,
          borderWidth: 2,
          borderColor: on ? colors.successFill : colors.dashed,
          backgroundColor: on ? colors.successFill : colors.white,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {on && <Icon name="check" size={14} strokeWidth={3.4} color={colors.white} />}
      </View>
      <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{label}</Text>
    </Pressable>
  );
}
