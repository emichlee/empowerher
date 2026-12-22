import { ReactNode, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Circle, Polygon, Rect } from 'react-native-svg';

import { Blobs, Field, Icon, IconName, PrimaryButton, Sheet, tap, TextButton, Words } from '@/components';
import { s } from '@/strings';
import { colors, fonts, shadow } from '@/theme';

import { Dot, Note, YELLOW_BG, YELLOW_TEXT } from '../m2/ui';
import { parseAmount, rm } from './money';

// Building blocks for Module 3 screens (design/source/proto_screens_m3.py).

export const ROSE = '#F3E6EE';
export const GREEN_BG = '#DDF0E5';
export const GREEN_TXT = '#2F7A55';

/** "PRACTICE · pretend money" on every practice wallet screen. */
export function PracticeTag() {
  return (
    <View
      accessibilityRole="text"
      style={{ flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start', height: 32, paddingHorizontal: 12, borderRadius: 999, backgroundColor: YELLOW_BG }}>
      <Icon name="wallet" size={16} color={YELLOW_TEXT} />
      <Text style={{ fontFamily: fonts[900], fontSize: 14, color: YELLOW_TEXT }}>{s.m3.wallet.practice}</Text>
    </View>
  );
}

/** Yellow and cream stripes along the top of practice wallet screens, with the usual blob. */
export function PracticeBackground() {
  return (
    <>
      <Blobs />
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 8, overflow: 'hidden', backgroundColor: '#FFF1C2' }}>
        <Svg width={1200} height={8}>
          {Array.from({ length: 60 }, (_, i) => (
            <Polygon key={i} points={`${i * 20},0 ${i * 20 + 10},0 ${i * 20 + 2},8 ${i * 20 - 8},8`} fill="#E0B54A" />
          ))}
        </Svg>
      </View>
    </>
  );
}

/** One line of a money table: "Rent ........ RM600". */
export function MoneyRow({ left, right, bold, color = colors.ink, line = true, icon }: { left: string; right: ReactNode; bold?: boolean; color?: string; line?: boolean; icon?: ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingVertical: 8, borderBottomWidth: line ? 1.5 : 0, borderBottomColor: ROSE }}>
      <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        {icon}
        <Words style={{ flex: 1, fontFamily: fonts[bold ? 900 : 700], fontSize: 15, lineHeight: 20, color }}>{left}</Words>
      </View>
      {typeof right === 'string' ? <Text style={{ fontFamily: fonts[bold ? 900 : 800], fontSize: 15, color }}>{right}</Text> : right}
    </View>
  );
}

/** Feedback box: green (good), coral (one thing to try) or yellow (careful). */
export function Feedback({ tone = 'good', head, text, children }: { tone?: 'good' | 'try' | 'warn'; head: string; text?: string; children?: ReactNode }) {
  const [bg, hc, icon]: [string, string, IconName] =
    tone === 'good' ? [colors.successBg, colors.successText, 'check'] : tone === 'try' ? [colors.coralBg, colors.coralText, 'bulb'] : [YELLOW_BG, '#7A5600', 'warn'];
  return (
    <View accessibilityLiveRegion="polite" style={{ gap: 6, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 22, backgroundColor: bg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Icon name={icon} size={20} strokeWidth={tone === 'good' ? 3 : 2.4} color={hc} />
        <Words style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: hc }}>{head}</Words>
      </View>
      {text ? <Words style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.ink }}>{text}</Words> : null}
      {children}
    </View>
  );
}

/** A picture choice: icon, words, and a tick when picked. tone: green outline (good answer) or coral (her pick). */
export function Choice({
  icon,
  title,
  sub,
  on,
  tone,
  onPress,
  role = 'radio',
}: {
  icon: IconName;
  title: string;
  sub?: string;
  on: boolean;
  tone?: 'good' | 'sel';
  onPress: () => void;
  role?: 'radio' | 'checkbox';
}) {
  const t = tone ?? (on ? 'sel' : undefined);
  return (
    <Pressable
      accessibilityRole={role}
      aria-selected={role === 'radio' ? on : undefined}
      aria-checked={role === 'checkbox' ? on : undefined}
      accessibilityLabel={sub ? `${title}. ${sub}` : title}
      onPress={() => {
        tap();
        onPress();
      }}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          minHeight: 60,
          paddingVertical: 10,
          paddingHorizontal: 12,
          borderRadius: 20,
          backgroundColor: t === 'good' ? '#F2FAF5' : t === 'sel' ? colors.accentBg : colors.white,
        },
        shadow.card,
        t && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: t === 'good' ? colors.successFill : colors.accent },
      ]}>
      <Dot icon={icon} bg="#E7DDF4" color={colors.plum} />
      <View style={{ flex: 1, gap: 1 }}>
        <Text style={{ fontFamily: fonts[900], fontSize: 15, lineHeight: 20, color: colors.ink }}>{title}</Text>
        {sub ? <Text style={{ fontFamily: fonts[700], fontSize: 13, lineHeight: 17, color: colors.muted }}>{sub}</Text> : null}
      </View>
      {(on || tone) && <Icon name="check" size={20} strokeWidth={3} color={t === 'good' ? colors.successFill : colors.ink} />}
    </Pressable>
  );
}

