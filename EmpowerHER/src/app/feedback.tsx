import { Redirect, router } from 'expo-router';
import { ReactNode, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { BottomBar, Confetti, Face, FACE_LEVELS, FaceLevel, Field, Icon, IconCircle, IconName, PrimaryButton, PrivateNote, Screen, tap, TextButton, Title, TopBar } from '@/components';
import { ONLINE, useOnline } from '@/online';
import { answered, BETTER, CONFIDENT, MAX_WORDS, WHY } from '@/online/feedback';
import { s } from '@/strings';
import { MODULE_NS } from '@/store';
import { colors, fonts, shadow } from '@/theme';

// The feedback form after the course (user decision, 23 December 2026): 5 short questions, one per screen, mostly taps.
// Every tap is saved on the phone. Nothing is sent until she presses Send.
const F = s.feedback;
const LAST = 4;
const MODULE_ICONS: IconName[] = ['star', 'phone', 'coins', 'shop'];

const flip = <T,>(list: T[] | undefined, x: T) => (list?.includes(x) ? list.filter((y) => y !== x) : [...(list ?? []), x]);

export default function FeedbackForm() {
  const f = useOnline((st) => st.feedback);
  const set = useOnline((st) => st.setFeedback);
  const [page, setPage] = useState(0);
  const [thanks, setThanks] = useState(false);
  const sent = useOnline((st) => !!st.feedbackSend);

  const leave = () => (router.canGoBack() ? router.back() : router.replace('/home'));
  if (thanks) return <Thanks onDone={leave} />;
  if (!ONLINE || sent) return <Redirect href="/home" />;

  const send = () => {
    useOnline.setState({ feedbackSend: 'wait' });
    setThanks(true);
  };

  const pages: ReactNode[] = [
    <Question key="course" title={F.course} sub={F.courseSub}>
      <Faces value={f.course} onPick={(course) => set({ course })} />
    </Question>,
    <Question key="helped" title={F.helped} sub={F.many}>
      {MODULE_NS.map((m, i) => (
        <Option key={m} icon={MODULE_ICONS[i]} text={s.modules[i]} on={!!f.helped?.includes(m)} onPress={() => set({ helped: flip(f.helped, m) })} />
      ))}
    </Question>,
    <Question key="why" title={F.why} sub={F.many}>
      {WHY.map(([id, icon]) => (
        <Option key={id} icon={icon} text={F.whys[id]} on={!!f.why?.includes(id)} onPress={() => set({ why: flip(f.why, id) })} />
      ))}
      <OwnWords value={f.whyText} onChange={(whyText) => set({ whyText })} />
    </Question>,
    <Question key="better" title={F.better} sub={F.many}>
      {BETTER.map(([id, icon]) => (
        <Option key={id} icon={icon} text={F.betters[id]} on={!!f.better?.includes(id)} onPress={() => set({ better: flip(f.better, id) })} />
      ))}
      <OwnWords value={f.betterText} onChange={(betterText) => set({ betterText })} />
    </Question>,
    <Question key="confident" title={F.confident} sub={F.one}>
      {CONFIDENT.map((id, i) => (
        <Option key={id} face={([0, 2, 4] as const)[i]} text={F.confidents[id]} on={f.confident === id} onPress={() => set({ confident: f.confident === id ? undefined : id })} />
      ))}
      <PrivateNote text={F.sendNote} />
    </Question>,
  ];

  return (
    <Screen
      bottom={
        <BottomBar>
          {page < LAST ? (
            <PrimaryButton label={s.common.next} icon="arrow" onPress={() => setPage(page + 1)} />
          ) : (
            <PrimaryButton label={F.send} icon="send" onPress={send} disabled={!answered(f)} />
          )}
          <TextButton label={F.skipAll} onPress={leave} />
        </BottomBar>
      }>
      <TopBar label={F.top(page + 1)} onBack={() => (page ? setPage(page - 1) : leave())} />
      {pages[page]}
    </Screen>
  );
}

function Question({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (
    <>
      <Title size={28} sub={sub}>
        {title}
      </Title>
      <View style={{ gap: 10 }}>{children}</View>
    </>
  );
}

function Faces({ value, onPick }: { value?: FaceLevel; onPick: (v?: FaceLevel) => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 4, paddingTop: 40 }}>
      {FACE_LEVELS.map((l) => (
        <Pressable
          key={l}
          accessibilityRole="radio"
          aria-selected={value === l}
          accessibilityLabel={F.faces[l]}
          onPress={() => {
            tap();
            onPick(value === l ? undefined : l);
          }}
          style={[
            { flex: 1, alignItems: 'center', gap: 6, paddingVertical: 10, borderRadius: 20 },
            value === l && { backgroundColor: colors.white, outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum },
          ]}>
          <Face level={l} size={54} />
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.ink, textAlign: 'center' }}>{F.faces[l]}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function Option({ icon, face, text, on, onPress }: { icon?: IconName; face?: FaceLevel; text: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      aria-checked={on}
      accessibilityLabel={text}
      onPress={() => {
        tap();
        onPress();
      }}
      style={[
        { minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.white },
        shadow.card,
        on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum },
      ]}>
      {face !== undefined ? <Face level={face} size={44} /> : icon && <IconCircle icon={icon} tint="lilac" size={44} iconSize={22} />}
      <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 17, lineHeight: 23, color: colors.ink }}>{text}</Text>
      {on && <Icon name="check" size={24} strokeWidth={3} color={colors.success} />}
    </Pressable>
  );
}

function OwnWords({ value, onChange }: { value?: string; onChange: (v: string) => void }) {
  return (
    <View style={{ gap: 6, paddingTop: 8 }}>
      <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>{F.own}</Text>
      <Field accessibilityLabel={F.own} multiline value={value ?? ''} onChangeText={onChange} maxLength={MAX_WORDS} style={{ minHeight: 84 }} />
      <PrivateNote text={F.ownNote} />
    </View>
  );
}

function Thanks({ onDone }: { onDone: () => void }) {
  return (
    <Screen
      background={<Confetti />}
      scroll={false}
      contentStyle={{ justifyContent: 'center' }}
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.done} icon="check" onPress={onDone} />
        </BottomBar>
      }>
      <View style={{ alignItems: 'center', gap: 16 }}>
        <IconCircle icon="heart" tint="coral" size={120} iconSize={56} />
        <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 34, lineHeight: 40, color: colors.plum, textAlign: 'center' }}>
          {F.thanks}
        </Text>
        <Text style={{ maxWidth: 300, fontFamily: fonts[700], fontSize: 17, lineHeight: 24, color: colors.muted, textAlign: 'center' }}>{F.thanksSub}</Text>
      </View>
    </Screen>
  );
}
