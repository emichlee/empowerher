import { Href, router, usePathname } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { s } from '@/strings';
import { colors, fonts } from '@/theme';

import { tap } from './Buttons';
import { Icon, IconName } from './Icon';

export type NavTab = 'home' | 'modules' | 'kit' | 'more';

const TABS: { id: NavTab; icon: IconName; href: Href }[] = [
  { id: 'home', icon: 'home', href: '/home' },
  { id: 'modules', icon: 'grid', href: '/modules' as Href },
  { id: 'kit', icon: 'bag', href: '/kit' },
  { id: 'more', icon: 'dots', href: '/more' as Href },
];

/** Go to a main screen without piling up history. */
export function goTab(href: Href) {
  if ((href === '/home' || href === '/more') && router.canDismiss()) return router.dismissTo(href);
  router.replace(href);
}

// Bottom menu (prototype Home): white, rounded top, the active tab in a plum pill.
// Library, Examples and About CSB are inside More: they show More as active, and tapping it goes back to the More page.
export function BottomNav({ active }: { active: NavTab }) {
  const insets = useSafeAreaInsets();
  const path = usePathname();
  return (
    <View
      accessibilityRole="tablist"
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingTop: 12,
        paddingHorizontal: 10,
        paddingBottom: Math.max(14, insets.bottom),
        minHeight: 76,
        backgroundColor: colors.white,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        boxShadow: '0 -4px 16px rgba(91,42,110,0.08)',
      }}>
      {TABS.map((t) => {
        const on = t.id === active;
        return (
          <Pressable
            key={t.id}
            accessibilityRole="tab"
            aria-selected={on}
            accessibilityLabel={s.home.nav[t.id]}
            onPress={() => {
              if (t.href === path) return;
              tap();
              goTab(t.href);
            }}
            style={{
              minHeight: 48,
              minWidth: 48,
              paddingHorizontal: on ? 16 : 8,
              borderRadius: 999,
              backgroundColor: on ? colors.plum : 'transparent',
              flexDirection: on ? 'row' : 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: on ? 6 : 2,
            }}>
            <Icon name={t.icon} size={22} color={on ? colors.white : colors.muted} />
            <Text style={{ fontFamily: fonts[800], fontSize: on ? 14 : 12, color: on ? colors.white : colors.muted }}>{s.home.nav[t.id]}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
