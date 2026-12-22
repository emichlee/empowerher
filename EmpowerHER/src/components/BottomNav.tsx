import { Href, router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { s } from '@/strings';
import { currentLesson, MODULE_NS, moduleOf, useStore } from '@/store';
import { colors, fonts } from '@/theme';

import { tap } from './Buttons';
import { Icon, IconName } from './Icon';

export type NavTab = 'home' | 'modules' | 'kit' | 'library';

const TABS: { id: NavTab; icon: IconName; href: Href }[] = [
  { id: 'home', icon: 'home', href: '/home' },
  { id: 'modules', icon: 'grid', href: '/module/1' },
  { id: 'kit', icon: 'bag', href: '/kit' },
  { id: 'library', icon: 'book', href: '/soon/library' as Href },
];

/** Go to a main screen without piling up history. */
export function goTab(href: Href) {
  if (href === '/home' && router.canDismiss()) return router.dismissTo('/home');
  router.replace(href);
}

// Bottom menu on Home, My Kit and Library (prototype Home): white, rounded top, the active tab in a plum pill.
export function BottomNav({ active }: { active: NavTab }) {
  const insets = useSafeAreaInsets();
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
              if (on) return;
              tap();
              if (t.id === 'modules') {
                // Open the module she is working on.
                const cur = currentLesson(useStore.getState().lessons);
                router.push(`/module/${cur ? moduleOf(cur) : MODULE_NS[MODULE_NS.length - 1]}` as Href);
              }
              else goTab(t.href);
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
