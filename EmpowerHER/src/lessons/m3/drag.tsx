import { ComponentRef, createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { Animated, PanResponder, Platform, Pressable, StyleProp, View, ViewStyle } from 'react-native';

import { tap, useScrollLock } from '@/components';

// Drag a card onto a box (3.1 sorting game and practice family). Every box can also be tapped,
// so nobody has to drag (the same pattern as the vision board in 1.3).

type Rect = { x: number; y: number; w: number; h: number };
type Zones = { register: (id: string, view: ComponentRef<typeof View> | null) => void; measure: () => Promise<Record<string, Rect>>; hover: string | null; setHover: (id: string | null) => void };

const ZoneCtx = createContext<Zones | null>(null);

export function DropArea({ children }: { children: ReactNode }) {
  const views = useRef<Record<string, ComponentRef<typeof View> | null>>({});
  const [hover, setHover] = useState<string | null>(null);
  const [value] = useState<Omit<Zones, 'hover' | 'setHover'>>(() => ({
    register: (id, view) => {
      views.current[id] = view;
    },
    measure: () =>
      Promise.all(
        Object.entries(views.current).map(
          ([id, v]) =>
            new Promise<[string, Rect] | null>((resolve) => {
              if (!v) return resolve(null);
              v.measureInWindow((x, y, w, h) => resolve([id, { x, y, w, h }]));
            }),
        ),
      ).then((list) => Object.fromEntries(list.filter((e): e is [string, Rect] => !!e))),
  }));
  return <ZoneCtx.Provider value={{ ...value, hover, setHover }}>{children}</ZoneCtx.Provider>;
}

/** A box a card can be dropped on. Tapping it drops the current card too. */
export function DropZone({ id, label, onPress, style, children }: { id: string; label: string; onPress: () => void; style: (hover: boolean) => StyleProp<ViewStyle>; children: ReactNode }) {
  const ctx = useContext(ZoneCtx);
  return (
    <Pressable
      ref={(v) => ctx?.register(id, v)}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        tap();
        onPress();
      }}
      style={style(ctx?.hover === id)}>
      {children}
    </Pressable>
  );
}

const hit = (rects: Record<string, Rect>, x: number, y: number) => Object.entries(rects).find(([, r]) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)?.[0] ?? null;

/** A card she can drag onto a DropZone. */
export function DragCard({
  onDrop,
  onTap,
  label,
  children,
  style,
}: {
  onDrop: (zone: string) => void;
  /** A tap without dragging. */
  onTap?: () => void;
  label: string;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const ctx = useContext(ZoneCtx);
  const lock = useScrollLock();
  const [pos] = useState(() => new Animated.ValueXY());
  const [lifted, setLifted] = useState(false);
  const rects = useRef<Record<string, Rect>>({});
  // The handler below is created once, so it reads the latest values from a ref.
  const latest = useRef({ ctx, lock, onDrop, onTap });
  useEffect(() => {
    latest.current = { ctx, lock, onDrop, onTap };
  });

  // Created once; its handlers only read refs when touched, never during render.
  // eslint-disable-next-line react-hooks/refs
  const [pan] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dx) + Math.abs(g.dy) > 4,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => {
        setLifted(true);
        latest.current.lock(true);
        latest.current.ctx?.measure().then((r) => {
          rects.current = r;
        });
      },
      onPanResponderMove: (e, g) => {
        pos.setValue({ x: g.dx, y: g.dy });
        latest.current.ctx?.setHover(hit(rects.current, e.nativeEvent.pageX, e.nativeEvent.pageY));
      },
      onPanResponderRelease: (e, g) => {
        const L = latest.current;
        setLifted(false);
        L.lock(false);
        L.ctx?.setHover(null);
        if (Math.abs(g.dx) + Math.abs(g.dy) < 6) {
          pos.setValue({ x: 0, y: 0 });
          if (L.onTap) {
            tap();
            L.onTap();
          }
          return;
        }
        const zone = hit(rects.current, e.nativeEvent.pageX, e.nativeEvent.pageY);
        Animated.spring(pos, { toValue: { x: 0, y: 0 }, useNativeDriver: false, speed: 30 }).start();
        if (zone) {
          tap();
          L.onDrop(zone);
        }
      },
      onPanResponderTerminate: () => {
        setLifted(false);
        latest.current.lock(false);
        latest.current.ctx?.setHover(null);
        pos.setValue({ x: 0, y: 0 });
      },
    }),
  );

  return (
    <Animated.View
      {...pan.panHandlers}
      accessible
      accessibilityRole={onTap ? 'button' : undefined}
      accessibilityLabel={label}
      onAccessibilityTap={onTap}
      style={[
        style,
        {
          zIndex: lifted ? 100 : 1,
          transform: [...pos.getTranslateTransform(), { scale: lifted ? 1.06 : 1 }],
          ...(Platform.OS === 'web' && { cursor: lifted ? 'grabbing' : 'grab', touchAction: 'none', userSelect: 'none' }),
        },
      ]}>
      {children}
    </Animated.View>
  );
}
