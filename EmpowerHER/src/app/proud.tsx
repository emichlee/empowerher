import { router } from 'expo-router';
import { useState } from 'react';
import { Text } from 'react-native';

import { PrivateNote, Screen, Title, TopBar } from '@/components';
import { AddProudSheet, ProudPhotoSheet, ProudWall } from '@/lessons/m4/ui';
import { s } from '@/strings';
import { ProudPhoto, useStore } from '@/store';
import { colors, fonts } from '@/theme';

// My proud wall (4.3 step 6): private photos of things she made and sold. Reachable from Home and the Business Kit.
export default function Proud() {
  const photos = useStore((st) => st.answers.proud);
  const [adding, setAdding] = useState(false);
  const [open, setOpen] = useState<ProudPhoto | null>(null);
  return (
    <Screen>
      <TopBar label={s.m4.launch.proud} onBack={() => (router.canGoBack() ? router.back() : router.replace('/home'))} />
      <Title size={24} sub={s.m4.proud.sub}>
        {s.m4.proud.title}
      </Title>
      {photos.length === 0 && <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.muted }}>{s.m4.proud.empty}</Text>}
      <ProudWall photos={photos} onAdd={() => setAdding(true)} onOpen={setOpen} />
      <PrivateNote text={s.m4.proud.private} />
      <AddProudSheet visible={adding} onClose={() => setAdding(false)} />
      <ProudPhotoSheet photo={open} onClose={() => setOpen(null)} />
    </Screen>
  );
}
