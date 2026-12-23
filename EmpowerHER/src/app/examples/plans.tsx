import { Href, router } from 'expo-router';
import { View } from 'react-native';

import { Icon, IconName, Screen, Title, TopBar } from '@/components';
import { Note, YELLOW_BG, YELLOW_ICON } from '@/lessons/m2/ui';
import { Head, Line } from '@/library/ui';
import { s } from '@/strings';
import { colors } from '@/theme';

// Good plan or weak plan? (curriculum.md section 8, Example F, in kind words.)
export default function Plans() {
  const p = s.exampleLib.plans;
  const boxes = [
    { title: p.good, icon: 'check', items: p.goodItems, bg: colors.successBg, fg: colors.successText },
    { title: p.more, icon: 'bulb', items: p.moreItems, bg: YELLOW_BG, fg: YELLOW_ICON },
  ] as const;
  return (
    <Screen>
      <TopBar label={s.exampleLib.title} onBack={() => (router.canGoBack() ? router.back() : router.replace('/examples' as Href))} />
      <Title>{p.title}</Title>
      {boxes.map((b) => (
        <View key={b.title} style={{ gap: 10, padding: 16, borderRadius: 24, backgroundColor: b.bg }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Icon name={b.icon} size={22} strokeWidth={b.icon === 'check' ? 3 : 2.2} color={b.fg} />
            <Head color={b.fg}>{b.title}</Head>
          </View>
          {b.items.map(([icon, t]) => (
            <Line key={t} icon={icon as IconName} text={t} bg={colors.white} color={b.fg} />
          ))}
        </View>
      ))}
      <Note icon="heart" tone="lilac" text={p.ok} />
    </Screen>
  );
}
