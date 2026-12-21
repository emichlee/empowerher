import { View } from 'react-native';

import { colors } from '@/theme';

// Little coloured shapes behind celebration screens (lesson done, idea saved, badge).
export type ConfettiPiece = [number, number, string, number, 'r' | 'c'];

const CONFETTI: ConfettiPiece[] = [
  [40, 90, colors.accent, 20, 'r'],
  [320, 120, colors.gold, -15, 'c'],
  [22, 250, colors.plum, 35, 'r'],
  [362, 330, colors.successFill, 10, 'r'],
  [190, 70, colors.successFill, 0, 'c'],
  [352, 190, colors.accent, -30, 'r'],
  [30, 360, colors.gold, 45, 'r'],
  [260, 60, colors.plum, 60, 'c'],
];

export function Confetti({ pieces = CONFETTI, big = false }: { pieces?: ConfettiPiece[]; big?: boolean }) {
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}>
      {pieces.map(([x, y, c, r, sh], i) => {
        const [w, h] = sh === 'c' ? (big ? [14, 14] : [12, 12]) : big ? [10, 24] : [10, 22];
        return (
          <View
            key={i}
            style={{
              position: 'absolute',
              left: `${(x / 390) * 100}%`,
              top: y,
              width: w,
              height: h,
              borderRadius: sh === 'c' ? w / 2 : 3,
              backgroundColor: c,
              transform: [{ rotate: `${r}deg` }],
            }}
          />
        );
      })}
    </View>
  );
}

