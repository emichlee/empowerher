import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { BottomBar, ListenButton, plain, PrimaryButton, Screen, Title, TopBar } from '@/components';
import { taskInfo } from '@/lessons/m4/launch';
import { TryRealSheet } from '@/lessons/m4/learn';
import { CORE } from '@/lessons/m4/sales';
import { asSeller, M4Note, salesInfo } from '@/lessons/m4/ui';
import { TeachCard } from '@/lessons/m3/ui';
import { byWork } from '@/lessons/work';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts } from '@/theme';

// "How a launch works": the 10 launch steps as something to read and hear, for "I'm learning for now"
// (user decision, 22 December 2026). Optional. Nothing to tick, no pretend orders, and it never locks a lesson.

const S = s.m4.launchSteps;
type Step = (typeof CORE)[number];

export default function LaunchSteps() {
  const a = useStore((st) => st.answers);
  const [trying, setTrying] = useState(false);
  // In words for her own kind of work, not Mariam's.
  const info = salesInfo(asSeller(a));
  const groups: [string, Step[]][] = [
    [S.tell, ['advert', 'post']],
    [byWork(S.make, info.work), ['batch', 'orders', 'handOver']],
    [S.ask, ['ask', 'followUp', 'postAgain']],
    [S.look, ['proud', 'count']],
  ];
  return (
    <Screen
      bottom={
        a.path === 'learn' ? (
          <BottomBar>
            <PrimaryButton label={S.try} icon="rocket" onPress={() => setTrying(true)} />
          </BottomBar>
        ) : undefined
      }>
      <TopBar label={s.home.moduleN(4)} onBack={() => (router.canGoBack() ? router.back() : router.replace('/module/4'))} />
      <Title sub={S.sub}>{S.title}</Title>
      <M4Note icon="heart" tone="green" text={S.noRush} />
      {groups.map(([title, steps], g) => (
        <View key={title} style={{ gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: colors.plum, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.white }}>{g + 1}</Text>
            </View>
            <Text accessibilityRole="header" style={{ flex: 1, fontFamily: fonts[900], fontSize: 19, color: colors.plum }}>
              {title}
            </Text>
          </View>
          {steps.map((k) => {
            const t = taskInfo(k, info);
            return <TeachCard key={k} icon={t.icon} title={t.name} text={t.help} tint={g % 2 ? 'lilac' : 'coral'} right={<ListenButton flat size={40} label={`${s.common.listen}: ${plain(t.name)}`} />} />;
          })}
        </View>
      ))}
      <TeachCard icon="calendar" title={S.timeHead} text={S.time} tint="green" />
      <TryRealSheet visible={trying} onClose={() => setTrying(false)} />
    </Screen>
  );
}
