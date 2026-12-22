// Style A design tokens. Source: design/style-a.md and design/source/proto_lib.py.

export const colors = {
  bg: '#FBF0F3',
  plum: '#5B2A6E',
  plumSoft: '#6E3A82', // circle inside plum video cards
  coral: '#D04530',
  coralText: '#A33A22',
  coralBg: '#FFE1D9',
  coralRing: '#FFD3C9', // ring around the record button
  accent: '#FF8A70',
  accentBg: '#FFF4F0', // selected card background
  ink: '#3A1F47',
  muted: '#6E4A7A',
  blob: '#F6DDE5',
  track: '#E8D3DE',
  chipDim: '#F3E6EE', // icon circle on locked/inactive items
  dashed: '#C9A9D6', // dashed borders, empty tick boxes
  inputBorder: '#E3CDE9',
  success: '#2F7A55', // "Watched" text
  successFill: '#3E9B6E', // ticks and done circles
  successBg: '#E3F3EA',
  successRing: '#D3EDDF',
  successText: '#23603F',
  gold: '#FFC65C',
  white: '#FFFFFF',
  logoHead: '#E4573F',
} as const;

// Soft tinted pairs used for icon circles and avatars: [background, icon colour].
export const tints = {
  coral: ['#FFE1D9', '#A33A22'],
  amber: ['#FDE7C8', '#9A5200'],
  lilac: ['#E7DDF4', '#5B2A6E'],
  mint: ['#DDF0E5', '#2F7A55'],
  yellow: ['#FFF1C2', '#8A6100'],
  pink: ['#F6DDE5', '#9C2F55'],
} as const;

export type Tint = keyof typeof tints;

// Nunito font family names, as loaded in app/_layout.tsx.
export const fonts = {
  600: 'Nunito_600SemiBold',
  700: 'Nunito_700Bold',
  800: 'Nunito_800ExtraBold',
  900: 'Nunito_900Black',
} as const;

export const type = {
  title: { fontFamily: fonts[900], fontSize: 26, lineHeight: 32, color: colors.plum },
  subtitle: { fontFamily: fonts[700], fontSize: 16, lineHeight: 23, color: colors.muted },
  body: { fontFamily: fonts[700], fontSize: 16, lineHeight: 23, color: colors.ink },
  label: { fontFamily: fonts[800], fontSize: 15, color: colors.ink },
  small: { fontFamily: fonts[800], fontSize: 13, color: colors.muted },
  eyebrow: { fontFamily: fonts[900], fontSize: 13, letterSpacing: 0.8, color: colors.coralText },
} as const;

export const radius = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
  pill: 999,
} as const;

export const space = {
  screenTop: 16,
  screenX: 20,
  gap: 18,
} as const;

// React Native 0.76+ supports CSS box-shadow strings on iOS, Android and web.
export const shadow = {
  card: { boxShadow: '0 4px 14px rgba(91,42,110,0.08)' },
  button: { boxShadow: '0 8px 18px rgba(91,42,110,0.25)' },
  hero: { boxShadow: '0 10px 24px rgba(91,42,110,0.25)' },
  coral: { boxShadow: '0 8px 18px rgba(208,69,48,0.35)' },
  tile: { boxShadow: '0 4px 10px rgba(91,42,110,0.12)' },
} as const;

export const MIN_TOUCH = 44;
