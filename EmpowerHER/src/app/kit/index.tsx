import { Href, router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { BottomNav, Icon, IconCircle, PrivateNote, Screen, tap, Title, TopBar } from '@/components';
import { kitModule, madeItems } from '@/lessons/kit';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

// New screen: My Business Kit. A simple list of what she has made; each opens the saved item.
export default function Kit() {
  const answers = useStore((st) => st.answers);
  const items = madeItems(answers);

  return (
    <Screen bottom={<BottomNav active="kit" />}>
      <TopBar label={s.home.nav.kit} home={false} onBack={() => (router.canGoBack() ? router.back() : router.replace('/home'))} />
      <Title sub={s.kit.sub}>{s.kit.title}</Title>
      {items.length === 0 ? (
        <View style={[{ alignItems: 'center', gap: 12, padding: 24, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
          <IconCircle icon="bag" tint="lilac" size={64} />
          <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 23, color: colors.muted, textAlign: 'center' }}>{s.kit.empty}</Text>
        </View>
      ) : (
        <View style={{ gap: 10 }}>
          {items.map((k, i) => {
            const name = s.kit.items[k.id];
            const count = k.count(answers);
            const sub = [s.kit.from(k.lesson), count].filter(Boolean).join(' · ');
            const m = kitModule(k);
            const heading = i === 0 || kitModule(items[i - 1]) !== m;
            return (
              <View key={k.id} style={{ gap: 10 }}>
                {heading && (
                  <Text accessibilityRole="header" style={{ marginTop: i ? 8 : 0, fontFamily: fonts[900], fontSize: 15, color: colors.muted }}>
                    {m === 4 && answers.path === 'learn' ? s.kit.sectionLearn : s.kit.sections[m - 1]}
                  </Text>
                )}
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${name}. ${sub}`}
                  onPress={() => {
                    tap();
                    router.push(`/kit/${k.id}` as Href);
                  }}
                  style={({ pressed }) => [
                    { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 22, backgroundColor: colors.white, opacity: pressed ? 0.9 : 1 },
                    shadow.card,
                  ]}>
                  <IconCircle icon={k.icon} tint={k.tint} size={48} iconSize={24} />
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{name}</Text>
                    <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{sub}</Text>
                  </View>
                  <Icon name="arrow" size={20} color={colors.muted} />
                </Pressable>
              </View>
            );
          })}
        </View>
      )}
      <PrivateNote />
    </Screen>
  );
}