/** Small green chip with a tick ("More than my cost"), or a grey question chip. */
export function CheckChip({ label, on, onPress }: { label: string; on: boolean; onPress?: () => void }) {
  const body = (
    <View style={{ minHeight: 36, paddingHorizontal: 12, borderRadius: 999, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: on ? GREEN_BG : ROSE }}>
      <Icon name={on ? 'check' : 'help'} size={14} strokeWidth={on ? 3 : 2.2} color={on ? GREEN_TXT : colors.muted} />
      <Text style={{ fontFamily: fonts[800], fontSize: 14, color: on ? GREEN_TXT : colors.muted }}>{label}</Text>
    </View>
  );
  if (!onPress) return <View accessibilityLabel={label}>{body}</View>;
  return (
    <Pressable
      accessibilityRole="checkbox"
      aria-checked={on}
      accessibilityLabel={label}
      hitSlop={4}
      onPress={() => {
        tap();
        onPress();
      }}>
      {body}
    </Pressable>
  );
}

/** The plum result box: "RM75 ÷ 10 jars = / RM7.50 for one jar". */
export function PlumBox({ line, big, right }: { line?: string; big: string; right?: ReactNode }) {
  return (
    <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 22, backgroundColor: colors.plum }}>
      <View style={{ flex: 1, gap: 2 }}>
        {line ? <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.white }}>{line}</Text> : null}
        <Text style={{ fontFamily: fonts[900], fontSize: 21, lineHeight: 26, color: colors.white }}>{big}</Text>
      </View>
      {right}
    </View>
  );
}

/** A tick box row with words ("Is the name right?"). */
export function TickRow({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      aria-checked={on}
      accessibilityLabel={label}
      onPress={() => {
        tap();
        onPress();
      }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 }}>
      <View
        style={{
          width: 26,
          height: 26,
          borderRadius: 8,
          borderWidth: 2,
          borderColor: on ? colors.successFill : colors.dashed,
          backgroundColor: on ? colors.successFill : colors.white,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {on && <Icon name="check" size={16} strokeWidth={3.4} color={colors.white} />}
      </View>
      <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 16, color: colors.ink }}>{label}</Text>
    </Pressable>
  );
}

