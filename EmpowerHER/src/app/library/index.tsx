import { Href, router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { BottomNav, Icon, IconCircle, Screen, tap, Title, TopBar } from '@/components';
import { TOPICS } from '@/data/library';
import { s } from '@/strings';
import { colors, fonts, shadow } from '@/theme';

// The Library (in the More tab): 8 guides as picture tiles, and a wide tile for the word list. All of it works offline.
export default function Library() {
  return (
    <Screen bottom={<BottomNav active="more" />}>
      <TopBar label={s.library.title} home={false} onBack={() => (router.canGoBack() ? router.back() : router.replace('/more' as Href))} />
      <Title sub={s.library.sub}>{s.library.title}</Title>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {TOPICS.map((t) => {
          const words = t.id === 'words';
          const name = s.library.topics[t.id];
          return (
            <Pressable
              key={t.id}
              accessibilityRole="button"
              accessibilityLabel={words ? `${name}. ${s.library.wordsSub}` : name}
              onPress={() => {
                tap();
                router.push(`/library/${t.id}` as Href);
              }}
              style={({ pressed }) => [
                { borderRadius: 24, paddingVertical: 12, paddingHorizontal: 14, opacity: pressed ? 0.9 : 1 },
                words
                  ? { width: '100%', minHeight: 72, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.coralBg }
                  : [{ flexGrow: 1, flexBasis: '46%', minHeight: 106, justifyContent: 'space-between', gap: 8, backgroundColor: colors.white }, shadow.card],
              ]}>
              <IconCircle icon={t.icon} tint={t.tint} bg={words ? colors.white : undefined} size={44} iconSize={22} />
              {words ? (
                <>
                  <View style={{ flex: 1, gap: 1 }}>
                    <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{name}</Text>
                    <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted }}>{s.library.wordsSub}</Text>
                  </View>
                  <Icon name="arrow" size={22} color={colors.coral} />
                </>
              ) : (
                <Text style={{ fontFamily: fonts[900], fontSize: 16, lineHeight: 20, color: colors.ink }}>{name}</Text>
              )}
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}
