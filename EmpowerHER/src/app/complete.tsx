import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { BottomBar, Confetti, Icon, ListenButton, PrimaryButton, Screen, SecondaryButton } from '@/components';
import { useStartForReal } from '@/lessons/m4/learn';
import { didText } from '@/lessons/praise';
import { ONLINE, useOnline } from '@/online';
import { useStore } from '@/store';
import { s } from '@/strings';
import { colors, fonts } from '@/theme';

// Course complete: after the Module 4 badge (curriculum.md 4.4 step 6).
export default function Complete() {
  const answers = useStore((st) => st.answers);
  const real = answers.path === 'learn' && answers.learnNext === 'real' ? answers.realPath : undefined;
  const askFeedback = useOnline((st) => ONLINE && !st.feedbackSend);
  const startForReal = useStartForReal();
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
          {/* She chose "Try it for real" in 4.4: now the course is done, she can start. */}
          {real ? (
            <>
              <PrimaryButton label={s.m4.learn.start} icon="rocket" onPress={() => startForReal(real)} />
              <SecondaryButton label={s.m4.complete.cert} icon="award" onPress={() => router.push('/kit/certificate')} />
            </>
          ) : (
            <PrimaryButton label={s.m4.complete.cert} icon="award" onPress={() => router.push('/kit/certificate')} />
          )}
          {askFeedback && <SecondaryButton label={s.feedback.open} icon="chat" onPress={() => router.push('/feedback')} />}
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
