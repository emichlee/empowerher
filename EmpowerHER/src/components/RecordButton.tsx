import { Pressable, View } from 'react-native';

import { s } from '@/strings';
import { colors, shadow } from '@/theme';

import { tap } from './Buttons';
import { Icon } from './Icon';

// Big coral circle with a pale ring. Idle shows a microphone; recording shows a white stop square.
export function RecordButton({
  recording,
  onPress,
  size = 120,
  label,
}: {
  recording: boolean;
  onPress?: () => void;
  size?: number;
  label?: string;
}) {
  const ring = size >= 110 ? 10 : 8;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label ?? (recording ? s.record.stop : s.record.start)}
      onPress={() => {
        tap();
        onPress?.();
      }}
      style={({ pressed }) => [
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: ring,
          borderColor: colors.coralRing,
          backgroundColor: colors.coral,
          alignItems: 'center',
          justifyContent: 'center',
          transform: [{ scale: pressed ? 0.96 : 1 }],
        },
        shadow.coral,
      ]}>
      {recording ? (
        <View style={{ width: size * 0.27, height: size * 0.27, borderRadius: 8, backgroundColor: colors.white }} />
      ) : (
        <Icon name="mic" size={Math.round(size * 0.37)} color={colors.white} />
      )}
    </Pressable>
  );
}
