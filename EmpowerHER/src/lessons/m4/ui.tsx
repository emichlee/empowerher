import { Image } from 'expo-image';
import * as Sharing from 'expo-sharing';
import { ComponentRef, ReactNode, RefObject, useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import { Field, Icon, IconName, PrimaryButton, SecondaryButton, Sheet, tap, TextButton, wordJustTapped, Words } from '@/components';
import { keepMedia, removeMedia } from '@/files';
import { s } from '@/strings';
import { Answers, Customer, Order, OrderStage, ProudPhoto, RoundPlan, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { Jar, savePosterToGallery } from '../m2/l23';
import { categoryIcon } from '../m2/l22';
import { Dot, pickPhoto, Pill, YELLOW_BG, YELLOW_TEXT } from '../m2/ui';
import { sheetView } from '../m3/l32';
import { byWork, workKind } from '../work';
import { dayKey, parseAmount, plural, rm } from '../m3/money';
import { GREEN_BG, GREEN_TXT, MoneyField, ROSE } from '../m3/ui';
import { clampDays, endDay, orderTotal, results, stopFor, WEEK_STOPS } from './sales';

// Building blocks for Module 4 screens (design/source/proto_screens_m4.py).
// Customers are nicknames only: never a phone number or an address.

const M = s.m4;
export const todayKey = () => dayKey(new Date());
export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// Mariam's Sambal (curriculum.md Example A and B): RM12 a jar, cost RM7.50, 3 for RM33.
export const MARIAM = { price: 12, cost: 7.5, bundle: { n: 3, price: 33 }, goal: 10, batch: 10 };

/** Everything Module 4 shows about her product: her own (selling or service), or Mariam's Sambal (learning for now). */
export function salesInfo(a: Answers) {
  const path = a.path ?? 'sell';
  const practice = path === 'learn';
  // She chose the service button, or her shop or idea is a service.
  const work = practice ? 'food' : workKind(a);
  const service = work === 'service';
  if (practice) {
    const words = a.productCard.mariamWords ?? [...M.card.mariamDefault];
    return {
      path,
      practice,
      service,
      work,
      name: M.mariamName,
      product: M.mariamProduct,
      hasProduct: true,
      short: 'sambal',
      unit: M.mariamUnit,
      price: MARIAM.price as number | undefined,
      cost1: MARIAM.cost as number | undefined,
      bundle: MARIAM.bundle as { n: number; price: number } | undefined,
      pickup: M.mariamPickup,
      words,
      line: M.card.mariamLine(words),
      goal: a.plan.goal ?? MARIAM.goal,
      batch: a.plan.batch ?? MARIAM.batch,
      icon: 'pot' as IconName,
      photo: undefined as string | undefined,
    };
  }
  const v = sheetView(a.priceSheet, work);
  const myProduct = byWork(s.m3.calc.myProduct, work);
  const favourite = a.ideas.find((i) => i.id === a.favouriteIdea)?.name;
  const product = a.productCard.product ?? (v.mine ? a.priceSheet.product : undefined) ?? a.shop.product ?? favourite ?? '';
  const shopPrice = parseAmount(a.shop.price ?? '');
  const unit = (v.mine && a.priceSheet.unit) || a.shop.unit || byWork(s.m3.calc.unitDefault, work);
  const price = v.mine && v.price !== undefined ? v.price : shopPrice;
  const goal = a.plan.goal ?? a.plan.batch ?? (v.mine ? v.batch : undefined) ?? 10;
  const name = a.productCard.name ?? a.shop.name ?? (product || myProduct);
  const words = a.productCard.words;
  return {
    path,
    practice,
    service,
    work,
    name,
    product: product || myProduct,
    /** False when she has not said what she sells: then "product" is only "My product". */
    hasProduct: !!product,
    short: product || myProduct,
    unit,
    price,
    cost1: v.mine ? v.cost1 : undefined,
    bundle: v.mine && v.bundleN && v.bundlePrice !== undefined ? { n: v.bundleN, price: v.bundlePrice } : undefined,
    pickup: a.shop.pickup,
    words,
    line: M.card.line(product || myProduct, words[0], words[1]),
    goal,
    batch: a.plan.batch ?? goal,
    icon: (service && !a.shop.category ? 'hand' : categoryIcon(a.shop.category)) as IconName,
    photo: a.photos.whole ?? a.photos.close ?? a.photos.use,
  };
}
export type SalesInfo = ReturnType<typeof salesInfo>;

export const useSales = () => salesInfo(useStore((st) => st.answers));

/** The place for messages: her pickup point, or "the market". Never a home address. */
export const placeOf = (info: SalesInfo) => info.pickup || M.mariamPickup;

/** "2 jars", "1 job". */
export const what = (n: number, unit: string) => M.board.what(n, plural(unit, n));

// ---- Launch length ----

/** "2 weeks", "10 days", "1 week". */
export function lengthText(days: number) {
  if (days % 7 === 0) {
    const w = days / 7;
    return `${w} ${w === 1 ? M.length.week : M.length.weeks}`;
  }
  return `${days} ${days === 1 ? M.length.day : M.length.days}`;
}

/** "Monday 4 January". */
export const longDate = (key: string) => {
  const [y, mo, d] = key.split('-').map(Number);
  return new Date(y, mo - 1, d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
};
export const endText = (days: number, start = todayKey()) => longDate(endDay(start, days));
/** "22 December 2026". */
export const fullDate = (key: string) => {
  const [y, mo, d] = key.split('-').map(Number);
  return new Date(y, mo - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};

/** The week slider: 1 to 6 weeks, then "My own". Drag the knob or tap a stop. */
export function LengthSlider({ days, onChange, onOwn }: { days: number; onChange: (d: number) => void; onOwn: () => void }) {
  const [width, setWidth] = useState(0);
  const stop = stopFor(days);
  const count = WEEK_STOPS.length + 1;
  const pick = (i: number) => {
    if (i >= WEEK_STOPS.length) onOwn();
    else onChange(WEEK_STOPS[i] * 7);
  };
  const stopAt = (x: number) => Math.round((Math.min(width, Math.max(0, x)) / (width || 1)) * (count - 1));
  const pct = (i: number) => `${(i / (count - 1)) * 100}%` as const;
  return (
    <View style={{ gap: 6 }}>
      <View
        accessibilityRole="adjustable"
        accessibilityLabel={M.length.slider}
        accessibilityValue={{ text: lengthText(days) }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => pick(Math.min(count - 1, Math.max(0, stop + (e.nativeEvent.actionName === 'increment' ? 1 : -1))))}
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderTerminationRequest={() => false}
        onResponderGrant={(e) => {
          const i = stopAt(e.nativeEvent.locationX);
          // "My own" opens on release, so dragging past it does not open the sheet.
          if (i < WEEK_STOPS.length) pick(i);
        }}
        onResponderMove={(e) => {
          const i = stopAt(e.nativeEvent.locationX);
          if (i < WEEK_STOPS.length && i !== stop) pick(i);
        }}
        onResponderRelease={(e) => {
          if (stopAt(e.nativeEvent.locationX) === count - 1) {
            tap();
            onOwn();
          }
        }}
        style={[{ height: 44, justifyContent: 'center', marginHorizontal: 12 }, Platform.OS === 'web' && ({ touchAction: 'none', cursor: 'pointer', userSelect: 'none' } as object)]}>
        <View pointerEvents="none" style={{ height: 10, borderRadius: 999, backgroundColor: colors.track }}>
          <View style={{ width: pct(stop), height: 10, borderRadius: 999, backgroundColor: colors.plum }} />
        </View>
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: pct(stop),
            marginLeft: -18,
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: colors.plum,
            borderWidth: 4,
            borderColor: colors.white,
            boxShadow: '0 4px 10px rgba(91,42,110,0.3)',
          }}
        />
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {[...WEEK_STOPS.map(String), M.length.myOwn].map((t, i) => (
          <Pressable
            key={t}
            accessibilityRole="button"
            accessibilityLabel={i < WEEK_STOPS.length ? lengthText(WEEK_STOPS[i] * 7) : M.length.myOwn}
            aria-selected={stop === i}
            onPress={() => {
              tap();
              pick(i);
            }}
            style={{ minWidth: i === count - 1 ? 56 : 32, minHeight: 44, alignItems: 'center', gap: 4 }}>
            <View style={{ width: 4, height: 12, borderRadius: 2, backgroundColor: i <= stop ? colors.plum : '#D9C3E0' }} />
            <Text style={{ fontFamily: fonts[900], fontSize: i === count - 1 ? 13 : 15, color: stop === i ? colors.plum : colors.muted }}>{t}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

/** "My own time": days or weeks, from 3 days to 12 weeks. */
export function OwnLengthSheet({ visible, days, onClose, onSave }: { visible: boolean; days: number; onClose: () => void; onSave: (d: number) => void }) {
  const [unit, setUnit] = useState<'days' | 'weeks'>(days % 7 === 0 ? 'weeks' : 'days');
  const [n, setN] = useState(days % 7 === 0 ? days / 7 : days);
  const [shownFor, setShownFor] = useState<number | undefined>(undefined);
  // Start from her current length each time the sheet opens.
  const key = visible ? days : undefined;
  if (key !== shownFor) {
    setShownFor(key);
    setUnit(days % 7 === 0 ? 'weeks' : 'days');
    setN(days % 7 === 0 ? days / 7 : days);
  }
  const [lo, hi] = unit === 'weeks' ? [1, 12] : [3, 84];
  const value = Math.min(hi, Math.max(lo, n));
  const total = clampDays(unit === 'weeks' ? value * 7 : value);
  const word = unit === 'weeks' ? (value === 1 ? M.length.week : M.length.weeks) : M.length.days;
  return (
    <Sheet visible={visible} onClose={onClose} title={M.length.ownTitle}>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Pill label={M.length.unitDays} on={unit === 'days'} onPress={() => (setUnit('days'), setN(total))} />
        <Pill label={M.length.unitWeeks} on={unit === 'weeks'} onPress={() => (setUnit('weeks'), setN(Math.max(1, Math.round(total / 7))))} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
        <StepButton icon="minus" label={M.length.less} disabled={value <= lo} onPress={() => setN(value - 1)} />
        <View accessibilityLiveRegion="polite" style={{ alignItems: 'center', minWidth: 90 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 48, lineHeight: 54, color: colors.coral }}>{value}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{word}</Text>
        </View>
        <StepButton icon="plus" label={M.length.more} disabled={value >= hi} onPress={() => setN(value + 1)} />
      </View>
      <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted, textAlign: 'center' }}>{M.length.range}</Text>
      <PrimaryButton
        label={M.length.use(lengthText(total))}
        icon="check"
        grow={false}
        onPress={() => {
          onSave(total);
          onClose();
        }}
      />
    </Sheet>
  );
}

function StepButton({ icon, label, onPress, disabled }: { icon: IconName; label: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={() => {
        tap();
        onPress();
      }}
      style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: ROSE, alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.4 : 1 }}>
      <Icon name={icon} size={24} color={colors.plum} />
    </Pressable>
  );
}

// ---- Product card (4.1 step 4) ----

/** Her product card: photo (or a picture), name, one line, price. Saved as a picture she can share. */
export function ProductCardView({ info }: { info: SalesInfo }) {
  return (
    <View style={{ flexDirection: 'row', gap: 12, padding: 14, borderRadius: 26, backgroundColor: colors.white, boxShadow: '0 8px 20px rgba(91,42,110,0.14)' }}>
      <View
        style={{
          width: 96,
          height: 112,
          borderRadius: 18,
          backgroundColor: info.practice ? '#FBF7F2' : '#E7DDF4',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}>
        {info.practice ? (
          <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <Jar w={64} />
          </View>
        ) : info.photo ? (
          <Image source={{ uri: info.photo }} style={{ width: 96, height: 112 }} contentFit="cover" accessibilityIgnoresInvertColors />
        ) : (
          <Icon name={info.icon} size={40} color={colors.plum} />
        )}
      </View>
      <View style={{ flex: 1, gap: 6 }}>
        <Text style={{ fontFamily: fonts[900], fontSize: 19, lineHeight: 24, color: colors.plum }}>{info.name}</Text>
        <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.ink }}>{info.line}</Text>
        <Text style={{ fontFamily: fonts[900], fontSize: 22, color: info.price !== undefined ? colors.coral : colors.muted }}>
          {info.price !== undefined ? rm(info.price) : M.card.noPrice}
        </Text>
      </View>
    </View>
  );
}

// ---- Save and share a card as a picture ----

type ViewRef = RefObject<ComponentRef<typeof View> | null>;

/** Make a picture of a card. On a phone it is kept in the app's own folder; on the web it is a data URL. */
export async function capture(ref: ViewRef): Promise<string | undefined> {
  try {
    const tmp = await captureRef(ref as Parameters<typeof captureRef>[0], { format: 'png', quality: 1, result: Platform.OS === 'web' ? 'data-uri' : 'tmpfile' });
    return Platform.OS === 'web' ? tmp : ((await keepMedia(tmp, 'photo')) ?? undefined);
  } catch {
    return undefined;
  }
}

/** Open the phone's share button for a picture. On the web, download it instead. Nothing is sent by the app. */
export async function shareImage(uri: string, name = 'empowerher.png'): Promise<boolean> {
  try {
    if (Platform.OS === 'web') {
      const a = document.createElement('a');
      a.href = uri;
      a.download = name;
      a.click();
      return true;
    }
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, { mimeType: uri.endsWith('.png') ? 'image/png' : 'image/jpeg' });
      return true;
    }
  } catch {
    // fall through
  }
  return false;
}

