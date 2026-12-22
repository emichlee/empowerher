import { router } from 'expo-router';
import { useState } from 'react';

import { BottomBar, PrimaryButton, Screen, Title, TopBar } from '@/components';
import { M4Note, boardOrders, boardRound, OrderBoard, OrderSheet, useSales } from '@/lessons/m4/ui';
import { s } from '@/strings';
import { Order, useStore } from '@/store';

// The order board during the launch (from Home). Nicknames only: no phone numbers or addresses.
export default function Orders() {
  const a = useStore((st) => st.answers);
  const info = useSales();
  const [open, setOpen] = useState<Order | null | 'new'>(null);
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.m4.board.add} icon="plus" onPress={() => setOpen('new')} />
        </BottomBar>
      }>
      <TopBar label={s.m4.launch.orders} onBack={() => (router.canGoBack() ? router.back() : router.replace('/home'))} />
      <Title size={24} sub={s.m4.board.sub}>
        {s.m4.board.title}
      </Title>
      <OrderBoard orders={boardOrders(a)} info={info} onOpen={setOpen} />
      <M4Note icon="wallet" text={s.m4.board.paidNote} />
      <M4Note icon="lock" tone="rose" text={s.m4.board.privateNote} />
      {open && <OrderSheet order={open === 'new' ? null : open} info={info} round={boardRound(a)} onClose={() => setOpen(null)} />}
    </Screen>
  );
}
