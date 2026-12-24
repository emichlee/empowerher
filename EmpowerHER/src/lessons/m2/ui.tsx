import * as Clipboard from 'expo-clipboard';
import * as ImagePicker from 'expo-image-picker';
import { ReactNode, useState } from 'react';
import { Linking, Platform, Pressable, Text, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';

import { Chip, Field, Icon, IconName, PrimaryButton, SecondaryButton, Sheet, SoonBubble, tap, TextButton, Words } from '@/components';
import { keepMedia } from '@/files';
import { s } from '@/strings';
import { colors, fonts, shadow } from '@/theme';

// Building blocks for Module 2 screens (design/source/proto_screens_m2.py).

export const YELLOW_BG = '#FFF1C2';
export const YELLOW_TEXT = '#5C4100';
export const YELLOW_ICON = '#7A5600';
export const YELLOW_CARD = '#FFFBEB';

/** Open a link outside the app (store page, official help, AI app, phone call). Nothing is sent from the app. */
export async function openLink(url: string): Promise<boolean> {
  try {
    if (Platform.OS === 'web' && url.startsWith('http')) {
      window.open(url, '_blank', 'noopener');
      return true;
    }
    await Linking.openURL(url);
    return true;
  } catch {
    return false;
  }
}

/** Copy words to the clipboard. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await Clipboard.setStringAsync(text);
    return true;
  } catch {
    return false;
  }
}

/** Take a photo or pick one from the gallery, and keep a copy in the app's own folder. */
export async function pickPhoto(from: 'camera' | 'library', square = true): Promise<{ uri?: string; error?: string }> {
  try {
    const perm = from === 'camera' ? await ImagePicker.requestCameraPermissionsAsync() : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return { error: from === 'camera' ? s.m2.needCamera : s.m2.needPhotos };
    const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.6, allowsEditing: square, ...(square && { aspect: [1, 1] as [number, number] }) };
    const res = from === 'camera' ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
    if (res.canceled || !res.assets[0]) return {};
    const kept = await keepMedia(res.assets[0].uri, 'photo');
    return kept ? { uri: kept } : { error: s.saving.noRoomPhoto };
  } catch {
    return { error: from === 'camera' ? s.m2.needCamera : s.m2.needPhotos };
  }
}

/** "REAL OR SCAM?" on the left, "3 of 8" on the right. */
export function LabelRow({ label, meta }: { label: string; meta?: string }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <Text style={{ fontFamily: fonts[900], fontSize: 15, letterSpacing: 0.9, color: colors.coralText }}>{label}</Text>
      {meta ? <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{meta}</Text> : null}
    </View>
  );
}

export function Dot({ icon, bg, color, size = 40, iconSize = 20 }: { icon: IconName; bg: string; color: string; size?: number; iconSize?: number }) {
  return (
    <View style={{ width: size, height: size, flexShrink: 0, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={icon} size={iconSize} color={color} />
    </View>
  );
}

/** Coloured note with an icon (yellow warning, or lilac tip). */
export function Note({ icon, text, tone = 'yellow' }: { icon: IconName; text: string; tone?: 'yellow' | 'lilac' }) {
  const [bg, fg] = tone === 'yellow' ? [YELLOW_BG, YELLOW_TEXT] : [colors.chipDim, colors.plum];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: bg }}>
      <Icon name={icon} size={20} color={fg} />
      <Words style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: fg }}>{text}</Words>
    </View>
  );
}

export function WhiteCard({ children, style }: { children: ReactNode; style?: object }) {
  return <View style={[{ gap: 10, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card, style]}>{children}</View>;
}

/** A row that opens a link: "Get the app · Opens Google Play". */
export function LinkRow({
  icon,
  title,
  sub,
  url,
  onPress,
  primary,
  dashed,
  dot,
  noIcon,
}: {
  icon: IconName;
  title: string;
  sub?: string;
  url?: string;
  onPress?: () => void;
  primary?: boolean;
  dashed?: boolean;
  /** Icon circle colours [background, icon]. */
  dot?: [string, string];
  /** No link arrow on the right (e.g. a phone call). */
  noIcon?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <View>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={sub ? `${title}. ${sub}` : title}
        onPress={async () => {
          tap();
          if (onPress) return onPress();
          if (url) setFailed(!(await openLink(url)));
        }}
        style={({ pressed }) => [
          { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, opacity: pressed ? 0.9 : 1 },
          dashed
            ? { borderWidth: 2.5, borderStyle: 'dashed', borderColor: colors.dashed }
            : primary
              ? [{ backgroundColor: colors.plum }, shadow.button]
              : [{ backgroundColor: colors.white }, shadow.card],
        ]}>
        {!dashed && <Dot icon={icon} bg={dot?.[0] ?? (primary ? colors.white : '#E7DDF4')} color={dot?.[1] ?? colors.plum} />}
        {dashed && <Icon name={icon} size={20} color={colors.plum} />}
        <View style={{ flex: 1, gap: 1 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: dashed ? 15 : 16, color: primary ? colors.white : dashed ? colors.plum : colors.ink }}>{title}</Text>
          {sub ? <Text style={{ fontFamily: fonts[700], fontSize: 13, color: primary ? '#EBD9F0' : colors.muted }}>{sub}</Text> : null}
        </View>
        {!noIcon && <Icon name={dashed ? 'arrow' : 'link'} size={18} color={primary ? colors.white : dashed ? colors.plum : colors.muted} />}
      </Pressable>
      {failed && <Text style={{ marginTop: 6, fontFamily: fonts[800], fontSize: 13, color: colors.coralText }}>{s.m2.linkFailed}</Text>}
    </View>
  );
}

/** Numbered picture steps. */
export function Steps({ steps }: { steps: readonly string[] }) {
  return (
    <View style={{ gap: 10 }}>
      {steps.map((t, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
          <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: colors.plum, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontFamily: fonts[900], fontSize: 14, color: colors.white }}>{i + 1}</Text>
          </View>
          <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>{t}</Text>
        </View>
      ))}
    </View>
  );
}

