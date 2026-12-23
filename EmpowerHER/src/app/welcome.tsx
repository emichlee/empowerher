import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { BottomBar, Icon, LogoMark, LogoRow, NextCircle, Screen, SoonBubble, TextButton, Title, useSoon } from '@/components';
import { nextSetup, WEB_ACCOUNTS } from '@/online';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

// Prototype screen 2. The video is a placeholder: it responds to a tap but plays nothing yet.
export default function Welcome() {
  const finishOnboarding = useStore((st) => st.finishOnboarding);
  const [videoHint, showVideoHint] = useSoon();

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <TextButton
              label={s.welcome.beenHere}
              color={colors.plum}
              underline
              size={16}
              onPress={() => {
                // Web test version: her place comes back when she signs in.
                if (WEB_ACCOUNTS) return router.push('/account?have=1');
                finishOnboarding();
                router.replace(nextSetup('/home'));
              }}
            />
            <NextCircle label={s.common.next} onPress={() => router.push(nextSetup('/setup'))} />
          </View>
        </BottomBar>
      }>
      <LogoRow />
      <Title size={40} sub={s.welcome.sub}>
        {s.welcome.title}
      </Title>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={s.welcome.play}
        onPress={showVideoHint}
        style={[
          {
            height: 330,
            borderRadius: 28,
            backgroundColor: colors.plum,
            overflow: 'hidden',
            alignItems: 'center',
            justifyContent: 'center',
          },
          shadow.hero,
        ]}>
        <View style={{ position: 'absolute', left: -40, bottom: -60, width: 220, height: 220, borderRadius: 110, backgroundColor: colors.plumSoft }} />
        <View style={{ position: 'absolute', right: 24, top: 28, opacity: 0.9 }}>
          <LogoMark height={110} mode="dark" />
        </View>
        <View style={{ width: 92, height: 92, borderRadius: 46, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="play" size={42} color={colors.coral} />
        </View>
        <View
          style={{
            position: 'absolute',
            left: 16,
            bottom: 16,
            paddingVertical: 6,
            paddingHorizontal: 12,
            borderRadius: 999,
            backgroundColor: 'rgba(255,255,255,0.18)',
          }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.white }}>{s.welcome.videoLabel}</Text>
        </View>
        {videoHint && <SoonBubble text={s.soon.video} style={{ top: 40 }} />}
      </Pressable>
    </Screen>
  );
}
