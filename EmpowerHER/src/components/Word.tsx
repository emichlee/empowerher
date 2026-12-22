import { createContext, useContext } from 'react';
import { Platform, StyleProp, Text, TextStyle } from 'react-native';
import { create } from 'zustand';

import { s } from '@/strings';
import { colors } from '@/theme';

// Word help (curriculum.md section 1): new or hard words have a coral dotted line.
// Tap or press and hold one to open its card (WordHelpHost). The words and meanings are in s.glossary.
// In any string, write [[text|key]] (or [[key]] when the text is the key) to mark a word.

export type GlossaryKey = keyof typeof s.glossary;

const MARK = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;

const isKey = (k: string): k is GlossaryKey => k in s.glossary;

/** The text without the [[ ]] marks, for screen readers and copying. */
export const plain = (str: string) => str.replace(MARK, '$1');

export const hasWords = (str: string) => str.includes('[[');

type Part = string | { text: string; key: GlossaryKey };

export function parseWords(str: string): Part[] {
  const parts: Part[] = [];
  let at = 0;
  for (const m of str.matchAll(MARK)) {
    if (m.index > at) parts.push(str.slice(at, m.index));
    const key = m[2] ?? m[1];
    parts.push(isKey(key) ? { text: m[1], key } : m[1]);
    at = m.index + m[0].length;
  }
  if (at < str.length) parts.push(str.slice(at));
  return parts;
}

/** Which word card is open. Not saved. */
export const useWordHelp = create<{ open?: GlossaryKey; show: (k: GlossaryKey) => void; close: () => void }>()((set) => ({
  open: undefined,
  show: (k) => set({ open: k }),
  close: () => set({ open: undefined }),
}));

// A word inside a button: the tap opens the word card, so the button must not also act on it.
let lastWordTap = 0;
export const wordJustTapped = () => Date.now() - lastWordTap < 600;

const dotted: TextStyle = {
  textDecorationLine: 'underline',
  textDecorationStyle: 'dotted',
  textDecorationColor: colors.coral,
  // Web only: a thicker, lower line like the design (React Native ignores these on phones).
  ...(Platform.OS === 'web' && ({ textDecorationThickness: 2.5, textUnderlineOffset: 4 } as TextStyle)),
};

/** True inside a button. A word there gets no button role of its own (no button inside a button on web); the button reads the plain label. */
export const InButton = createContext(false);

export function Word({ text, k }: { text: string; k: GlossaryKey }) {
  const inButton = useContext(InButton);
  const open = () => {
    lastWordTap = Date.now();
    useWordHelp.getState().show(k);
  };
  return (
    <Text
      accessibilityRole={inButton ? undefined : 'button'}
      accessibilityLabel={inButton ? undefined : s.wordHelp.open(text)}
      accessibilityHint={inButton ? undefined : s.wordHelp.tip}
      onPress={open}
      onLongPress={open}
      suppressHighlighting
      style={dotted}>
      {text}
    </Text>
  );
}

/** Text that may hold [[word]] marks. inButton: the text is a button's label. */
export function Words({ children, style, numberOfLines, inButton }: { children: string; style?: StyleProp<TextStyle>; numberOfLines?: number; inButton?: boolean }) {
  if (!hasWords(children)) {
    return (
      <Text style={style} numberOfLines={numberOfLines}>
        {children}
      </Text>
    );
  }
  const text = (
    <Text style={style} numberOfLines={numberOfLines}>
      {parseWords(children).map((p, i) => (typeof p === 'string' ? p : <Word key={i} text={p.text} k={p.key} />))}
    </Text>
  );
  return inButton ? <InButton.Provider value>{text}</InButton.Provider> : text;
}
