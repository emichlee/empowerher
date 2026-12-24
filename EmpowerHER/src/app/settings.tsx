import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Icon, IconCircle, PrimaryButton, Screen, SecondaryButton, Sheet, SoonBubble, tap, Title, TopBar, useSoon } from '@/components';
import { SharingSettings } from '@/components/SharingSettings';
import { ONLINE, useOnline } from '@/online';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

// Settings: privacy note, language, and "Delete my data" (for shared phones), with a confirmation.
// No PIN or app lock of any kind (decided 21 December 2026).
export default function Settings() {
  const deleteAll = useStore((st) => st.deleteAll);
  const [confirm, setConfirm] = useState(false);
  const [langHint, showLangHint] = useSoon();

  const wipe = () => {
    setConfirm(false);
    deleteAll();
    useOnline.getState().reset();
    if (router.canDismiss()) router.dismissAll();
    router.replace('/');
  };

  return (
    <Screen>
      <TopBar label={s.settings.title} onBack={() => (router.canGoBack() ? router.back() : router.replace('/home'))} />
      <Title>{s.settings.title}</Title>

      <View style={[{ flexDirection: 'row', gap: 12, padding: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
        <IconCircle icon="shield" tint="mint" size={48} iconSize={24} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.ink }}>{s.settings.privacyTitle}</Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.muted }}>{ONLINE ? s.settings.privacyOnline : s.settings.privacy}</Text>
        </View>
      </View>

      <View style={{ zIndex: langHint ? 10 : 0 }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${s.settings.language}: ${s.settings.languageValue}`}
          onPress={showLangHint}
          style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
          <IconCircle icon="globe" tint="lilac" size={48} iconSize={24} />
          <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, color: colors.ink }}>{s.settings.language}</Text>
          <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.muted }}>{s.settings.languageValue}</Text>
        </Pressable>
        {langHint && <SoonBubble text={s.soon.language} style={{ top: 84, right: 10 }} />}
      </View>

      <SharingSettings />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${s.settings.delete}. ${s.settings.deleteSub}`}
        onPress={() => {
          tap();
          setConfirm(true);
        }}
        style={({ pressed }) => [
          { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 24, backgroundColor: colors.white, opacity: pressed ? 0.9 : 1 },
          shadow.card,
        ]}>
        <IconCircle icon="trash" tint="coral" size={48} iconSize={24} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.coralText }}>{s.settings.delete}</Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 20, color: colors.muted }}>{s.settings.deleteSub}</Text>
        </View>
        <Icon name="arrow" size={20} color={colors.muted} />
      </Pressable>

      <Sheet visible={confirm} onClose={() => setConfirm(false)} title={s.settings.confirmTitle} sub={ONLINE ? `${s.settings.confirmText} ${s.settings.confirmOnline}` : s.settings.confirmText}>
        <View style={{ gap: 10 }}>
          <SecondaryButton label={s.settings.confirmNo} icon="check" onPress={() => setConfirm(false)} grow />
          <PrimaryButton label={s.settings.confirmYes} icon="trash" onPress={wipe} style={{ backgroundColor: colors.coral }} />
        </View>
      </Sheet>
    </Screen>
  );
}
