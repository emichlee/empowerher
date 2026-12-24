import { Href, router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { BottomNav, Icon, Screen, tap, Title, TopBar } from '@/components';
import { EXAMPLE_IDS } from '@/data/examples';
import { Note } from '@/lessons/m2/ui';
import { ExampleArt } from '@/library/art';
import { GoRow, Head } from '@/library/ui';
import { s } from '@/strings';
import { colors, fonts, shadow } from '@/theme';

// Examples: 3 pretend women (food, a service, things she makes), and "Good plan or weak plan?" (curriculum.md section 8).
export default function Examples() {
  const x = s.exampleLib;
  return (
    <Screen bottom={<BottomNav active="more" />}>
      <TopBar label={x.title} home={false} onBack={() => (router.canGoBack() ? router.back() : router.replace('/more' as Href))} />
      <Title sub={x.sub}>{x.title}</Title>
      <View style={{ gap: 12 }}>
        {EXAMPLE_IDS.map((id) => {
          const w = x.women[id];
          return (
            <Pressable
              key={id}
              accessibilityRole="button"
              accessibilityLabel={`${w.name}. ${w.kind}. ${w.short}`}
              onPress={() => {
                tap();
                router.push(`/examples/${id}` as Href);
              }}
              style={({ pressed }) => [
                { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, paddingLeft: 12, paddingRight: 16, borderRadius: 28, backgroundColor: colors.white, opacity: pressed ? 0.9 : 1 },
                shadow.card,
              ]}>
              <ExampleArt id={id} size={92} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.coralText }}>{w.kind}</Text>
                <Text style={{ fontFamily: fonts[900], fontSize: 19, lineHeight: 24, color: colors.plum }}>{w.name}</Text>
                <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted }}>{w.short}</Text>
              </View>
              <Icon name="arrow" size={22} color={colors.coral} />
            </Pressable>
          );
        })}
      </View>
      <Note icon="bulb" tone="lilac" text={x.pretend} />
      <View style={{ gap: 10 }}>
        <Head>{x.checkOwn}</Head>
        <GoRow icon="check" text={x.plans.title} sub={x.plans.sub} tint="mint" onPress={() => router.push('/examples/plans' as Href)} />
      </View>
    </Screen>
  );
}
