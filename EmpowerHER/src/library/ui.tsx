import { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Icon, IconCircle, IconName, tap } from '@/components';
import { LinkRow } from '@/lessons/m2/ui';
import { s } from '@/strings';
import { colors, fonts, shadow, Tint, tints } from '@/theme';

// Building blocks for Library, Examples and About CSB (design/source/proto_screens_library.py).

/** A small heading inside a page. */
export function Head({ children, color = colors.plum }: { children: string; color?: string }) {
  return (
    <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 18, lineHeight: 24, color }}>
      {children}
    </Text>
  );
}

/** "HER PLAN": a small coral label. */
export function CapLabel({ children }: { children: string }) {
  return (
    <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 14, lineHeight: 20, letterSpacing: 0.84, color: colors.coralText }}>
      {children}
    </Text>
  );
}

/** One icon with one short sentence. Not a button. */
export function Line({ icon, text, sub, before, tint = 'lilac', bg, color, size = 36 }: { icon: IconName; text: string; sub?: string; before?: string; tint?: Tint; bg?: string; color?: string; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <IconCircle icon={icon} tint={tint} bg={bg} color={color} size={size} iconSize={Math.round(size / 2)} />
      <View style={{ flex: 1, gap: 1 }}>
        {before ? <Text style={small}>{before}</Text> : null}
        <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 21, color: colors.ink }}>{text}</Text>
        {sub ? <Text style={small}>{sub}</Text> : null}
      </View>
    </View>
  );
}

const small = { fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted } as const;

/** A white row that opens something in the app. (LinkRow is for links that leave the app.) */
export function GoRow({ icon, text, sub, tint = 'lilac', onPress, expanded }: { icon: IconName; text: string; sub?: string; tint?: Tint; onPress: () => void; expanded?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={sub ? `${text}. ${sub}` : text}
      aria-expanded={expanded}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [
        { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 6, paddingLeft: 10, paddingRight: 16, borderRadius: 20, backgroundColor: colors.white, opacity: pressed ? 0.9 : 1 },
        shadow.card,
      ]}>
      <IconCircle icon={icon} tint={tint} size={40} iconSize={20} />
      <View style={{ flex: 1, gap: 1 }}>
        <Text style={{ fontFamily: fonts[900], fontSize: 16, lineHeight: 21, color: colors.ink }}>{text}</Text>
        {sub ? <Text style={{ fontFamily: fonts[700], fontSize: 13, lineHeight: 18, color: colors.muted }}>{sub}</Text> : null}
      </View>
      <View style={expanded && { transform: [{ rotate: '90deg' }] }}>
        <Icon name="arrow" size={20} color={colors.coral} />
      </View>
    </Pressable>
  );
}

/** "OFFICIAL HELP": the links that leave the app, always last on a guide. */
export function OfficialHelp({ children, sub = s.library.officialSub }: { children: ReactNode; sub?: string }) {
  return (
    <View style={{ gap: 8 }}>
      <View>
        <CapLabel>{s.library.official}</CapLabel>
        <Text style={small}>{sub}</Text>
      </View>
      {children}
    </View>
  );
}

export function HelpLink({ title, sub, url }: { title: string; sub: string; url: string }) {
  return <LinkRow icon="book" title={title} sub={sub} url={url} dot={[tints.yellow[0], tints.yellow[1]]} />;
}

/** Green note: the good news. */
export function GreenNote({ text }: { text: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.successBg }}>
      <Icon name="check" size={20} strokeWidth={3} color={colors.successText} />
      <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.successText }}>{text}</Text>
    </View>
  );
}
