import { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, TextInput, TextInputProps, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { s } from '@/strings';
import { colors, fonts } from '@/theme';

import { RoundButton } from './Buttons';

// A card that slides up from the bottom, for typing, choosing a picture, recording, etc.
export function Sheet({
  visible,
  onClose,
  title,
  sub,
  children,
  scroll = true,
}: {
  /** false: no scrolling, e.g. for a drawing pad, so finger strokes are not taken as scrolls. */
  scroll?: boolean;
  visible: boolean;
  onClose: () => void;
  title: string;
  sub?: string;
  children: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <Pressable accessibilityLabel={s.sheet.close} onPress={onClose} style={{ flex: 1, backgroundColor: 'rgba(58,31,71,0.35)' }} />
        <View
          style={{
            backgroundColor: colors.bg,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            paddingTop: 18,
            paddingHorizontal: 20,
            paddingBottom: Math.max(26, insets.bottom + 10),
            maxHeight: '88%',
            gap: 14,
          }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 22, lineHeight: 28, color: colors.plum }}>
                {title}
              </Text>
              {!!sub && <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.muted }}>{sub}</Text>}
            </View>
            <RoundButton icon="x" label={s.sheet.close} onPress={onClose} />
          </View>
          {scroll ? (
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 14 }} style={{ flexGrow: 0 }}>
              {children}
            </ScrollView>
          ) : (
            <View style={{ gap: 14 }}>{children}</View>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// The large text box used in sheets.
export function Field(props: TextInputProps & { multiline?: boolean }) {
  return (
    <TextInput
      placeholderTextColor="#9A84A3"
      autoCorrect={false}
      {...props}
      style={[
        {
          minHeight: props.multiline ? 120 : 56,
          paddingHorizontal: 18,
          paddingVertical: props.multiline ? 14 : 0,
          borderRadius: 18,
          borderWidth: 2,
          borderColor: colors.inputBorder,
          backgroundColor: colors.white,
          fontFamily: fonts[800],
          fontSize: 18,
          color: colors.ink,
          textAlignVertical: props.multiline ? 'top' : 'center',
        },
        props.style,
      ]}
    />
  );
}
