import { Redirect, router } from 'expo-router';
import { Text, View } from 'react-native';

import { BottomBar, IconCircle, IconName, Screen, SecondaryButton, Title, TopBar, useStarted } from '@/components';
import { ONLINE, useOnline } from '@/online';
import { s } from '@/strings';
import { colors, fonts, shadow } from '@/theme';

// "Help our school project?" (user decision, 23 December 2026). Asked once, before lesson 1.1.
// Yes and No look the same on purpose, so neither is pushed.
export default function Share() {
  const setShare = useOnline((st) => st.setShare);
  const started = useStarted();
  if (!ONLINE) return <Redirect href="/home" />;
  const choose = (share: boolean) => {
    setShare(share);
    router.replace(started(1) ? '/home' : '/module/1');
  };
  const points: [IconName, string][] = [
    ['check', s.share.points[0]],
    ['gear', s.share.points[1]],
    ['users', s.share.count],
  ];
  return (
    <Screen
      bottom={
        <BottomBar>
          <SecondaryButton label={s.share.yes} icon="heart" onPress={() => choose(true)} />
          <SecondaryButton label={s.share.no} icon="arrow" onPress={() => choose(false)} />
        </BottomBar>
      }>
      <TopBar label={s.share.top} home={false} />
      <Title size={30}>{s.share.title}</Title>
      <Text style={{ fontFamily: fonts[800], fontSize: 19, lineHeight: 28, color: colors.ink }}>{s.share.text}</Text>
      <View style={[{ gap: 16, padding: 18, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
        {points.map(([icon, text]) => (
          <View key={text} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <IconCircle icon={icon} tint="lilac" size={44} iconSize={22} />
            <Text style={{ flex: 1, fontFamily: fonts[700], fontSize: 16, lineHeight: 23, color: colors.ink }}>{text}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}
