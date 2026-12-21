import { ComponentRef, useEffect, useRef, useState } from 'react';
import { PanResponder, Pressable, Text, View } from 'react-native';

import { s } from '@/strings';
import { colors, fonts } from '@/theme';

import { tap } from './Buttons';
import { Face, FACE_LEVELS, FaceLevel } from './Face';

// 1.6 confidence meter: 5 faces above a slider that snaps to 5 steps. Tap a face or slide.
export function FaceSlider({ value, onChange }: { value: FaceLevel | null; onChange: (v: FaceLevel) => void }) {
  const track = useRef<ComponentRef<typeof View>>(null);
  const box = useRef({ x: 0, w: 1 });
  const last = useRef<FaceLevel | null>(value);
  const changeRef = useRef(onChange);
  useEffect(() => {
    last.current = value;
    changeRef.current = onChange;
  });

  const pick = (pageX: number) => {
    const { x, w } = box.current;
    const ratio = Math.min(1, Math.max(0, (pageX - x) / w));
    const level = Math.round(ratio * 4) as FaceLevel;
    if (level !== last.current) {
      tap();
      last.current = level;
      changeRef.current(level);
    }
  };

  // Created once; its handlers only read refs when touched, never during render.
  // eslint-disable-next-line react-hooks/refs
  const [pan] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        const pageX = e.nativeEvent.pageX;
        track.current?.measureInWindow((x, _y, w) => {
          box.current = { x, w: Math.max(1, w) };
          pick(pageX);
        });
      },
      onPanResponderMove: (e) => pick(e.nativeEvent.pageX),
    }),
  );

  const pct = value === null ? 50 : value * 25;

  return (
    <View style={{ gap: 14, paddingTop: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {FACE_LEVELS.map((l) => {
          const on = value === l;
          return (
            <Pressable
              key={l}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={s.faces[l]}
              onPress={() => {
                tap();
                onChange(l);
              }}
              style={{ flex: 1, alignItems: 'center', minHeight: 60, justifyContent: 'center' }}>
              <View style={{ opacity: on ? 1 : 0.55, transform: [{ scale: on ? 1.25 : 1 }] }}>
                <Face level={l} size={48} />
              </View>
            </Pressable>
          );
        })}
      </View>

      <View
        ref={track}
        {...pan.panHandlers}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={s.meter.slider}
        accessibilityValue={{ text: value === null ? undefined : s.faces[value] }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => {
          const cur = value ?? 2;
          const nextV = (e.nativeEvent.actionName === 'increment' ? Math.min(4, cur + 1) : Math.max(0, cur - 1)) as FaceLevel;
          onChange(nextV);
        }}
        style={{ height: 44, justifyContent: 'center', marginHorizontal: 18 }}>
        <View style={{ height: 12, borderRadius: 999, backgroundColor: '#EBD3E0' }} />
        {value !== null && (
          <View style={{ position: 'absolute', left: 0, width: `${pct}%`, height: 12, borderRadius: 999, backgroundColor: colors.accent }} />
        )}
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: `${pct}%`,
            marginLeft: -18,
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: colors.white,
            borderWidth: 4,
            borderColor: colors.plum,
            opacity: value === null ? 0.5 : 1,
            boxShadow: '0 4px 10px rgba(91,42,110,0.2)',
          }}
        />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.muted }}>{s.meter.low}</Text>
        <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.muted }}>{s.meter.high}</Text>
      </View>
    </View>
  );
}
