import { useEffect, useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts } from '@/theme';

import { PrimaryButton } from './Buttons';
import { Icon, IconName } from './Icon';
import { ListenButton } from './ListenButton';
import { useWordHelp } from './Word';

// Prototype P6: the word help card. One host for the whole app (app/_layout.tsx).
export function WordHelpHost() {
  const open = useWordHelp((st) => st.open);
  const close = useWordHelp((st) => st.close);
  const markSeen = useStore((st) => st.markSeen);
  const insets = useSafeAreaInsets();
  const g = open ? s.glossary[open] : undefined;

  // Once she has opened a word, she knows how word help works.
  useEffect(() => {
    if (open) markSeen('wordTip');
  }, [open, markSeen]);

  return (
    <Modal visible={!!g} transparent animationType="slide" onRequestClose={close} statusBarTranslucent>
      <Pressable accessibilityLabel={s.sheet.close} onPress={close} style={{ flex: 1, backgroundColor: 'rgba(58,31,71,0.45)' }} />
      {g && (
        <View
          accessibilityViewIsModal
          aria-label={`${s.wordHelp.eyebrow}: ${g.word}`}
          style={{
            paddingTop: 12,
            paddingHorizontal: 20,
            paddingBottom: Math.max(30, insets.bottom + 12),
            borderTopLeftRadius: 32,
            borderTopRightRadius: 32,
            backgroundColor: colors.white,
            gap: 14,
            boxShadow: '0 -10px 30px rgba(58,31,71,0.2)',
          }}>
          <View style={{ alignSelf: 'center', width: 44, height: 5, borderRadius: 999, backgroundColor: colors.inputBorder }} />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: colors.coralBg, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={g.icon as IconName} size={26} color={colors.coralText} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 13, letterSpacing: 0.8, color: colors.coralText }}>{s.wordHelp.eyebrow}</Text>
              <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 26, lineHeight: 32, color: colors.plum }}>
                {g.word}
              </Text>
            </View>
            <ListenButton flat label={`${s.common.listen}: ${g.word}`} />
          </View>
          <Text style={{ fontFamily: fonts[800], fontSize: 19, lineHeight: 27, color: colors.ink }}>{g.meaning}</Text>
          {g.example ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 18, backgroundColor: colors.chipDim }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 13, color: colors.muted }}>{s.wordHelp.example}</Text>
              <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>{g.example}</Text>
            </View>
          ) : null}
          <PrimaryButton label={s.wordHelp.gotIt} icon="check" grow={false} onPress={close} />
        </View>
      )}
    </Modal>
  );
}

/** The first-time tip. Shown on the first screen with words that she sees, then never again. */
export function WordTip({ text = s.wordHelp.tip }: { text?: string }) {
  const seen = useStore((st) => !!st.seen.wordTip);
  const markSeen = useStore((st) => st.markSeen);
  // Decide once, when the screen opens, so the tip stays while she is on this screen.
  const [show] = useState(!seen);
  useEffect(() => {
    if (show) markSeen('wordTip');
  }, [show, markSeen]);
  if (!show) return null;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 18, backgroundColor: colors.chipDim }}>
      <Icon name="help" size={18} color={colors.plum} />
      <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, lineHeight: 19, color: colors.plum }}>{text}</Text>
    </View>
  );
}
