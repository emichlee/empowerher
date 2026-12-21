import Svg, { Circle, Path } from 'react-native-svg';

import { s } from '@/strings';
import { colors } from '@/theme';

// The 5 feel faces from design/style-a.md. Level 0 = "Not yet" … 4 = "Very good".
export type FaceLevel = 0 | 1 | 2 | 3 | 4;
export const FACE_LEVELS: FaceLevel[] = [0, 1, 2, 3, 4];

const FILL = ['#E4D6EA', '#F1D5E2', '#FFE1D9', '#FFCBB0', '#FFB38A'];
const MOUTH = [
  'M16 34 Q24 27 32 34',
  'M16 33 Q24 30 32 33',
  'M17 31 L31 31',
  'M16 29 Q24 35 32 29',
  'M15 28 Q24 39 33 28',
];

export function Face({ level, size = 48 }: { level: FaceLevel; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" accessibilityLabel={s.faces[level]}>
      <Circle cx={24} cy={24} r={22} fill={FILL[level]} />
      <Circle cx={17} cy={20} r={2.6} fill={colors.ink} />
      <Circle cx={31} cy={20} r={2.6} fill={colors.ink} />
      <Path d={MOUTH[level]} fill="none" stroke={colors.ink} strokeWidth={2.6} strokeLinecap="round" />
    </Svg>
  );
}