/** A drawn phone with the buttons to press shown in coral (screenshot steps, screen M3). */
export function PhoneDrawing({ os }: { os: 'android' | 'iphone' }) {
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
    <Svg width={96} height={160} viewBox="0 0 120 200">
      <Rect x={20} y={6} width={80} height={188} rx={16} fill={colors.white} stroke={colors.plum} strokeWidth={4} />
      <Rect x={30} y={22} width={60} height={150} rx={6} fill={colors.chipDim} />
      {os === 'android' ? (
        <>
          <Rect x={100} y={50} width={8} height={26} rx={3} fill={colors.coral} />
          <Rect x={100} y={86} width={8} height={40} rx={3} fill={colors.coral} />
        </>
      ) : (
        <>
          <Rect x={100} y={56} width={8} height={34} rx={3} fill={colors.coral} />
          <Rect x={12} y={50} width={8} height={26} rx={3} fill={colors.coral} />
          <Rect x={12} y={84} width={8} height={26} rx={3} fill="#D9C3E0" />
        </>
      )}
    </Svg>
    </View>
  );
}

/** Android / iPhone tabs. Starts on her own phone's kind. */
export function OsTabs({ os, onChange }: { os: 'android' | 'iphone'; onChange: (os: 'android' | 'iphone') => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {(['android', 'iphone'] as const).map((o) => (
        <Pill key={o} label={s.m2[o]} icon="phone" on={os === o} onPress={() => onChange(o)} />
      ))}
    </View>
  );
}

