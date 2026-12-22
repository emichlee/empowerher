import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

import { BottomNav, IconCircle, IconName, Screen, Title, TopBar } from '@/components';
import { s } from '@/strings';
import { colors, fonts, shadow } from '@/theme';

// Library, Examples and About CSB: simple "coming soon" pages for now.
const PAGES: Record<string, IconName> = { library: 'book', examples: 'bulb', about: 'heart' };

export default function Soon() {
  const { page } = useLocalSearchParams<{ page: string }>();
  const icon = PAGES[page];
  if (!icon) return <Redirect href="/home" />;
  const [title, text] = s.soonPage[page as keyof typeof PAGES & keyof typeof s.soonPage] as readonly [string, string];

  return (
    <Screen bottom={page === 'library' ? <BottomNav active="library" /> : undefined}>
      <TopBar label={title} home={page !== 'library'} onBack={() => (router.canGoBack() ? router.back() : router.replace('/home'))} />
      <Title>{title}</Title>
      <View style={[{ alignItems: 'center', gap: 14, padding: 24, borderRadius: 28, backgroundColor: colors.white }, shadow.card]}>
        <IconCircle icon={icon} tint="lilac" size={80} iconSize={38} />
        <Text style={{ fontFamily: fonts[900], fontSize: 20, lineHeight: 26, color: colors.plum, textAlign: 'center' }}>{s.soonPage.text}</Text>
        <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 23, color: colors.muted, textAlign: 'center' }}>{text}</Text>
      </View>
    </Screen>
  );
}
