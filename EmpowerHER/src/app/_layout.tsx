import {
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
  Nunito_900Black,
  useFonts,
} from '@expo-google-fonts/nunito';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { SaveNotice } from '@/components/SaveNotice';
import { WordHelpHost } from '@/components/WordHelp';
import { startSync, useOnline } from '@/online';
import { useStore } from '@/store';
import { colors } from '@/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({ Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold, Nunito_900Black });
  const hydrated = useStore((st) => st.hydrated);
  const onlineHydrated = useOnline((st) => st.hydrated);
  const ready = (fontsLoaded || !!fontError) && hydrated && onlineHydrated;

  useEffect(() => {
    if (!ready) return;
    SplashScreen.hideAsync();
    startSync();
  }, [ready]);

  if (!ready) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg }, animation: 'slide_from_right' }} />
      <WordHelpHost />
      <SaveNotice />
    </GestureHandlerRootView>
  );
}
