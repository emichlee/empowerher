import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

// Stroke icons from design/style-a.md (24×24, stroke 2.2, round caps, no fill).
type Shape =
  | ['p', string]
  | ['pf', string] // filled path
  | ['c', number, number, number]
  | ['r', number, number, number, number, number]
  | ['e', number, number, number, number];

const ICONS = {
  speaker: [['p', 'M4 9v6h4l5 4V5L8 9H4z'], ['p', 'M16 9a3 3 0 0 1 0 6'], ['p', 'M18.5 6.5a7 7 0 0 1 0 11']],
  play: [['pf', 'M8 5v14l11-7z']],
  pause: [['p', 'M8 5v14M16 5v14']],
  lock: [['r', 5, 11, 14, 10, 2], ['p', 'M8 11V8a4 4 0 0 1 8 0v3']],
  check: [['p', 'M5 12l5 5L19 7']],
  gear: [['c', 12, 12, 3], ['p', 'M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1']],
  home: [['p', 'M3 11l9-8 9 8'], ['p', 'M5 10v10h14V10']],
  grid: [['r', 3, 3, 7, 7, 1.5], ['r', 14, 3, 7, 7, 1.5], ['r', 3, 14, 7, 7, 1.5], ['r', 14, 14, 7, 7, 1.5]],
  bag: [['r', 3, 7, 18, 13, 2], ['p', 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2']],
  book: [['p', 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z'], ['p', 'M4 19V5']],
  bulb: [['p', 'M9 18h6M10 21h4'], ['p', 'M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z']],
  heart: [['p', 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z']],
  star: [['p', 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z']],
  phone: [['r', 7, 2, 10, 20, 2], ['p', 'M11 18h2']],
  coins: [['e', 12, 6, 7, 3], ['p', 'M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6'], ['p', 'M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6']],
  shop: [['p', 'M3 9l2-5h14l2 5'], ['p', 'M4 9v11h16V9'], ['p', 'M9 20v-6h6v6']],
  arrow: [['p', 'M5 12h14M13 6l6 6-6 6']],
  back: [['p', 'M15 5l-7 7 7 7']],
  pot: [['p', 'M4 10h16v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z'], ['p', 'M2 10h20'], ['p', 'M9 6c0-1 1-1 1-2M14 6c0-1 1-1 1-2']],
  scissors: [['c', 6, 6, 3], ['c', 6, 18, 3], ['p', 'M8.1 8.1L20 20M8.1 15.9L20 4']],
  child: [['c', 12, 5, 2.5], ['p', 'M12 8v7M7 11h10M9 21l3-6 3 6']],
  pencil: [['p', 'M4 20h4L19 9l-4-4L4 16z'], ['p', 'M13 7l4 4']],
  list: [['p', 'M9 6h11M9 12h11M9 18h11'], ['c', 4.5, 6, 1], ['c', 4.5, 12, 1], ['c', 4.5, 18, 1]],
  wrench: [['p', 'M14.5 5.5a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9'], ['p', 'M14.5 5.5L17 3l4 4-2.5 2.5']],
  chat: [['p', 'M4 5h16v11H9l-5 4z']],
  plus: [['p', 'M12 5v14M5 12h14']],
  mic: [['r', 9, 3, 6, 11, 3], ['p', 'M5 11a7 7 0 0 0 14 0M12 18v3']],
  camera: [['p', 'M4 8h3l2-3h6l2 3h3v11H4z'], ['c', 12, 13, 3.5]],
  image: [['r', 3, 4, 18, 16, 2], ['c', 9, 10, 2], ['p', 'M21 16l-5-5-9 9']],
  type: [['p', 'M5 7V4h14v3M12 4v16M9 20h6']],
  trash: [['p', 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13']],
  users: [['c', 9, 8, 3], ['p', 'M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6'], ['c', 17, 9, 2.5], ['p', 'M16 14c3 0 5 2.2 5 5']],
  globe: [['c', 12, 12, 9], ['p', 'M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18']],
  refresh: [['p', 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5']],
  moon: [['p', 'M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z']],
  leaf: [['p', 'M5 19c0-8 6-14 15-14 0 9-6 15-14 15'], ['p', 'M5 19l8-8']],
  sun: [['c', 12, 12, 4], ['p', 'M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5']],
  flower: [['c', 12, 12, 2.5], ['c', 12, 6, 3], ['c', 12, 18, 3], ['c', 6, 12, 3], ['c', 18, 12, 3]],
  school: [['p', 'M2 9l10-5 10 5-10 5z'], ['p', 'M6 11v5c3 2 9 2 12 0v-5']],
  medal: [['c', 12, 14, 6], ['p', 'M8 3l2 5M16 3l-2 5']],
  x: [['p', 'M6 6l12 12M18 6L6 18']],
  bot: [['r', 4, 8, 16, 12, 3], ['p', 'M12 4v4'], ['c', 9, 14, 1], ['c', 15, 14, 1]],
  hand: [['p', 'M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2.5-4.5a1.5 1.5 0 0 1 2.6-1.5L8 14']],
  // Added for the 4-lesson Module 1 (design/source/proto_screens_v2.py).
  help: [['c', 12, 12, 9], ['p', 'M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7'], ['p', 'M12 17h.01']],
  sunset: [['p', 'M3 18h18'], ['p', 'M7 18a5 5 0 0 1 10 0'], ['p', 'M12 7v3M5.6 10.6l1.4 1.4M18.4 10.6L17 12']],
  logout: [['p', 'M10 4H5v16h5'], ['p', 'M14 8l4 4-4 4M18 12H9']],
  clock: [['c', 12, 12, 9], ['p', 'M12 7v5l3 2']],
  eye: [['p', 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z'], ['c', 12, 12, 2.5]],
  smile: [['c', 12, 12, 9], ['p', 'M8.5 14a4 4 0 0 0 7 0'], ['p', 'M9 9.5h.01M15 9.5h.01']],
  person: [['c', 12, 4.5, 2.5], ['p', 'M12 8v7M7 10.5l5-1.5 5 1.5M9 21l3-6 3 6']],
  shield: [['p', 'M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6z']],
  pausec: [['c', 12, 12, 9], ['p', 'M10 9v6M14 9v6']],
  skip: [['p', 'M5 6l8 6-8 6z'], ['p', 'M17 6v12']],
  // Module 2 (design/source/proto_screens_m2.py)
  link: [['p', 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1'], ['p', 'M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1']],
  copy: [['r', 9, 9, 11, 11, 2], ['p', 'M5 15V5a1 1 0 0 1 1-1h10']],
  pin: [['p', 'M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z'], ['c', 12, 9, 2.5]],
  sparkle: [['p', 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z'], ['p', 'M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z']],
  flash: [['p', 'M13 2L4 14h7l-1 8 9-12h-7z']],
  window: [['r', 4, 3, 16, 18, 1.5], ['p', 'M12 3v18M4 12h16']],
  warn: [['p', 'M12 3l10 18H2z'], ['p', 'M12 10v5M12 18h.01']],
  sim: [['p', 'M7 3h7l4 4v14H7z'], ['r', 10, 11, 5, 6, 1]],
  screen: [['r', 6, 2, 12, 20, 2], ['p', 'M9 7h6v6H9z']],
  share: [['p', 'M12 15V3'], ['p', 'M7 8l5-5 5 5'], ['p', 'M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6']],
  download: [['p', 'M12 3v12'], ['p', 'M7 10l5 5 5-5'], ['p', 'M5 21h14']],
  // Module 3 (design/source/proto_screens_m3.py)
  wallet: [['p', 'M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1z'], ['p', 'M4 7l11-3v3'], ['c', 16, 13.5, 1.2]],
  qr: [['r', 4, 4, 6, 6, 1], ['r', 14, 4, 6, 6, 1], ['r', 4, 14, 6, 6, 1], ['p', 'M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2']],
  send: [['p', 'M4 12l16-8-6 16-3-6z'], ['p', 'M11 14l9-10']],
  rain: [['p', 'M7 15a5 5 0 1 1 9.7-2A3.5 3.5 0 1 1 17 15z'], ['p', 'M8 19l-1 2M12 19l-1 2M16 19l-1 2']],
  calendar: [['r', 4, 5, 16, 16, 2], ['p', 'M4 10h16M9 3v4M15 3v4']],
  tag: [['p', 'M3 12V4h8l10 10-8 8z'], ['c', 7.5, 8.5, 1.5]],
  minus: [['p', 'M5 12h14']],
  receipt: [['p', 'M6 3h12v18l-3-2-3 2-3-2-3 2z'], ['p', 'M9 8h6M9 12h6']],
  jar: [['p', 'M8 3h8v3H8z'], ['p', 'M7 6h10a1 1 0 0 1 1 1v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a1 1 0 0 1 1-1z'], ['p', 'M9 12h6']],
  flame: [['p', 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 2 3 4']],
  bus: [['r', 4, 4, 16, 13, 2], ['p', 'M4 11h16'], ['c', 8, 20, 1.5], ['c', 16, 20, 1.5]],
  box: [['p', 'M3 7l9-4 9 4v10l-9 4-9-4z'], ['p', 'M3 7l9 4 9-4M12 11v10']],
  pill: [['r', 3, 9, 18, 7, 3.5], ['p', 'M12 9v7']],
  scale: [['p', 'M12 4v16M6 20h12M4 8h16'], ['p', 'M4 8l-2 6h6zM20 8l-2 6h6z']],
  // Module 4 (design/source/proto_screens_m4.py)
  video: [['r', 3, 6, 13, 12, 2], ['p', 'M16 10l5-3v10l-5-3z']],
  flag: [['p', 'M5 21V4M5 4h11l-2 4 2 4H5']],
  rocket: [['p', 'M12 15l-3-3c1-5 4-8 9-9-1 5-4 8-9 9'], ['p', 'M9 12l-4 1 2-4 3-1M12 15l-1 4 4-2 1-3']],
  award: [['c', 12, 9, 6], ['p', 'M8.5 14L7 21l5-3 5 3-1.5-7']],
  trend: [['p', 'M3 17l6-6 4 4 8-8'], ['p', 'M15 7h6v6']],
  dots: [['c', 5, 12, 1], ['c', 12, 12, 1], ['c', 19, 12, 1]],
} satisfies Record<string, Shape[]>;

export type IconName = keyof typeof ICONS;

type Props = { name: IconName; size?: number; color: string; strokeWidth?: number };

export function Icon({ name, size = 22, color, strokeWidth = 2.2 }: Props) {
  const shapes: Shape[] = ICONS[name];
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      pointerEvents="none">
      {shapes.map((s, i) => {
        switch (s[0]) {
          case 'p':
            return <Path key={i} d={s[1]} />;
          case 'pf':
            return <Path key={i} d={s[1]} fill={color} />;
          case 'c':
            return <Circle key={i} cx={s[1]} cy={s[2]} r={s[3]} />;
          case 'r':
            return <Rect key={i} x={s[1]} y={s[2]} width={s[3]} height={s[4]} rx={s[5]} />;
          case 'e':
            return <Ellipse key={i} cx={s[1]} cy={s[2]} rx={s[3]} ry={s[4]} />;
        }
      })}
    </Svg>
  );
}