/** Save a picture to the phone's gallery (or offer the share button where that is not allowed). */
export const saveImage = (uri: string) => savePosterToGallery(uri);

// ---- Customers (4.1 step 5): nickname and a picture tag only ----

export function CustomerRow({ c, onRemove }: { c: Customer; onRemove?: () => void }) {
  const [icon, tag] = M.customers.tags[c.tag];
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
      <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: '#E7DDF4', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{c.nick.charAt(0).toUpperCase()}</Text>
      </View>
      <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 16, color: colors.ink }}>{c.nick}</Text>
      <View style={{ height: 30, paddingHorizontal: 10, borderRadius: 999, backgroundColor: ROSE, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        <Icon name={icon as IconName} size={14} color={colors.muted} />
        <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{tag}</Text>
      </View>
      {onRemove && <RemoveButton label={M.remove(c.nick)} onPress={onRemove} />}
    </View>
  );
}

export function RemoveButton({ label, onPress, light }: { label: string; onPress: () => void; light?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        tap();
        onPress();
      }}
      style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginVertical: -6, marginRight: -6 }}>
      <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: light ? 'rgba(255,255,255,0.2)' : ROSE, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="x" size={14} strokeWidth={3} color={light ? colors.white : colors.muted} />
      </View>
    </Pressable>
  );
}

