import { router } from 'expo-router';
import { View } from 'react-native';

import { BottomNav, ModuleRow, Screen, Title, TopBar } from '@/components';
import { s } from '@/strings';

// The Modules tab: all 4 modules. Tap one to see its lessons (app/module/[n].tsx).
export default function Modules() {
  return (
    <Screen bottom={<BottomNav active="modules" />}>
      <TopBar label={s.home.nav.modules} home={false} onBack={() => (router.canGoBack() ? router.back() : router.replace('/home'))} />
      <Title sub={s.home.modulesSub}>{s.home.myModules}</Title>
      <View style={{ gap: 12 }}>
        {s.modules.map((name, i) => (
          <ModuleRow key={name} n={i + 1} name={name} />
        ))}
      </View>
    </Screen>
  );
}
