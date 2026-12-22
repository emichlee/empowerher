import { Pressable, Text, View } from 'react-native';

import { s } from '@/strings';
import { colors, fonts, shadow } from '@/theme';

import { Icon } from './Icon';
import { SoonBubble, useSoon } from './Soon';

// Placeholder: looks like the design and responds to a tap, but plays nothing yet.
// It shows a short "coming soon" bubble so the learner is not left wondering.
// round: coral speaker (top bar, example cards). pill: speaker + "Listen". play: plum play circle (phrasebank).
export function ListenButton({
  variant = 'round',
  size = 44,
  flat = false,
  label = s.common.listen,
}: {
  variant?: 'round' | 'pill' | 'play';
  size?: number;
  /** No shadow (inside a card). */
  flat?: boolean;
  label?: string;
}) {
  const [hint, showHint] = useSoon();
  const play = variant === 'play';

  return (
    <View style={{ position: 'relative', zIndex: hint ? 30 : 10 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={showHint}
        hitSlop={size < 44 ? (44 - size) / 2 : 0}
        style={({ pressed }) => [
          variant === 'pill'
            ? { height: 44, paddingHorizontal: 16, borderRadius: 999, flexDirection: 'row', gap: 6 }
            : { width: size, height: size, borderRadius: size / 2 },
          { backgroundColor: play ? colors.plum : colors.coralBg, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.85 : 1 },
          variant === 'round' && !flat && shadow.card,
        ]}>
        <Icon name={play ? 'play' : 'speaker'} size={variant === 'round' ? Math.round(size / 2) : play ? 18 : 20} color={play ? colors.white : colors.coralText} />
        {variant === 'pill' && <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.coralText }}>{s.common.listen}</Text>}
      </Pressable>
      {hint && <SoonBubble text={s.common.listenSoon} style={play ? { left: 0, top: size + 6, width: 170 } : { right: 0, top: size + 6, width: 170 }} />}
    </View>
  );
}
