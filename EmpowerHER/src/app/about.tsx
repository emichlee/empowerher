import { Href, router } from 'expo-router';
import { Text, View } from 'react-native';

import { BottomNav, IconName, ListenButton, LogoMark, Screen, Title, TopBar } from '@/components';
import { CSB_CONTACTS } from '@/data/csb';
import { LinkRow, WhiteCard } from '@/lessons/m2/ui';
import { Head, Line } from '@/library/ui';
import { s } from '@/strings';
import { colors, fonts, Tint } from '@/theme';

// About CSB. No phone number, address or hours until CSB confirms them (src/data/csb.ts).
export default function About() {
  const a = s.about;
  const pointTints: Tint[] = ['coral', 'amber', 'mint'];
  return (
    <Screen bottom={<BottomNav active="more" />}>
      <TopBar label={s.home.quick.about} home={false} onBack={() => (router.canGoBack() ? router.back() : router.replace('/more' as Href))} />
      <Title>{a.title}</Title>
      <WhiteCard style={{ gap: 16, paddingVertical: 18 }}>
        {a.points.map(([icon, t], i) => (
          <Line key={t} icon={icon as IconName} text={t} tint={pointTints[i]} size={48} />
        ))}
      </WhiteCard>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 24, backgroundColor: colors.plum }}>
        <LogoMark height={44} mode="dark" />
        <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 18, lineHeight: 24, color: colors.white }}>{a.course}</Text>
      </View>
      <WhiteCard style={{ gap: 8, paddingVertical: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, zIndex: 5 }}>
          <View style={{ flex: 1 }}>
            <Head>{a.jocc}</Head>
          </View>
          <ListenButton flat label={`${s.common.listen}: ${a.jocc}`} />
        </View>
        {a.joccPoints.map(([icon, t]) => (
          <Line key={t} icon={icon as IconName} text={t} size={44} />
        ))}
      </WhiteCard>
      <View style={{ gap: 10 }}>
        <Head>{a.reach}</Head>
        <WhiteCard style={{ gap: 12, padding: 16 }}>
          <Line icon="chat" text={a.ask} size={44} />
          {CSB_CONTACTS.length === 0 && <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.muted }}>{a.soon}</Text>}
        </WhiteCard>
        {CSB_CONTACTS.map((c) => (
          <LinkRow key={c.url} icon={c.icon} title={c.title} sub={c.sub} url={c.url} />
        ))}
      </View>
    </Screen>
  );
}