/** A dashed "+ Add" button. */
export function AddButton({ label, onPress, small }: { label: string; onPress: () => void; small?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        tap();
        onPress();
      }}
      style={{
        height: small ? 44 : 52,
        paddingHorizontal: 14,
        borderRadius: small ? 999 : 20,
        borderWidth: 2.5,
        borderStyle: 'dashed',
        borderColor: colors.dashed,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        alignSelf: small ? 'flex-start' : 'stretch',
      }}>
      <Icon name="plus" size={small ? 16 : 18} strokeWidth={3} color={colors.plum} />
      <Text style={{ fontFamily: fonts[800], fontSize: small ? 14 : 16, color: colors.plum }}>{label}</Text>
    </Pressable>
  );
}

/** A sheet to type a longer text (advert blocks, plan lines). */
export function TextSheet({
  visible,
  title,
  value,
  hint,
  onSave,
  onClose,
  max = 160,
}: {
  visible: boolean;
  title: string;
  value?: string;
  hint?: string;
  onSave: (v: string) => void;
  onClose: () => void;
  max?: number;
}) {
  const [draft, setDraft] = useState(value ?? '');
  const [shownFor, setShownFor] = useState<string | undefined>(undefined);
  const key = visible ? `${title}|${value ?? ''}` : undefined;
  if (key !== shownFor) {
    setShownFor(key);
    setDraft(value ?? '');
  }
  return (
    <Sheet visible={visible} onClose={onClose} title={title}>
      <Field value={draft} onChangeText={setDraft} multiline maxLength={max} autoFocus accessibilityLabel={title} placeholder={hint} style={{ minHeight: 96 }} />
      <Text style={{ fontFamily: fonts[700], fontSize: 13, lineHeight: 18, color: colors.muted }}>{M.card.mic}</Text>
      <PrimaryButton
        label={s.m2.save}
        icon="check"
        grow={false}
        disabled={!draft.trim()}
        onPress={() => {
          onSave(draft.trim());
          onClose();
        }}
      />
    </Sheet>
  );
}

