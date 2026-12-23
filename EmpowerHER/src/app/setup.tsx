import { router } from 'expo-router';
import { Pressable, Text, TextInput, View } from 'react-native';

import {
  BottomBar,
  Icon,
  PrimaryButton,
  PrivateNote,
  RoundButton,
  Screen,
  SoonBubble,
  tap,
  Title,
  TopBar,
  useSoon,
} from '@/components';
import { AVATARS } from '@/data/avatars';
import { nextSetup } from '@/online';
import { s } from '@/strings';
import { MAX_NICKNAME, useStore } from '@/store';
import { colors, fonts, shadow, tints } from '@/theme';

// Prototype screen 3: nickname and a shape picture. Both are optional.
// There is no phone lock screen after this: the user chose to have no PIN at all.
export default function Setup() {
  const nickname = useStore((st) => st.nickname);
  const avatar = useStore((st) => st.avatar);
  const setProfile = useStore((st) => st.setProfile);
  const finishOnboarding = useStore((st) => st.finishOnboarding);
  const [micHint, showMicHint] = useSoon();

  const next = () => {
    setProfile({ nickname: nickname.trim(), avatar: avatar ?? 'flower' });
    finishOnboarding();
    router.replace(nextSetup('/module/1'));
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar
        label={s.setup.topLabel}
        onBack={() => (router.canGoBack() ? router.back() : router.replace('/welcome'))}
      />
      <Title sub={s.setup.sub}>{s.setup.title}</Title>

      <View style={{ gap: 8, zIndex: 5 }}>
        <Text nativeID="nick-label" style={{ fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>
          {s.setup.nickname}
        </Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TextInput
            accessibilityLabel={s.setup.nickname}
            accessibilityLabelledBy="nick-label"
            value={nickname}
            onChangeText={(t) => setProfile({ nickname: t.slice(0, MAX_NICKNAME) })}
            maxLength={MAX_NICKNAME}
            autoCapitalize="words"
            autoCorrect={false}
            autoComplete="off"
            textContentType="nickname"
            returnKeyType="done"
            style={{
              flex: 1,
              minWidth: 0,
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
          <View>
            <RoundButton icon="mic" label={s.setup.sayInstead} bg={colors.coralBg} color={colors.coralText} size={56} onPress={showMicHint} />
            {micHint && <SoonBubble text={s.soon.sayName} style={{ right: 0, top: 62 }} />}
          </View>
        </View>
      </View>

      <View style={{ gap: 10 }}>
        <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>{s.setup.pickPicture}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {AVATARS.map(({ id, icon, tint }) => {
            const selected = avatar === id;
            const [bg, fg] = tints[tint];
            return (
              <Pressable
                key={id}
                accessibilityRole="radio"
                aria-selected={selected}
                accessibilityLabel={s.setup.avatarLabel(s.avatars[id])}
                onPress={() => {
                  tap();
                  setProfile({ avatar: id });
                }}
                style={[
                  // 3 per row: (100% - 2 gaps of 12) / 3
                  { width: '31%', flexGrow: 1, height: 96, borderRadius: 24, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' },
                  shadow.card,
                  selected && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum, outlineOffset: 2 },
                ]}>
                <Icon name={icon} size={40} strokeWidth={2} color={fg} />
              </Pressable>
            );
          })}
        </View>
      </View>

      <PrivateNote text={s.setup.noPhoto} />
    </Screen>
  );
}
