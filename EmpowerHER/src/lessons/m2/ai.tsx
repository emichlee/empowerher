import { useState } from 'react';
import { Text, View } from 'react-native';

import { IconName, PrimaryButton, Sheet } from '@/components';
import { s } from '@/strings';
import { colors, fonts } from '@/theme';

import { LINKS } from './links';
import { CopyButton, Dot, openLink, WhiteCard, YELLOW_BG, YELLOW_CARD, YELLOW_ICON } from './ui';

// The AI warnings, shared by lesson 2.3 and the Library (CLAUDE.md, "AI image apps").
// ChatGPT and Gemini are only ever opened from BeforeYouGo, so she always sees the warnings first.

export type AIApp = 'chatgpt' | 'gemini';

export function AIRules({ title }: { title?: string }) {
  return (
    <WhiteCard style={{ backgroundColor: YELLOW_CARD, gap: 8 }}>
      {title && (
        <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 18, lineHeight: 24, color: colors.plum }}>
          {title}
        </Text>
      )}
      {s.m2.ai.rules.map(([icon, t]) => (
        <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Dot icon={icon as IconName} bg={YELLOW_BG} color={YELLOW_ICON} size={title ? 36 : 32} iconSize={title ? 18 : 16} />
          <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: title ? 16 : 14, lineHeight: title ? 21 : 19, color: colors.ink }}>{t}</Text>
        </View>
      ))}
    </WhiteCard>
  );
}

/** Before she leaves the app: the warnings again, then open the AI app. The app sends nothing. */
export function BeforeYouGo({ going, onClose, prompt }: { going: AIApp | null; onClose: () => void; prompt?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <Sheet visible={!!going} onClose={onClose} title={s.m2.ai.before}>
      <AIRules />
      {prompt && <CopyButton text={prompt} />}
      <PrimaryButton
        label={going ? s.m2.ai.open(s.m2.ai[going]) : ''}
        icon="link"
        grow={false}
        onPress={async () => {
          if (!going) return;
          const ok = await openLink(LINKS[going]);
          setFailed(!ok);
          if (ok) onClose();
        }}
      />
      {failed && <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.coralText, textAlign: 'center' }}>{s.m2.linkFailed}</Text>}
    </Sheet>
  );
}