// ---- Order board (4.2 step 3, and during the launch) ----

const COLS: { id: OrderStage; color: string; bg: string }[] = [
  { id: 'new', color: colors.plum, bg: '#F7F1FA' },
  { id: 'ready', color: '#7A5600', bg: '#FFFBEB' },
  { id: 'done', color: GREEN_TXT, bg: '#F2FAF5' },
];

/** The orders on the board now: this launch round (or the practice orders before the first launch). */
export const boardRound = (a: Answers) => (a.path === 'learn' || a.launch.pretend ? 0 : a.launch.round);
export const boardOrders = (a: Answers) => a.orders.filter((o) => o.round === boardRound(a));

/** Module 4 as if she is selling: for her real results and real work, while she is "learning for now". */
export const asSeller = (a: Answers): Answers => (a.path === 'learn' ? { ...a, path: 'sell' } : a);

/** Results for this round, added up from the board (4.3). */
export function roundResults(a: Answers) {
  const info = salesInfo(a);
  return { ...results(boardOrders(a), info.cost1 ?? 0), goal: info.goal, hasCost: info.cost1 !== undefined };
}

/** Sample orders for 4.2 (curriculum.md 4.2 step 3): two new, one ready and paid. Made-up nicknames. */
export function sampleOrders(info: SalesInfo): Order[] {
  const price = info.price ?? 0;
  return M.board.samples.map(([nick, qty, day], i) => ({
    id: `sample${i}`,
    nick: nick as string,
    qty: qty as number,
    total: orderTotal(qty as number, price, info.bundle),
    day: day as string,
    stage: i === 2 ? 'ready' : 'new',
    paid: i === 2,
    sample: true,
    round: 0,
  }));
}