export function Pill({ label, icon, on, onPress, grow = true }: { label: string; icon?: IconName; on: boolean; onPress: () => void; grow?: boolean }) {
  return (
    <Pressable
      accessibilityRole="radio"
      aria-selected={on}
      accessibilityLabel={label}
      onPress={() => {
        tap();
        onPress();
      }}
      style={[
        { ...(grow && { flex: 1 }), minHeight: 44, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, backgroundColor: on ? colors.plum : colors.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
        shadow.card,
      ]}>
      {icon && <Icon name={icon} size={16} strokeWidth={2.6} color={on ? colors.white : colors.plum} />}
      <Text style={{ fontFamily: fonts[800], fontSize: 15, color: on ? colors.white : colors.plum, textAlign: 'center' }}>{label}</Text>
    </Pressable>
  );
}

const myOs = (): 'android' | 'iphone' => (Platform.OS === 'ios' ? 'iphone' : 'android');

/** "Show me" picture steps in a sheet. With android/iphone steps, shows tabs (and the phone drawing if drawPhone). */
export function ShowMeSheet({
  visible,
  onClose,
  title,
  sub,
  steps,
  android,
  iphone,
  drawPhone,
  help,
  onDone,
  extra,
}: {
  visible: boolean;
  onClose: () => void;
  title: string;
  sub?: string;
  steps?: readonly string[];
  android?: readonly string[];
  iphone?: readonly string[];
  drawPhone?: boolean;
  help?: { label: string; url: string };
  onDone?: () => void;
  extra?: ReactNode;
}) {
  const [os, setOs] = useState(myOs);
  const list = steps ?? (os === 'android' ? android : iphone) ?? [];
  return (
    <Sheet visible={visible} onClose={onClose} title={title} sub={sub}>
      {!steps && <OsTabs os={os} onChange={setOs} />}
      <WhiteCard>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          {drawPhone && <PhoneDrawing os={os} />}
          <View style={{ flex: 1 }}>
            <Steps steps={list} />
          </View>
        </View>
      </WhiteCard>
      {/* The links are Android pages, so they do not show with the iPhone steps. */}
      {help && (steps || os === 'android') && <LinkRow icon="link" title={help.label} url={help.url} dashed />}
      {extra}
      {onDone ? (
        <PrimaryButton
          label={s.m2.iDidIt}
          icon="check"
          grow={false}
          onPress={() => {
            onDone();
            onClose();
          }}
        />
      ) : (
        <SecondaryButton label={s.sheet.close} grow onPress={onClose} />
      )}
    </Sheet>
  );
}

/** Tap-to-fill blank inside a sentence. */
export function Blank({ value, onPress, label }: { value?: string; onPress: () => void; label: string }) {
  return (
    <Text
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value || s.m2.fill}`}
      onPress={() => {
        tap();
        onPress();
      }}
      suppressHighlighting
      style={{ backgroundColor: colors.coralBg, color: value ? colors.coralText : colors.accent, textDecorationLine: 'underline', textDecorationColor: colors.accent }}>
      {' '}
      {value || '______'}{' '}
    </Text>
  );
}

/** A sentence with {blanks}. */
export function FillText({
  parts,
  values,
  labels,
  onBlank,
  size = 17,
}: {
  parts: readonly string[];
  values: Record<string, string | undefined>;
  labels: Record<string, string>;
  onBlank?: (key: string) => void;
  size?: number;
}) {
  return (
    <Text style={{ fontFamily: fonts[800], fontSize: size, lineHeight: size + 13, color: colors.ink }}>
      {parts.map((p, i) => {
        if (!p.startsWith('{')) return <Text key={i}>{p}</Text>;
        const key = p.slice(1, -1);
        return onBlank ? (
          <Blank key={i} value={values[key]} label={labels[key] ?? key} onPress={() => onBlank(key)} />
        ) : (
          <Text key={i}>{values[key] || '___'}</Text>
        );
      })}
    </Text>
  );
}

/** Fill a sentence with values, as plain text (for copying). */
export const fillPlain = (parts: readonly string[], values: Record<string, string | undefined>) =>
  parts.map((p) => (p.startsWith('{') ? values[p.slice(1, -1)] || '___' : p)).join('');

/** A sheet to type a short answer, with picture-free suggestion chips. */
export function FillSheet({
  visible,
  title,
  sub,
  value,
  suggestions = [],
  numeric,
  onSave,
  onClose,
}: {
  visible: boolean;
  title: string;
  sub?: string;
  value?: string;
  suggestions?: readonly string[];
  numeric?: boolean;
  onSave: (v: string) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState(value ?? '');
  const [shownFor, setShownFor] = useState<string | undefined>(undefined);
  // Reset the draft each time the sheet opens for a new blank.
  const key = visible ? `${title}|${value ?? ''}` : undefined;
  if (key !== shownFor) {
    setShownFor(key);
    setDraft(value ?? '');
  }
  const save = (v: string) => {
    onSave(v.trim());
    onClose();
  };
  return (
    <Sheet visible={visible} onClose={onClose} title={title} sub={sub}>
      <Field
        value={draft}
        onChangeText={setDraft}
        keyboardType={numeric ? 'number-pad' : 'default'}
        maxLength={numeric ? 6 : 60}
        autoFocus
        returnKeyType="done"
        onSubmitEditing={() => save(draft)}
        accessibilityLabel={title}
      />
      {suggestions.length > 0 && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {suggestions.map((t) => (
            <Chip key={t} icon={numeric ? 'coins' : 'bulb'} label={numeric ? `RM ${t}` : t} onPress={() => save(t)} />
          ))}
        </View>
      )}
      <PrimaryButton label={s.m2.save} icon="check" grow={false} onPress={() => save(draft)} disabled={!draft.trim()} />
    </Sheet>
  );
}

/** A form field that opens a FillSheet (looks like the prototype's input). */
export function FieldButton({ label, value, icon, onPress }: { label: string; value?: string; icon?: IconName; onPress: () => void }) {
  return (
    <View style={{ gap: 4 }}>
      <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value || s.m2.shop.empty}`}
        onPress={() => {
          tap();
          onPress();
        }}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, paddingHorizontal: 14, borderRadius: 16, borderWidth: 2, borderColor: colors.inputBorder, backgroundColor: colors.white }}>
        {icon && <Icon name={icon} size={18} color={colors.muted} />}
        <Text numberOfLines={1} style={{ flex: 1, fontFamily: fonts[800], fontSize: 16, color: value ? colors.ink : '#9A84A3' }}>
          {value || s.m2.shop.empty}
        </Text>
        <Icon name="pencil" size={16} color={colors.muted} />
      </Pressable>
    </View>
  );
}

