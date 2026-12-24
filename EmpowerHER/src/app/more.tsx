import { Href, router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { BottomNav, Icon, IconCircle, IconName, Screen, tap, Title, TopBar } from '@/components';
import { s } from '@/strings';
import { colors, fonts, shadow, Tint } from '@/theme';

const ITEMS: { icon: IconName; tint: Tint; name: string; sub: string; href: Href }[] = [
  { icon: 'book', tint: 'lilac', name: s.library.title, sub: s.more.library, href: '/library' as Href },
  { icon: 'bulb', tint: 'amber', name: s.exampleLib.title, sub: s.more.examples, href: '/examples' as Href },
  { icon: 'heart', tint: 'coral', name: s.home.quick.about, sub: s.more.about, href: '/about' as Href },
];

// The More tab (user decision, 23 December 2026): Library, Examples and About CSB. The icons match the links on Home.
export default function More() {
  return (
    <Screen bottom={<BottomNav active="more" />}>
      <TopBar label={s.home.nav.more} home={false} onBack={() => (router.canGoBack() ? router.back() : router.replace('/home'))} />
      <Title sub={s.more.sub}>{s.more.title}</Title>
      <View style={{ gap: 12 }}>
        {ITEMS.map((t) => (
          <Pressable
            key={t.name}
            accessibilityRole="button"
            accessibilityLabel={`${t.name}. ${t.sub}`}
            onPress={() => {
              tap();
              router.push(t.href);
            }}
            style={({ pressed }) => [
              { flexDirection: 'row', alignItems: 'center', gap: 16, minHeight: 112, paddingVertical: 16, paddingHorizontal: 16, borderRadius: 28, backgroundColor: colors.white, opacity: pressed ? 0.9 : 1 },
              shadow.card,
            ]}>
            <IconCircle icon={t.icon} tint={t.tint} size={72} iconSize={34} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 20, lineHeight: 26, color: colors.plum }}>{t.name}</Text>
              <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 20, color: colors.muted }}>{t.sub}</Text>
            </View>
            <Icon name="arrow" size={22} color={colors.coral} />
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
