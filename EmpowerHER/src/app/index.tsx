import { Redirect, router } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Text, View } from 'react-native';

import { Blobs, BottomBar, LogoMark, PrimaryButton, Screen, SoonBubble, TextButton, useSoon, Wordmark } from '@/components';
import { nextSetup } from '@/online';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts } from '@/theme';

const AUTO_NEXT_MS = 4000;

// Prototype screen 1. First visit: the logo screen, then on to Welcome by itself
// (or straight away with Start). Returning learners go straight to Home.
export default function Opening() {
  const onboarded = useStore((st) => st.onboarded);
  const [langHint, showLangHint] = useSoon();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  useEffect(() => {
    if (onboarded) return;
    timer.current = setTimeout(() => router.replace('/welcome'), AUTO_NEXT_MS);
    return stopTimer;
  }, [onboarded]);

  if (onboarded) return <Redirect href={nextSetup('/home')} />;

  return (
    <Screen
      scroll={false}
      background={<Blobs second />}
      contentStyle={{ justifyContent: 'center' }}
      bottom={
        <BottomBar>
          <PrimaryButton
            label={s.opening.start}
            icon="arrow"
            grow={false}
            onPress={() => {
              stopTimer();
              router.replace('/welcome');
            }}
          />
          <View style={{ alignItems: 'center' }}>
            {langHint && <SoonBubble text={s.soon.language} style={{ bottom: 116 }} />}
            <TextButton
              label={s.opening.language}
              icon="globe"
              color={colors.plum}
              onPress={() => {
                // Give her time to read the bubble instead of moving on.
                stopTimer();
                showLangHint();
              }}
            />
          </View>
        </BottomBar>
      }>
      <View style={{ alignItems: 'center', gap: 18 }}>
        <LogoMark height={150} />
        <View style={{ alignItems: 'center', gap: 6 }}>
          <Wordmark size={46} letterSpacing={-0.9} />
          <Text style={{ fontFamily: fonts[800], fontSize: 15, letterSpacing: 4.8, color: colors.muted }}>{s.opening.online}</Text>
        </View>
        <Text
          style={{
            marginTop: 8,
            maxWidth: 280,
            textAlign: 'center',
            fontFamily: fonts[700],
            fontSize: 18,
            lineHeight: 26,
            color: colors.muted,
          }}>
          {s.opening.tagline}
        </Text>
      </View>
    </Screen>
  );
}