export function OrderBoard({ orders, info, onOpen }: { orders: Order[]; info: SalesInfo; onOpen: (o: Order) => void }) {
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {COLS.map((col) => {
        const list = orders.filter((o) => o.stage === col.id);
        return (
          <View key={col.id} style={{ flex: 1, minWidth: 0, gap: 6, paddingTop: 8, paddingHorizontal: 5, paddingBottom: 10, borderRadius: 18, backgroundColor: col.bg, minHeight: 260 }}>
            <Text accessibilityRole="header" style={{ textAlign: 'center', fontFamily: fonts[900], fontSize: 14, color: col.color }}>
              {M.board.cols[col.id]} · {list.length}
            </Text>
            {list.map((o) => (
              <OrderCard key={o.id} o={o} unit={info.unit} col={M.board.cols[col.id]} onPress={() => onOpen(o)} />
            ))}
          </View>
        );
      })}
    </View>
  );
}

function OrderCard({ o, unit, col, onPress }: { o: Order; unit: string; col: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={M.board.card(o.nick, what(o.qty, unit), o.day ?? '', o.paid, col)}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [{ gap: 4, padding: 8, borderRadius: 14, backgroundColor: colors.white, opacity: pressed ? 0.85 : 1 }, shadow.card]}>
      <Text numberOfLines={1} style={{ fontFamily: fonts[900], fontSize: 14, color: colors.ink }}>
        {o.nick}
      </Text>
      <Text numberOfLines={2} style={{ fontFamily: fonts[700], fontSize: 12, lineHeight: 16, color: colors.muted }}>
        {what(o.qty, unit)}
        {o.day ? `\n${o.day}` : ''}
      </Text>
      <View style={{ alignSelf: 'flex-start', height: 24, paddingHorizontal: 8, borderRadius: 999, backgroundColor: o.paid ? GREEN_BG : YELLOW_BG, flexDirection: 'row', alignItems: 'center', gap: 3 }}>
        {o.paid && <Icon name="check" size={11} strokeWidth={3} color={GREEN_TXT} />}
        <Text style={{ fontFamily: fonts[900], fontSize: 11, color: o.paid ? GREEN_TXT : YELLOW_TEXT }}>{o.paid ? M.board.paid : M.board.notPaid}</Text>
      </View>
    </Pressable>
  );
}