/** Green "good" box or coral "what to do" box. */
export function ResultBox({ tone, icon, title, text, children }: { tone: 'good' | 'coral'; icon: IconName; title: string; text?: string; children?: ReactNode }) {
  const good = tone === 'good';
  return (
    <View style={{ gap: 10, padding: 18, borderRadius: 24, backgroundColor: good ? colors.successBg : colors.coralBg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Dot icon={icon} bg={good ? colors.successFill : colors.coral} color={colors.white} iconSize={22} />
        <Words style={{ flex: 1, fontFamily: fonts[900], fontSize: good ? 19 : 18, lineHeight: 24, color: good ? colors.successText : colors.coralText }}>{title}</Words>
      </View>
      {text ? <Words style={{ fontFamily: fonts[700], fontSize: 17, lineHeight: 25, color: colors.ink }}>{text}</Words> : null}
      {children}
    </View>
  );
}

/** "One thing you did well / One thing to try" (kind feedback). */
export function KindFeedback({ well, toTry }: { well: string; toTry: string }) {
  return (
    <View style={{ gap: 8, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 22, backgroundColor: colors.successBg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Icon name="check" size={18} strokeWidth={3} color={colors.successText} />
        <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.successText }}>{s.m2.wellDone}</Text>
      </View>
      <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.ink }}>{well}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 2 }}>
        <Icon name="bulb" size={18} color={colors.coralText} />
        <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.coralText }}>{s.m2.toTry}</Text>
      </View>
      <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.ink }}>{toTry}</Text>
    </View>
  );
}

/** Square tick box (privacy checklist, Day 1 to 3 steps). */
export function TickBox({ on, label, onPress }: { on: boolean; label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      aria-checked={on}
      accessibilityLabel={label}
      hitSlop={9}
      onPress={() => {
        tap();
        onPress();
      }}
      style={{
        width: 28,
        height: 28,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: on ? colors.successFill : colors.dashed,
        backgroundColor: on ? colors.successFill : colors.white,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      {on && <Icon name="check" size={16} strokeWidth={3.4} color={colors.white} />}
    </Pressable>
  );
}

/** A "coming soon" text button (e.g. camera-location steps, still to be written with CSB). */
export function SoonButton({ label, hint }: { label: string; hint: string }) {
  const [shown, setShown] = useState(false);
  return (
    <View style={{ alignSelf: 'flex-start', zIndex: 5 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => {
          tap();
          setShown(true);
          setTimeout(() => setShown(false), 2500);
        }}
        style={{ minHeight: 44, paddingHorizontal: 16, borderRadius: 999, backgroundColor: colors.coralBg, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Icon name="play" size={14} color={colors.coralText} />
        <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.coralText }}>{label}</Text>
      </Pressable>
      {shown && <SoonBubble text={hint} style={{ top: 50, left: 0, width: 220 }} />}
    </View>
  );
}

/** A copy button that says "Copied!" for a moment. */
export function CopyButton({ text, label = s.m2.copy, big }: { text: string; label?: string; big?: boolean }) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');
  return (
    <View style={big ? { flex: 1 } : { alignSelf: 'flex-start' }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={async () => {
          tap();
          const ok = await copyText(text);
          setState(ok ? 'ok' : 'fail');
          setTimeout(() => setState('idle'), 2000);
        }}
        style={{
          minHeight: big ? 52 : 44,
          paddingHorizontal: 16,
          borderRadius: big ? 18 : 999,
          backgroundColor: colors.coralBg,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
        }}>
        <Icon name={state === 'ok' ? 'check' : 'copy'} size={18} color={colors.coralText} />
        <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.coralText }}>{state === 'ok' ? s.m2.copied : label}</Text>
      </Pressable>
      {state === 'fail' && <Text style={{ marginTop: 4, fontFamily: fonts[800], fontSize: 13, color: colors.coralText }}>{s.m2.copyFailed}</Text>}
    </View>
  );
}

/** "Add my screenshot" for a Show step: picks from the gallery. */
export function ScreenshotButton({ uri, onPicked, primary }: { uri?: string; onPicked: (uri: string) => void; primary?: boolean }) {
  const [error, setError] = useState<string | null>(null);
  const pick = async () => {
    setError(null);
    const r = await pickPhoto('library', false);
    if (r.error) setError(r.error);
    if (r.uri) onPicked(r.uri);
  };
  const text = uri ? s.m2.changeScreenshot : s.m2.addScreenshot;
  return (
    <View style={{ gap: 6 }}>
      {primary ? <PrimaryButton label={text} icon="image" onPress={pick} /> : <TextButton label={text} icon="image" color={colors.plum} onPress={pick} />}
      {error && <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.coralText, textAlign: 'center' }}>{error}</Text>}
    </View>
  );
}
