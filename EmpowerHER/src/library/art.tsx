import { View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { Jar } from '@/lessons/m2/l23';
import type { ExampleId } from '@/data/examples';
import { colors, tints } from '@/theme';

// Small pictures of what each woman sells (design/source/proto_screens_library.py).

/** A shirt with a zip and stitches, for Salma's Repairs. */
function Shirt({ w }: { w: number }) {
  return (
    <Svg width={w} height={w} viewBox="0 0 64 64">
      <Path d="M22 10l-14 8 6 12 6-3v27h24V27l6 3 6-12-14-8c-2 5-18 5-20 0z" fill="#8C6BB1" />
      <Path d="M22 10c2 5 18 5 20 0l-3-1c-3 3-11 3-14 0z" fill={colors.plum} />
      <Path d="M32 15v39" stroke={colors.white} strokeWidth={3} strokeDasharray="3 2.5" />
      <Rect x={29.5} y={28} width={5} height={8} rx={2} fill="#FFC65C" />
      <Path d="M23 48h6M36 48h5" stroke="#FFC65C" strokeWidth={2.4} strokeLinecap="round" strokeDasharray="2.5 2.5" />
    </Svg>
  );
}

/** A handmade card with a flower, for Hana's Cards. */
function FlowerCard({ w }: { w: number }) {
  return (
    <Svg width={w} height={w} viewBox="0 0 64 64">
      <Rect x={8} y={12} width={34} height={44} rx={4} fill="#F0B24A" transform="rotate(-8 25 34)" />
      <Rect x={17} y={8} width={38} height={48} rx={4} fill={colors.white} stroke="#E3CDE9" strokeWidth={2} />
      {[[36, 18], [44, 24], [41, 33], [31, 33], [28, 24]].map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={6} fill="#E4738F" />
      ))}
      <Circle cx={36} cy={26} r={5} fill="#FFC65C" />
      <Path d="M26 45h20M30 50h12" stroke={colors.plum} strokeWidth={2.8} strokeLinecap="round" />
    </Svg>
  );
}

const BG: Record<ExampleId, string> = { mariam: colors.coralBg, salma: tints.lilac[0], hana: tints.amber[0] };

/** A picture tile: 92 on the Examples page, 64 on one example. */
export function ExampleArt({ id, size }: { id: ExampleId; size: number }) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{ width: size, height: size, flexShrink: 0, borderRadius: Math.round(size * 0.24) + (size < 80 ? 5 : 0), backgroundColor: BG[id], alignItems: 'center', justifyContent: 'center' }}>
      {id === 'mariam' ? <Jar w={Math.round(size * 0.63)} /> : id === 'salma' ? <Shirt w={Math.round(size * 0.76)} /> : <FlowerCard w={Math.round(size * 0.76)} />}
    </View>
  );
}