/** Add or change an order: nickname, how many, pickup day, stage, paid. Nickname only. */
export function OrderSheet({
  order,
  info,
  round,
  onClose,
}: {
  /** null: a new order. */
  order: Order | null;
  info: SalesInfo;
  round: number;
  onClose: () => void;
}) {
  const setAnswers = useStore((st) => st.setAnswers);
  const [nick, setNick] = useState(order?.nick ?? '');
  const [qty, setQty] = useState(order ? String(order.qty) : '1');
  const [day, setDay] = useState(order?.day ?? '');
  const [stage, setStage] = useState<OrderStage>(order?.stage ?? 'new');
  const [paid, setPaid] = useState(order?.paid ?? false);
  const n = Math.max(0, Math.round(Number(qty) || 0));
  const auto = orderTotal(n, info.price ?? 0, info.bundle);
  const [total, setTotal] = useState<number | undefined>(order ? order.total : info.price !== undefined ? auto : undefined);
  const [totalTouched, setTotalTouched] = useState(!!order);
  const shownTotal = totalTouched ? total : info.price !== undefined ? auto : total;

  const save = () => {
    const o: Order = { id: order?.id ?? newId(), nick: nick.trim(), qty: n, total: shownTotal ?? 0, day: day.trim() || undefined, stage, paid, sample: order?.sample, round: order?.round ?? round };
    setAnswers((a) => ({ orders: order ? a.orders.map((x) => (x.id === o.id ? o : x)) : [...a.orders, o] }));
    onClose();
  };
  const remove = () => {
    if (order) setAnswers((a) => ({ orders: a.orders.filter((x) => x.id !== order.id) }));
    onClose();
  };

  return (
    <Sheet visible onClose={onClose} title={order ? M.board.orderTitle : M.board.newTitle} sub={M.board.privateNote}>
      <Label text={M.board.nick} />
      <Field value={nick} onChangeText={setNick} maxLength={30} accessibilityLabel={M.board.nick} placeholder={M.board.nickHint} />
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1, gap: 6 }}>
          <Label text={info.service ? M.board.qtyService : M.board.qty} />
          <Field value={qty} onChangeText={setQty} keyboardType="number-pad" maxLength={4} accessibilityLabel={M.board.qty} />
        </View>
        <View style={{ flex: 1.4, gap: 6 }}>
          <Label text={byWork(M.board.day, info.work)} />
          <Field value={day} onChangeText={setDay} maxLength={20} accessibilityLabel={byWork(M.board.day, info.work)} placeholder={M.board.dayHint} />
        </View>
      </View>
      <Label text={M.board.total} />
      <MoneyField
        key={`${totalTouched ? 't' : auto}`}
        value={shownTotal}
        label={M.board.total}
        onChange={(v) => {
          setTotalTouched(true);
          setTotal(v);
        }}
      />
      <View style={{ flexDirection: 'row', gap: 6 }}>
        {COLS.map((c) => (
          <Pill key={c.id} label={M.board.cols[c.id]} on={stage === c.id} onPress={() => setStage(c.id)} />
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 6 }}>
        <Pill label={M.board.markPaid} icon="check" on={paid} onPress={() => setPaid(true)} />
        <Pill label={M.board.markNotPaid} on={!paid} onPress={() => setPaid(false)} />
      </View>
      <Text style={{ fontFamily: fonts[800], fontSize: 14, lineHeight: 19, color: YELLOW_TEXT }}>{M.board.paidCheck}</Text>
      <PrimaryButton label={M.board.save} icon="check" grow={false} disabled={!nick.trim() || n < 1} onPress={save} />
      {order && <TextButton label={M.board.deleteOrder} icon="trash" onPress={remove} />}
    </Sheet>
  );
}

export function Label({ text }: { text: string }) {
  return <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{text}</Text>;
}

// ---- Proud wall (4.3 step 6, Home and the Business Kit) ----

