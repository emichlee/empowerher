import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { BottomBar, Confetti, Icon, ListenButton, PrimaryButton, Screen, SecondaryButton } from '@/components';
import { didText } from '@/lessons/praise';
import { useStore } from '@/store';
import { s } from '@/strings';
import { colors, fonts } from '@/theme';

// Course complete: after the Module 4 badge (curriculum.md 4.4 step 6).
export default function Complete() {
  const answers = useStore((st) => st.answers);
  const goHome = () => {
    if (router.canDismiss()) router.dismissAll();
    router.replace('/home');
  };
  return (
    <Screen
      scroll={false}
      background={<Confetti big />}
      contentStyle={{ justifyContent: 'center' }}
      bottom={
        <BottomBar>
          <PrimaryButton label={s.m4.complete.cert} icon="award" onPress={() => router.push('/kit/certificate')} />
          <SecondaryButton label={s.m4.complete.home} icon="home" onPress={goHome} />
        </BottomBar>
      }>
      <View style={{ position: 'absolute', top: 60, right: 20 }}>
        <ListenButton />
      </View>
      <View style={{ alignItems: 'center', gap: 16 }}>
        <View style={{ width: 150, height: 150, borderRadius: 75, backgroundColor: colors.plum, borderWidth: 10, borderColor: colors.gold, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="award" size={70} color={colors.white} />
        </View>
        <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 34, lineHeight: 40, color: colors.plum, textAlign: 'center' }}>
          {s.m4.complete.title}
        </Text>
        <Text style={{ maxWidth: 300, fontFamily: fonts[700], fontSize: 17, lineHeight: 24, color: colors.muted, textAlign: 'center' }}>{s.m4.complete.text(didText(answers))}</Text>
      </View>
    </Screen>
  );
}
