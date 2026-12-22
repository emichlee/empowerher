import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import {
  BottomBar,
  Card,
  Chip,
  Eyebrow,
  Face,
  FACE_LEVELS,
  Icon,
  IconCircle,
  IconName,
  ListenButton,
  LogoMark,
  LogoRow,
  NextCircle,
  PrimaryButton,
  PrivateNote,
  RecordButton,
  RoundButton,
  Screen,
  SecondaryButton,
  TextButton,
  Tick,
  Title,
  TopBar,
  WatchedStrip,
  Wordmark,
} from '@/components';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, Tint, tints } from '@/theme';

// Developer-only showcase of every building block (Phase 2 check). Not linked from the learner screens.
const ICONS: IconName[] = [
  'speaker', 'play', 'pause', 'lock', 'check', 'gear', 'home', 'grid', 'bag', 'book', 'bulb', 'heart', 'star', 'phone',
  'coins', 'shop', 'arrow', 'back', 'pot', 'scissors', 'child', 'pencil', 'list', 'wrench', 'chat', 'plus', 'mic',
  'camera', 'image', 'type', 'trash', 'users', 'globe', 'refresh', 'moon', 'leaf', 'sun', 'flower', 'school', 'medal',
  'x', 'bot', 'hand',
];

function Section({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 10 }}>
      <Eyebrow color={colors.muted}>{name}</Eyebrow>
      {children}
    </View>
  );
}

export default function Dev() {
  const nickname = useStore((st) => st.nickname);
  const setProfile = useStore((st) => st.setProfile);
  const skills = useStore((st) => st.answers.skills);
  const setAnswers = useStore((st) => st.setAnswers);
  const [recording, setRecording] = useState(false);
  const [tick, setTick] = useState(true);

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={s.common.again} icon="refresh" />
            <PrimaryButton label={s.common.next} icon="arrow" />
          </View>
          <TextButton label={s.common.skip} />
        </BottomBar>
      }>
      <TopBar label="Lesson 1.1" beat={1} onBack={() => {}} />
      <TopBar label="Getting started" steps={[0, 2]} onBack={() => {}} />
      <TopBar label="Module 1" />
      <Title sub="Every building block, for checking against the design.">Components</Title>

      <Section name="Saving test">
        <TextInput
          value={nickname}
          onChangeText={(t) => setProfile({ nickname: t })}
          placeholder="Type, then reload the page"
          placeholderTextColor={colors.muted}
          style={{
            height: 56,
            paddingHorizontal: 18,
            borderRadius: 18,
            borderWidth: 2,
            borderColor: colors.inputBorder,
            backgroundColor: colors.white,
            fontFamily: fonts[800],
            fontSize: 20,
            color: colors.ink,
          }}
        />
        <Chip
          icon="plus"
          label={`Tap count: ${skills.length}`}
          onPress={() => setAnswers((a) => ({ skills: [...a.skills, `test-${a.skills.length}`] }))}
        />
        <TextButton label="Reset test data" icon="trash" onPress={() => {
          setProfile({ nickname: '' });
          setAnswers({ skills: [] });
        }} />
      </Section>

      <Section name="Logo">
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 16 }}>
          <LogoMark height={110} />
          <View style={{ backgroundColor: colors.plum, borderRadius: 20, padding: 10 }}>
            <LogoMark height={80} mode="dark" />
          </View>
        </View>
        <Wordmark size={46} letterSpacing={-0.9} />
        <LogoRow />
      </Section>

      <Section name="Icons">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
          {ICONS.map((n) => (
            <Icon key={n} name={n} color={colors.plum} />
          ))}
        </View>
      </Section>

      <Section name="Faces">
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {FACE_LEVELS.map((l) => (
            <View key={l} style={{ alignItems: 'center', gap: 6 }}>
              <Face level={l} size={54} />
              <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.ink }}>{s.faces[l]}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section name="Buttons">
        <PrimaryButton label="Start" icon="arrow" grow={false} />
        <SecondaryButton label="Back to lessons" />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <RoundButton icon="gear" label="Settings" />
          <RoundButton icon="mic" label="Say it" bg={colors.coralBg} color={colors.coralText} size={56} />
          <ListenButton />
          <ListenButton variant="pill" />
          <NextCircle label={s.common.next} />
        </View>
        <TextButton label="I have been here before" color={colors.plum} underline size={16} />
      </Section>

      <Section name="Cards and chips">
        <Card>
          <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 23, color: colors.muted }}>
            For example: <Text style={{ color: colors.ink, fontFamily: fonts[800] }}>“My name is Mariam. I am good at cooking.”</Text>
          </Text>
        </Card>
        <Card selected onPress={() => {}} label="Idea">
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <IconCircle icon="heart" size={46} bg={colors.plum} color={colors.white} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.ink }}>Weekly home meals</Text>
              <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted }}>Cooking + Using a phone</Text>
            </View>
          </View>
        </Card>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Chip icon="pot" label="Cooking" dim />
          <Chip icon="child" label="Caring for children" />
          <Chip icon="phone" label="Using a phone" big />
          <Chip icon="hand" label="Skills map" small />
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Tick label="A kitchen" on={tick} onPress={() => setTick(!tick)} />
          <Tick label="Free hours" on={false} />
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {(Object.keys(tints) as Tint[]).map((t) => (
            <IconCircle key={t} icon="star" tint={t} />
          ))}
        </View>
        <WatchedStrip />
        <PrivateNote />
      </Section>

      <Section name="Record">
        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 24 }}>
          <RecordButton recording={recording} onPress={() => setRecording(!recording)} />
          <RecordButton recording={false} size={96} />
        </View>
      </Section>
    </Screen>
  );
}
