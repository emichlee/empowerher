import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { s } from '@/strings';
import { colors, fonts, shadow } from '@/theme';

import { SecondaryButton } from './Buttons';

const A = s.account;

/** Her username and password, big enough to read in a screenshot (also used in Settings). */
export function PasswordCard({ username, password }: { username: string; password: string }) {
  const [copied, setCopied] = useState(false);
  const row = (label: string, value: string) => (
    <View style={{ gap: 2 }}>
      <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.muted }}>{label}</Text>
      <Text selectable style={{ fontFamily: fonts[900], fontSize: 24, lineHeight: 32, color: colors.plum }}>
        {value}
      </Text>
    </View>
  );
  const copy = async () => {
    try {
      await Clipboard.setStringAsync(A.copyText(username, password));
      setCopied(true);
    } catch {
      // She can still take a screenshot.
    }
  };
  return (
    <View style={[{ gap: 16, padding: 20, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
      {row(A.username, username)}
      {row(A.password, password)}
      <SecondaryButton label={copied ? A.copied : A.copy} icon={copied ? 'check' : 'copy'} onPress={copy} />
    </View>
  );
}
