import * as Haptics from 'expo-haptics';
import { ReactNode } from 'react';
import { Platform, Pressable, StyleProp, Text, View, ViewStyle } from 'react-native';

import { colors, fonts, MIN_TOUCH, shadow } from '@/theme';

import { Icon, IconName } from './Icon';
import { plain, wordJustTapped, Words } from './Word';

export function tap() {
  if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
}

const pressed = ({ pressed }: { pressed: boolean }) => ({ opacity: pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] });

type BtnProps = {
  label: string;
  onPress?: () => void;
  icon?: IconName;
  grow?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

// Plum pill, 56 high, white text 18/900, icon after the text.
// The main action always acts: its words are never dotted, so a tap in the middle can't open a word card instead.
export function PrimaryButton({ label, onPress, icon, grow = true, disabled, style }: BtnProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={plain(label)}
      disabled={disabled}
      onPress={() => {
        tap();
        onPress?.();
      }}
      style={(st) => [
        {
          ...(grow && { flexGrow: 1, flexShrink: 1, flexBasis: 'auto' }),
          height: 56,
          paddingHorizontal: 24,
          borderRadius: 999,
          backgroundColor: colors.plum,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          opacity: disabled ? 0.45 : 1,
        },
        shadow.button,
        !disabled && pressed(st),
        style,
      ]}>
      <Text style={{ fontFamily: fonts[900], fontSize: 18, color: colors.white }}>{plain(label)}</Text>
      {icon && <Icon name={icon} size={22} strokeWidth={2.6} color={colors.white} />}
    </Pressable>
  );
}

// White pill, 56 high, plum text 16/800, icon before the text.
export function SecondaryButton({ label, onPress, icon, grow = false, disabled, style }: BtnProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={plain(label)}
      disabled={disabled}
      onPress={() => {
        if (wordJustTapped()) return;
        tap();
        onPress?.();
      }}
      style={(st) => [
        {
          ...(grow && { flexGrow: 1, flexShrink: 1, flexBasis: 'auto' }),
          height: 56,
          paddingHorizontal: 20,
          borderRadius: 999,
          backgroundColor: colors.white,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          opacity: disabled ? 0.45 : 1,
        },
        shadow.card,
        !disabled && pressed(st),
        style,
      ]}>
      {icon && <Icon name={icon} size={20} color={colors.plum} />}
      <Words inButton style={{ fontFamily: fonts[800], fontSize: 16, color: colors.plum }}>{label}</Words>
    </Pressable>
  );
}

// Plain text link, e.g. "Skip for now" or "I have been here before".
export function TextButton({
  label,
  onPress,
  icon,
  color = colors.muted,
  underline,
  size = 15,
}: {
  label: string;
  onPress?: () => void;
  icon?: IconName;
  color?: string;
  underline?: boolean;
  size?: number;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={plain(label)}
      onPress={() => {
        if (wordJustTapped()) return;
        tap();
        onPress?.();
      }}
      style={(st) => [
        { minHeight: MIN_TOUCH, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
        pressed(st),
      ]}>
      {icon && <Icon name={icon} size={18} color={color} />}
      <Words inButton style={{ fontFamily: fonts[800], fontSize: size, color, textDecorationLine: underline ? 'underline' : 'none' }}>{label}</Words>
    </Pressable>
  );
}

// 44×44 white circle with a plum icon (or custom colours).
export function RoundButton({
  icon,
  label,
  onPress,
  bg = colors.white,
  color = colors.plum,
  size = MIN_TOUCH,
  iconSize = 22,
  withShadow = true,
}: {
  icon: IconName;
  label: string;
  onPress?: () => void;
  bg?: string;
  color?: string;
  size?: number;
  iconSize?: number;
  withShadow?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={size < MIN_TOUCH ? (MIN_TOUCH - size) / 2 : 0}
      onPress={() => {
        tap();
        onPress?.();
      }}
      style={(st) => [
        { width: size, height: size, flexShrink: 0, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' },
        withShadow && shadow.card,
        pressed(st),
      ]}>
      <Icon name={icon} size={iconSize} color={color} />
    </Pressable>
  );
}

// Big coral "next" arrow circle (Welcome screen).
export function NextCircle({ label, onPress }: { label: string; onPress?: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        tap();
        onPress?.();
      }}
      style={(st) => [
        { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center' },
        shadow.coral,
        pressed(st),
      ]}>
      <Icon name="arrow" size={32} strokeWidth={2.8} color={colors.white} />
    </Pressable>
  );
}

export function Row({ children, gap = 10 }: { children: ReactNode; gap?: number }) {
  return <View style={{ flexDirection: 'row', gap }}>{children}</View>;
}