export function ProudWall({ photos, onAdd, onOpen }: { photos: ProudPhoto[]; onAdd?: () => void; onOpen?: (p: ProudPhoto) => void }) {
  const cells = [...photos.map((p) => ({ p })), ...(onAdd ? [{ p: null }] : [])];
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      {cells.map(({ p }) =>
        p ? (
          <Pressable
            key={p.id}
            accessibilityRole="button"
            accessibilityLabel={M.proud.photo(p.label ?? '')}
            disabled={!onOpen}
            onPress={() => {
              tap();
              onOpen?.(p);
            }}
            style={{ width: '30%', flexGrow: 1, maxWidth: '32%', gap: 4 }}>
            <Image source={{ uri: p.uri }} style={[{ width: '100%', aspectRatio: 1, borderRadius: 18 }, shadow.card]} contentFit="cover" />
            {p.label ? (
              <Text numberOfLines={1} style={{ fontFamily: fonts[800], fontSize: 12, color: colors.muted, textAlign: 'center' }}>
                {p.label}
              </Text>
            ) : null}
          </Pressable>
        ) : (
          <Pressable
            key="add"
            accessibilityRole="button"
            accessibilityLabel={M.proud.add}
            onPress={() => {
              tap();
              onAdd?.();
            }}
            style={{
              width: '30%',
              flexGrow: 1,
              maxWidth: '32%',
              aspectRatio: 1,
              borderRadius: 18,
              borderWidth: 2.5,
              borderStyle: 'dashed',
              borderColor: colors.dashed,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Icon name="plus" size={30} color={colors.plum} />
          </Pressable>
        ),
      )}
      {/* Keep the last row's tiles the same width. */}
      {Array.from({ length: (3 - (cells.length % 3)) % 3 }, (_, i) => (
        <View key={`pad${i}`} style={{ width: '30%', flexGrow: 1, maxWidth: '32%' }} />
      ))}
    </View>
  );
}

/** Add a photo to the proud wall: take or choose one, then an optional short label. */
export function AddProudSheet({ visible, onClose, onAdded }: { visible: boolean; onClose: () => void; onAdded?: (p: ProudPhoto) => void }) {
  const setAnswers = useStore((st) => st.setAnswers);
  const { work } = useSales();
  const [error, setError] = useState<string | null>(null);
  const [uri, setUri] = useState<string | null>(null);
  const [label, setLabel] = useState('');
  const close = () => {
    setUri(null);
    setLabel('');
    setError(null);
    onClose();
  };
  const pick = async (from: 'camera' | 'library') => {
    setError(null);
    const r = await pickPhoto(from);
    if (r.error) setError(r.error);
    if (r.uri) setUri(r.uri);
  };
  const save = () => {
    if (!uri) return;
    const p: ProudPhoto = { id: newId(), uri, label: label.trim() || undefined, at: todayKey() };
    setAnswers((a) => ({ proud: [...a.proud, p] }));
    onAdded?.(p);
    setUri(null);
    setLabel('');
    onClose();
  };
  return (
    <Sheet visible={visible} onClose={close} title={M.proud.add} sub={M.proud.private}>
      {uri ? (
        <>
          <Image source={{ uri }} style={{ width: 160, height: 160, borderRadius: 20, alignSelf: 'center' }} contentFit="cover" />
          <Label text={M.proud.label} />
          <Field value={label} onChangeText={setLabel} maxLength={30} accessibilityLabel={M.proud.label} placeholder={M.proud.labelHint} />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {byWork(M.proud.labelSuggestions, work).map((t) => (
              <Pill key={t} label={t} grow={false} on={label === t} onPress={() => setLabel(t)} />
            ))}
          </View>
          <PrimaryButton label={M.proud.save} icon="check" grow={false} onPress={save} />
        </>
      ) : (
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <SecondaryButton label={M.proud.take} icon="camera" grow onPress={() => pick('camera')} />
          <SecondaryButton label={M.proud.pick} icon="image" grow onPress={() => pick('library')} />
        </View>
      )}
      {error && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>{error}</Text>}
    </Sheet>
  );
}

/** One proud photo: big, with share and remove. */
export function ProudPhotoSheet({ photo, onClose }: { photo: ProudPhoto | null; onClose: () => void }) {
  const setAnswers = useStore((st) => st.setAnswers);
  const [failed, setFailed] = useState(false);
  if (!photo) return null;
  return (
    <Sheet visible onClose={onClose} title={photo.label || M.proud.title} sub={longDate(photo.at)}>
      <Image source={{ uri: photo.uri }} style={{ width: '100%', aspectRatio: 1, borderRadius: 20 }} contentFit="cover" />
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <SecondaryButton
          label={M.proud.delete}
          icon="trash"
          onPress={() => {
            setAnswers((a) => ({ proud: a.proud.filter((p) => p.id !== photo.id) }));
            removeMedia(photo.uri);
            onClose();
          }}
        />
        <PrimaryButton label={M.proud.share} icon="share" onPress={async () => setFailed(!(await shareImage(photo.uri, 'proud.jpg')))} />
      </View>
      {failed && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>{M.card.cantShare}</Text>}
    </Sheet>
  );
}

// ---- Small pieces ----

/** Ask before deleting something she made. "Keep" comes first. */
export function DeleteSheet({ visible, title, text, onClose, onDelete }: { visible: boolean; title: string; text: string; onClose: () => void; onDelete: () => void }) {
  return (
    <Sheet visible={visible} onClose={onClose} title={title} sub={text}>
      <View style={{ gap: 10 }}>
        <SecondaryButton label={s.common.deleteNo} icon="check" onPress={onClose} />
        <PrimaryButton
          label={s.common.deleteYes}
          icon="trash"
          grow={false}
          style={{ backgroundColor: colors.coral }}
          onPress={() => {
            onDelete();
            onClose();
          }}
        />
      </View>
    </Sheet>
  );
}

/** Coloured note with an icon. */
export function M4Note({ icon, text, tone = 'yellow' }: { icon: IconName; text: string; tone?: 'yellow' | 'rose' | 'green' }) {
  const [bg, fg] = tone === 'yellow' ? [YELLOW_BG, YELLOW_TEXT] : tone === 'green' ? [GREEN_BG, GREEN_TXT] : [ROSE, colors.plum];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: bg }}>
      <Icon name={icon} size={20} color={fg} />
      <Words style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: fg }}>{text}</Words>
    </View>
  );
}

