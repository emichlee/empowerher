import { useEffect, useRef, useState } from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';

import { colors, fonts, shadow } from '@/theme';

import { tap } from './Buttons';

/** Shows a short "coming soon" bubble for 2 seconds after a placeholder is tapped. */
export function useSoon(): [boolean, () => void] {
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const show = () => {
    tap();
    setVisible(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setVisible(false), 2000);
  };
  return [visible, show];
}

export function SoonBubble({ text, style }: { text: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View
      accessibilityLiveRegion="polite"
      pointerEvents="none"
      style={[{ position: 'absolute', width: 180, padding: 10, borderRadius: 14, backgroundColor: colors.white, zIndex: 20 }, shadow.tile, style]}>
      <Text style={{ fontFamily: fonts[800], fontSize: 13, lineHeight: 18, color: colors.muted, textAlign: 'center' }}>{text}</Text>
    </View>
  );
}
