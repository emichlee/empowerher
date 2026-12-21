import { createContext, ReactNode, useContext, useState } from 'react';
import { ScrollView, StyleProp, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, space } from '@/theme';

// Decorative pink circles behind the content (BLOB and BLOB2 in the prototype).
export function Blobs({ second = false }: { second?: boolean }) {
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, overflow: 'hidden' }}>
      <View style={{ position: 'absolute', left: -70, top: -90, width: 260, height: 260, borderRadius: 130, backgroundColor: colors.blob }} />
      {second && (
        <View
          style={{ position: 'absolute', right: -90, bottom: 120, width: 240, height: 240, borderRadius: 120, backgroundColor: colors.blob }}
        />
      )}
    </View>
  );
}

// Bottom bar pinned to the bottom: padding 12/20/26, on the bg colour.
export function BottomBar({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        paddingTop: 12,
        paddingHorizontal: space.screenX,
        paddingBottom: Math.max(26, insets.bottom + 10),
        backgroundColor: colors.bg,
        gap: 10,
      }}>
      {children}
    </View>
  );
}

type ScreenProps = {
  children: ReactNode;
  /** Pinned bottom content, usually a <BottomBar>. */
  bottom?: ReactNode;
  /** Absolutely positioned decoration (blobs, confetti) behind the content. */
  background?: ReactNode;
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
};

// Every screen: bg colour, decoration, safe-area top, padded column with 18px gaps, optional pinned bottom.
/** Lets a drag (cards in 1.2, board items in 1.3) stop the screen scrolling while a finger is down. */
const ScrollLock = createContext<(locked: boolean) => void>(() => {});
export const useScrollLock = () => useContext(ScrollLock);

export function Screen({ children, bottom, background = <Blobs />, scroll = true, contentStyle }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const [locked, setLocked] = useState(false);
  const content = [
    { paddingTop: insets.top + space.screenTop, paddingHorizontal: space.screenX, paddingBottom: 24, gap: space.gap },
    contentStyle,
  ];
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {background}
      {scroll ? (
        <ScrollLock.Provider value={setLocked}>
          <ScrollView style={{ flex: 1 }} contentContainerStyle={content} keyboardShouldPersistTaps="handled" scrollEnabled={!locked}>
            {children}
          </ScrollView>
        </ScrollLock.Provider>
      ) : (
        <View style={[{ flex: 1 }, content]}>{children}</View>
      )}
      {bottom}
    </View>
  );
}