/** A plan-card line: icon, small label with its source, value, pencil. */
export function PlanLine({ icon, label, from, value, onPress, last }: { icon: IconName; label: string; from?: string; value: string; onPress?: () => void; last?: boolean }) {
  const body = (
    <>
      <Dot icon={icon} bg="#E7DDF4" color={colors.plum} size={34} iconSize={17} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: fonts[800], fontSize: 12, color: colors.muted }}>{from ? `${label} · ${from}` : label}</Text>
        <Text style={{ fontFamily: fonts[900], fontSize: 15, lineHeight: 20, color: colors.ink }}>{value}</Text>
      </View>
      {onPress && <Icon name="pencil" size={16} color={colors.muted} />}
    </>
  );
  const style = { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 10, minHeight: 52, paddingVertical: 6, borderBottomWidth: last ? 0 : 1.5, borderBottomColor: ROSE };
  if (!onPress) return <View style={style}>{body}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}. ${M.edit}`}
      onPress={() => {
        tap();
        onPress();
      }}
      style={style}>
      {body}
    </Pressable>
  );
}

/** Two tinted boxes: goal and first batch. */
export function NumberBox({ label, value, tone, onPress }: { label: string; value: string; tone: 'coral' | 'rose'; onPress?: () => void }) {
  const [bg, fg] = tone === 'coral' ? [colors.coralBg, colors.coralText] : [ROSE, colors.muted];
  const style = { flex: 1, minHeight: 60, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 16, backgroundColor: bg, gap: 2 };
  const body = (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Words inButton={!!onPress} style={{ fontFamily: fonts[800], fontSize: 12, color: fg }}>{label}</Words>
        {onPress && <Icon name="pencil" size={14} color={fg} />}
      </View>
      <Text style={{ fontFamily: fonts[900], fontSize: 18, color: colors.ink }}>{value}</Text>
    </>
  );
  // Not a button when it can't be changed, so its word help still works (and no button sits inside a button).
  if (!onPress) return <View style={style}>{body}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label.replace(/\[\[([^|\]]+)(\|[^\]]+)?\]\]/g, '$1')}: ${value}`}
      onPress={() => {
        if (wordJustTapped()) return;
        tap();
        onPress();
      }}
      style={style}>
      {body}
    </Pressable>
  );
}

/** A tip that always shows (rose, with a help icon). */
export function Tip({ text, icon = 'help' }: { text: string; icon?: IconName }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 18, backgroundColor: ROSE }}>
      <Icon name={icon} size={18} color={colors.plum} />
      <Words style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, lineHeight: 19, color: colors.plum }}>{text}</Words>
    </View>
  );
}

/** White card used across Module 4. */
export function Box({ children, style }: { children: ReactNode; style?: object }) {
  return <View style={[{ gap: 10, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card, style]}>{children}</View>;
}

/** Start a launch: round 1 with the launch tasks, or her next round with her own plan (app/round.tsx). */
export function startLaunch(a: Answers, plan?: RoundPlan): Partial<Answers> {
  // A pretend launch in an older save was not a round.
  const old = a.launch.pretend ? a.launch.round : 0;
  const before = a.launch.pretend ? Math.max(0, ...a.orders.filter((o) => !o.sample && o.round !== old).map((o) => o.round)) : a.launch.round;
  // The practice orders (round 0, or a pretend launch) are cleared; earlier rounds stay for her records.
  const orders = a.orders.filter((o) => o.round !== 0 && !o.sample && !(old && o.round === old));
  return { launch: { start: todayKey(), days: a.launchDays, ticks: {}, round: before + 1, ...(plan && { plan }) }, orders };
}

/** Her launch length: a big number, the week slider, and "My own". */
export function LengthPicker({ days, onChange }: { days: number; onChange: (d: number) => void }) {
  const [own, setOwn] = useState(false);
  return (
    <>
      <View style={[{ alignItems: 'center', gap: 4, paddingTop: 22, paddingHorizontal: 16, paddingBottom: 14, borderRadius: 28, backgroundColor: colors.white }, shadow.card]}>
        <Text accessibilityLiveRegion="polite" style={{ fontFamily: fonts[900], fontSize: 52, lineHeight: 58, color: colors.coral }}>
          {days % 7 === 0 ? days / 7 : days}
        </Text>
        <Text style={{ fontFamily: fonts[900], fontSize: 18, color: colors.plum }}>{lengthText(days).replace(/^\d+ /, '')}</Text>
        <View style={{ alignSelf: 'stretch', marginTop: 10 }}>
          <LengthSlider days={days} onChange={onChange} onOwn={() => setOwn(true)} />
        </View>
      </View>
      <OwnLengthSheet visible={own} days={days} onClose={() => setOwn(false)} onSave={onChange} />
    </>
  );
}

/** A small pink button in a card, two in a row: "Say it", "Write it". */
export function SmallAction({ icon, text, name = text, onPress }: { icon: IconName; text: string; name?: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => ({ flex: 1, minHeight: 48, paddingHorizontal: 12, borderRadius: 999, backgroundColor: colors.coralBg, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: pressed ? 0.85 : 1 })}>
      <Icon name={icon} size={18} color={colors.coralText} />
      <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.coralText }}>{text}</Text>
    </Pressable>
  );
}
