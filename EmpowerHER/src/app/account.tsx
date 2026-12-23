import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { ReactNode, useState } from 'react';
import { Text, View } from 'react-native';

import { BottomBar, Field, Icon, PrimaryButton, PrivateNote, Screen, SecondaryButton, TextButton, Title, TopBar } from '@/components';
import { PasswordCard } from '@/components/PasswordCard';
import { ApiError, nextSetup, signIn, signUp, useOnline, WEB_ACCOUNTS } from '@/online';
import { s } from '@/strings';
import { colors, fonts } from '@/theme';

// TEMPORARY: test accounts, in the web version only (user decision, 23 December 2026). See src/online/config.ts.
const A = s.account;

const any = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];
const suggest = () => `${any(A.first)}${any(A.second)}${10 + Math.floor(Math.random() * 90)}`;

const go = () => router.replace(nextSetup('/home'));
const errorText = (e: unknown) => {
  const key = e instanceof ApiError ? e.error : 'other';
  return key in A.errors ? A.errors[key as keyof typeof A.errors] : A.errors.other;
};

export default function Account() {
  const { have } = useLocalSearchParams<{ have?: string }>();
  const [signingIn, setSigningIn] = useState(have === '1');
  // The password is shown once, straight after she makes the account.
  const [made, setMade] = useState<{ username: string; password: string }>();
  const account = useOnline((st) => st.account);

  if (!WEB_ACCOUNTS) return <Redirect href="/" />;
  if (made)
    return (
      <Screen
        bottom={
          <BottomBar>
            <PrimaryButton label={A.keptIt} icon="check" onPress={go} />
          </BottomBar>
        }>
        <TopBar label={A.top} home={false} />
        <Title sub={A.savedSub}>{A.savedTitle}</Title>
        <PasswordCard {...made} />
      </Screen>
    );
  if (account) return <Redirect href={nextSetup('/home')} />;
  return signingIn ? <SignIn onNew={() => setSigningIn(false)} /> : <SignUp onMade={setMade} onHave={() => setSigningIn(true)} />;
}

function Label({ text, children }: { text: string; children: ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>{text}</Text>
      {children}
    </View>
  );
}

function Problem({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: 18, backgroundColor: colors.coralBg }}>
      <Icon name="help" size={22} color={colors.coralText} />
      <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 21, color: colors.ink }}>{text}</Text>
    </View>
  );
}

/** Runs one request at a time. `cut`: the service could not be reached, so she may go on without an account. */
function useSend() {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string>();
  const [cut, setCut] = useState(false);
  const send = async (work: () => Promise<void>) => {
    if (busy) return;
    setBusy(true);
    setProblem(undefined);
    try {
      await work();
    } catch (e) {
      setProblem(errorText(e));
      setCut(errorText(e) === A.errors.other);
    }
    setBusy(false);
  };
  return { busy, problem, cut, send };
}

function Without() {
  return (
    <TextButton
      label={A.without}
      onPress={() => {
        useOnline.setState({ withoutAccount: true });
        go();
      }}
    />
  );
}

function SignUp({ onMade, onHave }: { onMade: (m: { username: string; password: string }) => void; onHave: () => void }) {
  const [name, setName] = useState(suggest);
  const { busy, problem, cut, send } = useSend();
  const make = () =>
    send(async () => {
      const username = name.trim().toLowerCase();
      onMade({ username, password: await signUp(username) });
    });
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={busy ? A.working : A.make} icon="arrow" onPress={make} disabled={busy || !name.trim()} />
          {cut ? <Without /> : <TextButton label={A.have} color={colors.plum} underline onPress={onHave} />}
        </BottomBar>
      }>
      <TopBar label={A.top} home={false} onBack={() => router.replace('/welcome')} />
      <Title sub={A.sub}>{A.title}</Title>
      <Label text={A.username}>
        <Field accessibilityLabel={A.username} value={name} onChangeText={setName} maxLength={20} autoCapitalize="none" autoComplete="off" onSubmitEditing={make} />
      </Label>
      <SecondaryButton label={A.another} icon="refresh" onPress={() => setName(suggest())} />
      <PrivateNote text={A.rule} />
      <Problem text={problem} />
    </Screen>
  );
}

function SignIn({ onNew }: { onNew: () => void }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const { busy, problem, cut, send } = useSend();
  const enter = () =>
    send(async () => {
      await signIn(name, password);
      go();
    });
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={busy ? A.working : A.signIn} icon="arrow" onPress={enter} disabled={busy || !name.trim() || !password.trim()} />
          {cut ? <Without /> : <TextButton label={A.newOne} color={colors.plum} underline onPress={onNew} />}
        </BottomBar>
      }>
      <TopBar label={A.top} home={false} onBack={() => router.replace('/welcome')} />
      <Title sub={A.inSub}>{A.inTitle}</Title>
      <Label text={A.username}>
        <Field accessibilityLabel={A.username} value={name} onChangeText={setName} autoCapitalize="none" autoComplete="username" />
      </Label>
      <Label text={A.password}>
        {/* Not hidden: the app made this password, and seeing the words makes typing easier. */}
        <Field accessibilityLabel={A.password} value={password} onChangeText={setPassword} autoCapitalize="none" autoComplete="off" onSubmitEditing={enter} />
      </Label>
      <Problem text={problem} />
      <PrivateNote text={A.comesBack} />
      <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.muted }}>{A.forgot}</Text>
    </Screen>
  );
}