/** Type an amount (number pad), or tap a rough one. Saves undefined when cleared. */
export function AmountSheet({
  visible,
  title,
  sub,
  value,
  quick = [],
  count,
  unsure,
  onSave,
  onClose,
}: {
  /** A count (how many jars), not money: no "RM", whole numbers. */
  count?: boolean;
  visible: boolean;
  title: string;
  sub?: string;
  value?: number;
  quick?: readonly number[];
  /** "I don't know": how to find out, a few small numbers to start with, or leave it for now. */
  unsure?: { button: string; text: string; quick: readonly number[]; later: string };
  onSave: (v: number | undefined) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState(value === undefined ? '' : String(value));
  const [shownFor, setShownFor] = useState<string | undefined>(undefined);
  const [helping, setHelping] = useState(false);
  // Reset the draft each time the sheet opens.
  const key = visible ? `${title}|${value ?? ''}` : undefined;
  if (key !== shownFor) {
    setShownFor(key);
    setDraft(value === undefined ? '' : String(value));
    setHelping(false);
  }
  const save = (v: number | undefined) => {
    onSave(v);
    onClose();
  };
  const typed = parseAmount(draft);
  const chips = helping && unsure ? unsure.quick : quick;
  return (
    <Sheet visible={visible} onClose={onClose} title={title} sub={sub}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        {!count && <Text style={{ fontFamily: fonts[900], fontSize: 22, color: colors.plum }}>{s.m3.rm}</Text>}
        <View style={{ flex: 1 }}>
          <Field
            value={draft}
            onChangeText={setDraft}
            keyboardType={count ? 'number-pad' : 'decimal-pad'}
            maxLength={8}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={() => save(typed)}
            accessibilityLabel={title}
            placeholder="0"
          />
        </View>
      </View>
      {helping && unsure && <Note icon="help" tone="lilac" text={unsure.text} />}
      {chips.length > 0 && (
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {chips.map((q) => (
            <Pressable
              key={q}
              accessibilityRole="button"
              accessibilityLabel={count ? String(q) : rm(q)}
              onPress={() => {
                tap();
                save(q);
              }}
              style={[{ flex: 1, height: 44, borderRadius: 14, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' }, shadow.card]}>
              <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>{count ? String(q) : rm(q)}</Text>
            </Pressable>
          ))}
        </View>
      )}
      <PrimaryButton label={s.m2.save} icon="check" grow={false} onPress={() => save(typed)} disabled={draft.trim() ? typed === undefined : value === undefined} />
      {unsure &&
        (helping ? (
          <TextButton label={unsure.later} icon="skip" onPress={onClose} />
        ) : (
          <TextButton label={unsure.button} icon="help" color={colors.plum} onPress={() => setHelping(true)} />
        ))}
    </Sheet>
  );
}

/** Type an amount right on the screen: "RM [   ]". Empty means not filled in. */
export function MoneyField({ value, onChange, label }: { value?: number; onChange: (v: number | undefined) => void; label: string }) {
  const [draft, setDraft] = useState(value === undefined ? '' : String(value));
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <Text style={{ fontFamily: fonts[900], fontSize: 22, color: colors.plum }}>{s.m3.rm}</Text>
      <View style={{ flex: 1 }}>
        <Field
          value={draft}
          onChangeText={(t) => {
            setDraft(t);
            onChange(parseAmount(t));
          }}
          keyboardType="decimal-pad"
          maxLength={8}
          returnKeyType="done"
          accessibilityLabel={label}
          placeholder="0"
        />
      </View>
    </View>
  );
}

/** A box showing an amount, or "Tap" when empty (cost calculator, own plan). */
export function AmountBox({ value, label, onPress, highlight }: { value?: number; label: string; onPress: () => void; highlight?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value === undefined ? s.m2.fill : rm(value)}`}
      onPress={() => {
        tap();
        onPress();
      }}
      style={{
        minWidth: 84,
        height: 44,
        paddingHorizontal: 10,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: highlight || value === undefined ? colors.accent : colors.inputBorder,
        backgroundColor: colors.white,
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}>
      <Text style={{ fontFamily: fonts[900], fontSize: 16, color: value === undefined ? colors.muted : colors.ink }}>{value === undefined ? s.m2.fill : rm(value)}</Text>
    </Pressable>
  );
}

/** A glass jar with coins (the small jar). */
export function JarArt({ size = 64 }: { size?: number }) {
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width={size} height={size * 1.19} viewBox="0 0 64 76">
        <Rect x={14} y={4} width={36} height={10} rx={3} fill={colors.plum} />
        <Rect x={8} y={14} width={48} height={58} rx={12} fill="#EAF6EF" stroke={colors.successFill} strokeWidth={3} />
        <Circle cx={24} cy={58} r={6} fill="#E0B54A" />
        <Circle cx={38} cy={60} r={6} fill="#E0B54A" />
        <Circle cx={31} cy={49} r={6} fill="#E0B54A" />
      </Svg>
    </View>
  );
}

/** Card with an icon dot, a title and a line of text (teaching cards). */
export function TeachCard({ icon, title, text, tint = 'coral', right }: { icon: IconName; title: string; text?: string; tint?: 'coral' | 'lilac' | 'green' | 'yellow'; right?: ReactNode }) {
  const [bg, fg] = tint === 'coral' ? [colors.coralBg, colors.coralText] : tint === 'lilac' ? ['#E7DDF4', colors.plum] : tint === 'green' ? [GREEN_BG, GREEN_TXT] : [YELLOW_BG, '#7A5600'];
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
      <Dot icon={icon} bg={bg} color={fg} size={42} iconSize={21} />
      <View style={{ flex: 1, gap: 1 }}>
        <Words style={{ fontFamily: fonts[900], fontSize: 16, lineHeight: 21, color: colors.ink }}>{title}</Words>
        {text ? <Words style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted }}>{text}</Words> : null}
      </View>
      {right}
    </View>
  );
}
