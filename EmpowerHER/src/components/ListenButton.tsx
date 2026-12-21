import { Pressable, Text, View } from 'react-native';

import { s } from '@/strings';
import { colors, fonts, shadow } from '@/theme';

import { Icon } from './Icon';
import { SoonBubble, useSoon } from './Soon';

// Placeholder: looks like the design and responds to a tap, but plays nothing yet.
// It shows a short "coming soon" bubble so the learner is not left wondering.
export function ListenButton({ variant = 'round' }: { variant?: 'round' | 'pill' }) {
  const [hint, showHint] = useSoon();

  return (
    <View style={{ position: 'relative', zIndex: 10 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={s.common.listen}
        onPress={showHint}
        style={({ pressed }) => [
          variant === 'round'
            ? { width: 44, height: 44, borderRadius: 22 }
            : { height: 44, paddingHorizontal: 16, borderRadius: 999, flexDirection: 'row', gap: 6 },
          { backgroundColor: colors.coralBg, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.85 : 1 },
          variant === 'round' && shadow.card,
        ]}>
        <Icon name="speaker" size={variant === 'round' ? 22 : 20} color={colors.coralText} />
        {variant === 'pill' && <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.coralText }}>{s.common.listen}</Text>}
      </Pressable>
      {hint && <SoonBubble text={s.common.listenSoon} style={{ right: 0, top: 50, width: 170 }} />}
    </View>
  );
}
