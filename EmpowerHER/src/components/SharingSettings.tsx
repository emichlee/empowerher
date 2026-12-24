import { router } from 'expo-router';
import { useState } from 'react';
import { Switch, Text, View } from 'react-native';

import { ApiError, newPassword, ONLINE, useOnline, WEB_ACCOUNTS } from '@/online';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { IconCircle } from './Bits';
import { SecondaryButton } from './Buttons';
import { PasswordCard } from './PasswordCard';
import { Sheet } from './Sheet';

const card = [{ gap: 12, padding: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card];
const head = { fontFamily: fonts[900], fontSize: 17, color: colors.ink };
const small = { fontFamily: fonts[700], fontSize: 14, lineHeight: 20, color: colors.muted };

/** Settings: sharing on or off, the feedback form, and (web test version) her account. */
export function SharingSettings() {
  const share = useOnline((st) => st.share);
  const setShare = useOnline((st) => st.setShare);
  const account = useOnline((st) => st.account);
  const finished = useStore((st) => st.lessons['4.4'].done);
  const askFeedback = useOnline((st) => !st.feedbackSend);
  const [made, setMade] = useState<{ username: string; password: string }>();
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string>();
  if (!ONLINE) return null;

  const renew = async () => {
    if (!account) return;
    setBusy(true);
    setProblem(undefined);
    try {
      setMade({ username: account.username, password: await newPassword() });
    } catch (e) {
      setProblem(e instanceof ApiError && e.error === 'signed_out' ? s.account.errors.signed_out : s.account.errors.other);
    }
    setBusy(false);
  };

  return (
    <>
      <View style={[card, { flexDirection: 'row', alignItems: 'center' }]}>
        <IconCircle icon="heart" tint="coral" size={48} iconSize={24} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={head}>{s.settings.share}</Text>
          <Text style={small}>{share ? s.settings.shareOn : s.settings.shareOff}</Text>
        </View>
        <Switch
          accessibilityLabel={s.settings.share}
          value={!!share}
          onValueChange={setShare}
          trackColor={{ false: '#D9C3E0', true: colors.successFill }}
          thumbColor={colors.white}
          {...({ activeThumbColor: colors.white } as object)}
        />
      </View>

      {finished && askFeedback && <SecondaryButton label={s.feedback.open} icon="chat" onPress={() => router.push('/feedback')} />}

      {WEB_ACCOUNTS && (
        <View style={card}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <IconCircle icon="person" tint="yellow" size={48} iconSize={24} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={head}>{account ? `${s.settings.account}: ${account.username}` : s.settings.account}</Text>
              <Text style={small}>{s.settings.accountSub}</Text>
            </View>
          </View>
          {account ? (
            <SecondaryButton label={busy ? s.account.working : s.settings.newPassword} icon="refresh" disabled={busy} onPress={renew} />
          ) : (
            <SecondaryButton label={s.settings.signIn} icon="person" onPress={() => router.push('/account')} />
          )}
          {!!problem && <Text style={small}>{problem}</Text>}
        </View>
      )}

      <Sheet visible={!!made} onClose={() => setMade(undefined)} title={s.account.savedTitle} sub={s.account.savedSub}>
        {made && <PasswordCard {...made} />}
        <SecondaryButton label={s.account.keptIt} icon="check" onPress={() => setMade(undefined)} />
      </Sheet>
    </>
  );
}
