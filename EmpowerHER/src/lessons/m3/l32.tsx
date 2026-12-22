import { useEffect, useRef, useState } from 'react';
import { PanResponder, Platform, Pressable, Text, View } from 'react-native';

import {
  BottomBar,
  Eyebrow,
  Field,
  Icon,
  IconName,
  ListenButton,
  plain,
  PrimaryButton,
  Screen,
  SecondaryButton,
  Sheet,
  tap,
  TextButton,
  Title,
  TopBar,
  VoiceSheet,
  WatchedStrip,
  Words,
  WordTip,
} from '@/components';
import { s } from '@/strings';
import { Answers, PriceSheet, useStore, WorkKind } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from '../engine';
import { byWork, useWork } from '../work';
import { Jar, PosterView } from '../m2/l23';
import { Dot, FillSheet, KindFeedback, LabelRow, Note, WhiteCard } from '../m2/ui';
import { bundleProfit, costPerItem, holdOffer, isEasyNumber, plural, priceLevel, PriceLevel, profitPerItem, rm, rmOrSen, sen, total, weekProfit } from './money';
import { AmountBox, AmountSheet, CheckChip, Choice, Feedback, GREEN_TXT, MoneyField, MoneyRow, PlumBox, ROSE, TeachCard } from './ui';

// Lesson 3.2 Price my product (curriculum.md section 5). Screens P5 to P12.

const CALC = s.m3.calc;

// Mariam's Sambal (Example B, curriculum.md section 8): cost RM7.50, price RM12.
const MARIAM = { cost: 7.5, price: 12, bundleN: 3, bundlePrice: 33, regular: 11, sixth: 6, premium: 15, notEasy: 11.8, othersLow: 10, othersHigh: 15 };
const PER_WEEK = 20;
/** 20 jobs a week is a lot for one person, so a service counts 5. */
const PER_WEEK_SERVICE = 5;
// Hold your price without a price of her own: the curriculum's example, a RM10 jar (curriculum.md 3.2 step 8).
const HOLD_EXAMPLE = { price: 10 };

/** The usual cost lines for her kind of work, and any other line she already filled in (so a cost never disappears). */
function baseLines(ps: PriceSheet, work?: WorkKind) {
  const usual: readonly { id: string; icon: string; name: string }[] = byWork(CALC.lines, work);
  return [...usual, ...CALC.lines.any.filter((l) => ps.costs[l.id] !== undefined && !usual.some((u) => u.id === l.id))];
}

/** Her cost lines: the usual ones she kept, then her own. */
export function costLines(ps: PriceSheet, work?: WorkKind): { id: string; name: string; icon: IconName; custom?: boolean }[] {
  const hidden = ps.hidden ?? [];
  return [
    ...baseLines(ps, work)
      .filter((l) => !hidden.includes(l.id))
      .map((l) => ({ id: l.id, name: l.name, icon: l.icon as IconName })),
    ...(ps.custom ?? []).map((c) => ({ id: c.id, name: c.name, icon: (c.icon ?? 'coins') as IconName, custom: true })),
  ];
}

/** Her price sheet as numbers: her own product, or Mariam's sambal if she chose it. */
export function sheetView(ps: PriceSheet, work?: WorkKind) {
  const mine = !ps.mariam;
  const lines = mine ? costLines(ps) : [];
  const costs: Record<string, number> = mine ? Object.fromEntries(lines.filter((l) => ps.costs[l.id] !== undefined).map((l) => [l.id, ps.costs[l.id]])) : CALC.mariamCosts;
  const batch = mine ? ps.batch : CALC.mariamBatch;
  const batchCost = total(Object.values(costs));
  const cost1 = batch && batchCost > 0 ? costPerItem(batchCost, batch) : undefined;
  const price = ps.price ?? (mine ? undefined : MARIAM.price);
  return {
    mine,
    product: mine ? ps.product || byWork(CALC.myProduct, work) : CALC.mariam,
    unit: mine ? ps.unit || byWork(CALC.unitDefault, work) : CALC.mariamUnit,
    batch,
    costs,
    batchCost,
    cost1,
    price,
    profit1: price !== undefined && cost1 !== undefined ? profitPerItem(price, cost1) : undefined,
    bundleN: ps.bundleN,
    bundlePrice: ps.bundlePrice,
    bundleProfit: ps.bundleN && ps.bundlePrice !== undefined && cost1 !== undefined ? bundleProfit(ps.bundleN, ps.bundlePrice, cost1) : undefined,
  };
}

function useSheet() {
  const ps = useStore((st) => st.answers.priceSheet);
  const setAnswers = useStore((st) => st.setAnswers);
  const set = (patch: Partial<PriceSheet> | ((p: PriceSheet) => Partial<PriceSheet>)) =>
    setAnswers((a) => ({ priceSheet: { ...a.priceSheet, ...(typeof patch === 'function' ? patch(a.priceSheet) : patch) } }));
  return [ps, set] as const;
}

/** Her price sheet, and her kind of work for the words around it (food when she practises with Mariam's sambal). */
function useView(ps: PriceSheet) {
  const mine = useWork();
  const work: WorkKind | undefined = ps.mariam ? 'food' : mine;
  return { v: sheetView(ps, work), work };
}

/** Her product name: her shop's product, or her favourite idea. */
const productGuess = (a: Answers) => a.shop.product ?? a.ideas.find((i) => i.id === a.favouriteIdea)?.name;

function JarPic({ w }: { w: number }) {
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Jar w={w} />
    </View>
  );
}

// Recap: her product (1.2) and her poster (2.3). "Today you find the right price."
export function ProductRecap({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const product = productGuess(a);
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Eyebrow size={15}>{s.recap.eyebrow}</Eyebrow>
      <Title size={24} sub={s.m3.productRecap.sub}>
        {s.m3.productRecap.title}
      </Title>
      {product ? (
        <WhiteCard style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Dot icon="tag" bg={colors.coralBg} color={colors.coralText} size={48} iconSize={24} />
          <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 20, lineHeight: 25, color: colors.ink }}>{product}</Text>
        </WhiteCard>
      ) : null}
      {a.poster.saved ? (
        <View style={{ alignItems: 'center' }}>
          <PosterView a={a} width={200} />
        </View>
      ) : null}
      {!product && <Note icon="star" tone="lilac" text={s.m3.productRecap.none} />}
    </Screen>
  );
}

// P5: what does it cost? 4 teaching cards.
export function CostsScreen({ id, beat, next, back }: LessonCtx) {
  const work = useWork();
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.m3.costs.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <WatchedStrip text={s.lesson.watch['3.2'][0]} onPress={back} />
      <Title size={24} sub={s.m3.costs.sub}>
        {s.m3.costs.title}
      </Title>
      <View style={{ gap: 8 }}>
        {byWork(s.m3.costs.cards, work).map((c) => (
          // TODO: check with CSB what hourly amount to suggest (the "Your time" card says RM5 an hour).
          <TeachCard key={c.name} icon={c.icon as IconName} title={c.name} text={c.text} right={<ListenButton flat size={40} label={`${s.common.listen}: ${plain(c.name)}`} />} />
        ))}
      </View>
      <WordTip />
    </Screen>
  );
}

// P7: Mariam's batch of 10 jars. She taps each line to see it.
export function ExampleScreen({ id, beat, next, back }: LessonCtx) {
  const ex = s.m3.example;
  const [shown, setShown] = useState<number[]>([]);
  const all = shown.length === ex.lines.length;
  const batch = total(ex.lines.map(([, n]) => n));
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={ex.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <LabelRow label={ex.eyebrow} meta={ex.meta} />
      <Title size={24}>{ex.title}</Title>
      <WhiteCard style={{ gap: 0, paddingTop: 6 }}>
        {ex.lines.map(([t, n], i) => {
          const on = shown.includes(i);
          return (
            <Pressable
              key={t}
              accessibilityRole="button"
              accessibilityLabel={on ? `${t}: ${rm(n)}` : `${t}: ${ex.tap}`}
              disabled={on}
              onPress={() => {
                tap();
                setShown((x) => [...x, i]);
              }}
              style={{ minHeight: 44, justifyContent: 'center' }}>
              <MoneyRow
                left={t}
                icon={<Icon name={on ? 'check' : 'plus'} size={16} strokeWidth={on ? 3 : 2.4} color={on ? GREEN_TXT : colors.coralText} />}
                right={<Text style={{ fontFamily: fonts[900], fontSize: 15, color: on ? colors.ink : colors.coralText }}>{on ? rm(n) : ex.tap}</Text>}
              />
            </Pressable>
          );
        })}
        <MoneyRow left={ex.total(ex.jars)} right={all ? rm(batch) : '?'} bold color={colors.plum} line={false} />
      </WhiteCard>
      {all ? (
        <>
          <PlumBox line={ex.divide(rm(batch), ex.jars)} big={ex.one(rm(costPerItem(batch, ex.jars)))} right={<JarPic w={46} />} />
          <Note icon="help" tone="lilac" text={ex.rule} />
        </>
      ) : (
        <TextButton label={ex.showAll} icon="eye" onPress={() => setShown(ex.lines.map((_, i) => i))} />
      )}
    </Screen>
  );
}

/** "I don't know" for one cost: how to find out, and a small number to start with. */
function unsureHelp(id: string, work?: WorkKind) {
  const U = CALC.unsure;
  if (id === 'energy') return { button: U.button, text: byWork(U.energy, work), quick: byWork(U.energyQuick, work), later: U.later };
  return { button: U.button, text: U.help[id] ?? U.custom, quick: U.quick[id] ?? [], later: U.later };
}

type CalcSheet = 'product' | 'unit' | 'batch' | string | null;

// P8: my costs. Her own product, or Mariam's sambal if she has none. The app does the maths.
export function CalcScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const [ps, set] = useSheet();
  const { v, work } = useView(ps);
  const [open, setOpen] = useState<CalcSheet>(null);
  const lines = costLines(ps, work);
  const line = lines.find((l) => l.id === open);
  const hidden = baseLines(ps, work).filter((l) => (ps.hidden ?? []).includes(l.id));
  const missing = lines.filter((l) => ps.costs[l.id] === undefined);
  const units = (n?: number) => plural(v.unit, n);
  // Switching between her product and Mariam's starts a fresh price.
  const fresh = { price: undefined, bundleN: undefined, bundlePrice: undefined, saved: undefined };

  const setCost = (cid: string, n: number | undefined) =>
    set((p) => {
      const costs = { ...p.costs };
      if (n === undefined) delete costs[cid];
      else costs[cid] = n;
      return { costs };
    });
  const remove = (l: { id: string; custom?: boolean }) =>
    set((p) => {
      const costs = { ...p.costs };
      delete costs[l.id];
      return l.custom ? { costs, custom: (p.custom ?? []).filter((c) => c.id !== l.id) } : { costs, hidden: [...(p.hidden ?? []), l.id] };
    });

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={CALC.sub}>
        {CALC.title}
      </Title>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text style={{ width: 66, fontFamily: fonts[800], fontSize: 15, color: colors.muted }}>{byWork(CALC.product, work)}</Text>
        {v.mine ? (
          <ChipButton icon="tag" text={v.product} on={!!ps.product} onPress={() => setOpen('product')} label={`${byWork(CALC.product, work)}: ${v.product}. ${CALC.change}`} />
        ) : (
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.ink }}>{v.product}</Text>
        )}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text style={{ width: 66, fontFamily: fonts[800], fontSize: 15, color: colors.muted }}>{byWork(CALC.makes, work)}</Text>
        {v.mine ? (
          <>
            <ChipButton text={ps.batch ? String(ps.batch) : s.m2.fill} on={!!ps.batch} onPress={() => setOpen('batch')} label={`${byWork(CALC.batchTitle, work)} ${ps.batch ?? ''}`} />
            <ChipButton text={units(ps.batch)} on={!!ps.unit} onPress={() => setOpen('unit')} label={`${CALC.unitTitle} ${v.unit}`} />
          </>
        ) : (
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.ink }}>{CALC.makesN(CALC.mariamBatch, units(CALC.mariamBatch))}</Text>
        )}
      </View>
      <View style={{ gap: 6 }}>
        {(v.mine ? lines : CALC.lines.food.filter((l) => CALC.mariamCosts[l.id] !== undefined).map((l) => ({ id: l.id, name: l.name, icon: l.icon as IconName, custom: false }))).map((l) => (
          <View
            key={l.id}
            style={[
              { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6, paddingLeft: 10, paddingRight: v.mine ? 4 : 10, borderRadius: 16, backgroundColor: colors.white },
              shadow.card,
            ]}>
            <Dot icon={l.icon} bg={colors.coralBg} color={colors.coralText} size={36} iconSize={18} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>{l.name}</Text>
              {l.id === 'time' && <Text style={{ fontFamily: fonts[700], fontSize: 12, color: colors.muted }}>{CALC.timeHint}</Text>}
            </View>
            {v.mine ? (
              <>
                <AmountBox value={ps.costs[l.id]} label={l.name} onPress={() => setOpen(l.id)} />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={CALC.remove(l.name)}
                  onPress={() => {
                    tap();
                    remove(l);
                  }}
                  style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="x" size={18} color={colors.muted} />
                </Pressable>
              </>
            ) : (
              <Text style={{ minWidth: 60, textAlign: 'right', fontFamily: fonts[900], fontSize: 16, color: colors.ink }}>{rm(CALC.mariamCosts[l.id] ?? 0)}</Text>
            )}
          </View>
        ))}
        {v.mine && (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={CALC.addCost}
              onPress={() => {
                tap();
                setOpen('add');
              }}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 6, height: 44, paddingHorizontal: 14, borderRadius: 999, borderWidth: 2.5, borderStyle: 'dashed', borderColor: colors.dashed }}>
              <Icon name="plus" size={18} color={colors.plum} />
              <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.plum }}>{CALC.addCost}</Text>
            </Pressable>
            {hidden.map((l) => (
              <Pressable
                key={l.id}
                accessibilityRole="button"
                accessibilityLabel={CALC.bringBack(l.name)}
                onPress={() => {
                  tap();
                  set((p) => ({ hidden: (p.hidden ?? []).filter((x) => x !== l.id) }));
                }}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 6, height: 44, paddingHorizontal: 12, borderRadius: 999, backgroundColor: ROSE }}>
                <Icon name="plus" size={16} color={colors.muted} />
                <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{l.name}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </View>
      {v.cost1 !== undefined && v.batch ? (
        <PlumBox line={CALC.divide(rm(v.batchCost), v.batch, units(v.batch))} big={byWork(CALC.result, work)(v.unit, rm(v.cost1))} />
      ) : (
        <Note icon="help" tone="lilac" text={byWork(CALC.needMore, work)} />
      )}
      {v.mine && v.cost1 !== undefined && missing.length > 0 && <Note icon="eye" tone="lilac" text={CALC.unsure.notCounted(missing.map((l) => l.name).join(', '))} />}
      {v.mine ? (
        <>
          <Note icon="bulb" text={CALC.kind} />
          <TextButton label={CALC.useMariam} icon="refresh" onPress={() => set({ mariam: true, ...fresh })} />
        </>
      ) : (
        <>
          <Note icon="help" tone="lilac" text={CALC.mariamNote} />
          <SecondaryButton
            label={CALC.mine}
            icon="pencil"
            onPress={() => {
              set({ mariam: false, ...fresh });
              if (!ps.product) setOpen('product');
            }}
          />
        </>
      )}
      <FillSheet
        visible={open === 'product'}
        title={byWork(CALC.productTitle, work)}
        value={ps.product ?? productGuess(a)}
        suggestions={productGuess(a) ? [productGuess(a)!] : []}
        onClose={() => setOpen(null)}
        onSave={(t) => (t.trim() ? set((p) => ({ product: t.trim(), unit: p.unit ?? a.shop.unit ?? undefined })) : undefined)}
      />
      <FillSheet
        visible={open === 'unit'}
        title={CALC.unitTitle}
        value={ps.unit}
        suggestions={byWork(CALC.unitSuggestions, work)}
        onClose={() => setOpen(null)}
        onSave={(t) => set({ unit: t.trim().toLowerCase() || undefined })}
      />
      <AmountSheet
        visible={open === 'batch'}
        title={byWork(CALC.batchTitle, work)}
        value={ps.batch}
        quick={byWork(CALC.batchSuggestions, work)}
        count
        onClose={() => setOpen(null)}
        onSave={(n) => set({ batch: n ? Math.round(n) : undefined })}
      />
      {line && (
        <AmountSheet
          visible
          title={byWork(CALC.costTitle, work)(line.name)}
          sub={line.id === 'time' ? CALC.timeHint : s.m3.roughOk}
          value={ps.costs[line.id]}
          unsure={unsureHelp(line.id, work)}
          onClose={() => setOpen(null)}
          onSave={(n) => setCost(line.id, n)}
        />
      )}
      {open === 'add' && (
        <AddCostSheet work={work} onClose={() => setOpen(null)} onAdd={(c, n) => set((p) => ({ custom: [...(p.custom ?? []), c], costs: n === undefined ? p.costs : { ...p.costs, [c.id]: n } }))} />
      )}
    </Screen>
  );
}

const COST_ICONS: IconName[] = ['pot', 'box', 'bag', 'tag', 'flame', 'bus', 'phone', 'scissors', 'image', 'coins'];

/** Her own cost: a name, an amount for one batch, and a picture if she wants one. */
function AddCostSheet({ work, onClose, onAdd }: { work?: WorkKind; onClose: () => void; onAdd: (c: { id: string; name: string; icon?: string }, amount: number | undefined) => void }) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState<number | undefined>(undefined);
  const [icon, setIcon] = useState<IconName | undefined>(undefined);
  return (
    <Sheet visible onClose={onClose} title={CALC.addTitle}>
      <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{CALC.costName}</Text>
      <Field value={name} onChangeText={setName} maxLength={40} placeholder={CALC.costNameHint} accessibilityLabel={CALC.costName} autoFocus />
      <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{byWork(CALC.costAmount, work)}</Text>
      <MoneyField value={amount} onChange={setAmount} label={byWork(CALC.costAmount, work)} />
      <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{CALC.costIcon}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {COST_ICONS.map((ic) => {
          const on = icon === ic;
          return (
            <Pressable
              key={ic}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={ic}
              onPress={() => {
                tap();
                setIcon(on ? undefined : ic);
              }}
              style={[
                { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? colors.accentBg : colors.white },
                shadow.card,
                on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
              ]}>
              <Icon name={ic} size={24} color={colors.coralText} />
            </Pressable>
          );
        })}
      </View>
      <PrimaryButton
        label={CALC.addSave}
        icon="check"
        grow={false}
        disabled={!name.trim()}
        onPress={() => {
          onAdd({ id: `c${Date.now()}`, name: name.trim(), icon }, amount);
          onClose();
        }}
      />
    </Sheet>
  );
}

function ChipButton({ text, icon, on, onPress, label: a11y }: { text: string; icon?: IconName; on: boolean; onPress: () => void; label: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={a11y}
      onPress={() => {
        tap();
        onPress();
      }}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          minHeight: 44,
          paddingHorizontal: 12,
          borderRadius: 14,
          backgroundColor: on ? colors.white : colors.accentBg,
          borderWidth: 2,
          borderColor: on ? colors.inputBorder : colors.accent,
        },
        shadow.card,
      ]}>
      {icon && <Icon name={icon} size={18} color={colors.coralText} />}
      <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.ink }}>{text}</Text>
      <Icon name="pencil" size={14} color={colors.muted} />
    </Pressable>
  );
}

const WAYS = s.m3.ways;
const R = WAYS.rows;

/** The rows on each strategy card, using Mariam's numbers. The app does the maths. */
function wayRows(wid: string): [string, string, ('good' | 'big' | 'muted')?][] {
  const m = MARIAM;
  switch (wid) {
    case 'costPlus':
      return [
        [R.cost1, rm(m.cost)],
        [`+ ${R.profit}`, rm(profitPerItem(m.price, m.cost)), 'good'],
        [`= ${R.price}`, rm(m.price), 'big'],
      ];
    case 'market':
      return [
        [R.others, R.othersRange],
        [R.mariam, rm(m.price), 'big'],
      ];
    case 'bundle':
      return [
        [R.oneJar, rm(m.price)],
        [R.threeJars, rm(m.bundlePrice), 'big'],
        [R.bundleProfit, rm(bundleProfit(m.bundleN, m.bundlePrice, m.cost)), 'good'],
      ];
    case 'regular':
      return [
        [R.regulars, rm(m.regular), 'big'],
        [R.orThis, R.sixth],
        [R.regularProfit, rm(profitPerItem(m.regular, m.cost)), 'good'],
      ];
    case 'premium':
      return [[R.special, rm(m.premium), 'big']];
    case 'easy':
      return [
        [R.not, rm(m.notEasy), 'muted'],
        [R.yes, rm(m.price), 'big'],
      ];
    default:
      return [];
  }
}

// P9: 6 ways to price, one card at a time, with Mariam's examples. She picks the one or two she will use.
export function WaysScreen({ id, beat, next, back }: LessonCtx) {
  const [ps, set] = useSheet();
  const work = useWork();
  const [i, setI] = useState(0);
  const w = WAYS.items[i];
  const on = ps.strategies.includes(w.id);
  const last = i === WAYS.items.length - 1;
  const rows = wayRows(w.id);

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={s.common.back} icon="back" onPress={() => (i > 0 ? setI(i - 1) : back())} />
            <PrimaryButton label={last ? s.common.next : WAYS.nextWay} icon="arrow" onPress={() => (last ? next() : setI(i + 1))} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={i > 0 ? () => setI(i - 1) : back} />
      <LabelRow label={WAYS.eyebrow} meta={s.m2.of(i + 1, WAYS.items.length)} />
      <WhiteCard style={{ gap: 12, paddingVertical: 20, paddingHorizontal: 18, borderRadius: 28 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Dot icon={w.icon as IconName} bg={colors.coralBg} color={colors.coralText} size={52} iconSize={26} />
          <Words style={{ flex: 1, fontFamily: fonts[900], fontSize: 23, lineHeight: 28, color: colors.plum }}>{w.name}</Words>
          <ListenButton flat size={40} label={`${s.common.listen}: ${w.short}`} />
        </View>
        <Words style={{ fontFamily: fonts[800], fontSize: 18, lineHeight: 25, color: colors.ink }}>{w.id === 'premium' ? byWork(WAYS.premiumText, work) : w.text}</Words>
        {w.id === 'bundle' && (
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 4, paddingVertical: 4 }}>
            <JarPic w={52} />
            <JarPic w={52} />
            <JarPic w={52} />
          </View>
        )}
        <View style={{ gap: 0, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 18, backgroundColor: ROSE }}>
          {rows.map(([l, r, look], n) => (
            <MoneyRow
              key={l}
              left={l}
              bold={look === 'big' || look === 'good'}
              color={look === 'good' ? GREEN_TXT : look === 'muted' ? colors.muted : colors.ink}
              line={n < rows.length - 1}
              right={
                <Text
                  style={{
                    fontFamily: fonts[900],
                    fontSize: look === 'big' ? 19 : 15,
                    color: look === 'big' ? colors.coral : look === 'good' ? GREEN_TXT : look === 'muted' ? colors.muted : colors.ink,
                    textDecorationLine: look === 'muted' ? 'line-through' : 'none',
                  }}>
                  {r}
                </Text>
              }
            />
          ))}
        </View>
        <Words style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.muted }}>{w.note}</Words>
        <Choice
          icon="check"
          title={WAYS.use}
          role="checkbox"
          on={on}
          tone={on ? 'good' : undefined}
          onPress={() => set((p) => ({ strategies: on ? p.strategies.filter((x) => x !== w.id) : [...p.strategies, w.id] }))}
        />
      </WhiteCard>
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
        {WAYS.items.map((x, n) => (
          <View
            key={x.id}
            style={{ width: n === i ? 22 : 8, height: 8, borderRadius: 999, backgroundColor: n === i ? colors.plum : ps.strategies.includes(x.id) ? colors.successFill : colors.inputBorder }}
          />
        ))}
      </View>
      <Text style={{ textAlign: 'center', fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{WAYS.pickHint}</Text>
    </Screen>
  );
}

const GAME = s.m3.profitGame;

/** The price range of the slider. Mariam: RM6 to RM18 (curriculum.md 3.2 step 6). Her product: around her cost. It grows to fit a price she saved. */
function gameRange(cost: number, mariam: boolean, saved?: number) {
  const fit = <R extends { min: number; max: number }>(r: R): R => (saved === undefined ? r : { ...r, min: Math.min(r.min, saved), max: Math.max(r.max, saved) });
  if (mariam) return fit({ min: 6, max: 18, step: 0.5, high: MARIAM.othersHigh });
  const step = cost < 4 ? 0.1 : 0.5;
  const snap = (n: number) => sen(Math.round(n / step) * step);
  return fit({ min: Math.max(step, snap(cost * 0.6)), max: Math.max(snap(cost * 3), snap(cost + 2)), step, high: sen(cost * 2.5) });
}

function feedbackFor(level: PriceLevel, price: number, cost: number, unit: string, perWeek: number): { tone: 'good' | 'try' | 'warn'; head: string; text: string } {
  switch (level) {
    case 'lose':
      return { tone: 'try', head: GAME.loseTitle, text: GAME.lose(rm(price), rmOrSen(cost - price), unit) };
    case 'zero':
      return { tone: 'warn', head: GAME.zeroTitle, text: GAME.zero };
    case 'high':
      return { tone: 'warn', head: GAME.highTitle, text: GAME.high };
    default:
      return { tone: 'good', head: GAME.fairTitle, text: GAME.fair(rm(profitPerItem(price, cost)), unit, perWeek, plural(unit), rm(weekProfit(price, cost, perWeek))) };
  }
}

const LEVEL_COLOR: Record<PriceLevel, string> = { lose: colors.coralBg, zero: '#FFF1C2', fair: '#DDF0E5', high: '#FFF1C2' };

// P10: the profit game. A slider moves the price; the app shows profit on one, and in a week of 20.
export function ProfitGameScreen({ id, beat, next, back }: LessonCtx) {
  const [ps, set] = useSheet();
  const { v, work } = useView(ps);
  const canMine = v.mine && v.cost1 !== undefined;
  // Mariam's example first. When she comes back with a price, her own slider opens.
  const [tab, setTab] = useState<'mariam' | 'mine'>(canMine && ps.price !== undefined ? 'mine' : 'mariam');
  const mariam = tab === 'mariam' || !canMine;
  const cost = mariam ? MARIAM.cost : v.cost1!;
  const unit = mariam ? CALC.mariamUnit : v.unit;
  // The price saved on "My price": hers, or Mariam's if she uses the sambal for the whole lesson.
  const saved = mariam && v.mine ? undefined : ps.price;
  const range = gameRange(cost, mariam, saved);
  const [prices, setPrices] = useState<Record<string, number>>({});
  const start = saved ?? (mariam ? MARIAM.price : Math.min(range.max, Math.max(range.min, sen(Math.ceil(cost * 1.6)))));
  const price = prices[tab] ?? start;
  const setPrice = (n: number) => setPrices((p) => ({ ...p, [tab]: Math.min(range.max, Math.max(range.min, sen(Math.round(n / range.step) * range.step))) }));
  const level = priceLevel(price, cost, range.high);
  const perWeek = !mariam && work === 'service' ? PER_WEEK_SERVICE : PER_WEEK;
  const fb = feedbackFor(level, price, cost, unit, perWeek);
  const profit = profitPerItem(price, cost);

  return (
    <Screen
      bottom={
        <BottomBar>
          {canMine && mariam ? (
            <PrimaryButton label={GAME.nowMine} icon="arrow" onPress={() => setTab('mine')} />
          ) : (
            <PrimaryButton
              label={canMine || !v.mine ? GAME.next : s.common.next}
              icon="arrow"
              onPress={() => {
                // "My price" always shows the price that is on the slider now, also when she comes back and moves it again.
                if (canMine || !v.mine) set({ price });
                next();
              }}
            />
          )}
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <LabelRow label={GAME.eyebrow} meta={mariam ? GAME.mariam : v.product} />
      {canMine && (
        <View accessibilityRole="tablist" style={{ flexDirection: 'row', gap: 8 }}>
          {(['mariam', 'mine'] as const).map((t) => (
            <Pressable
              key={t}
              accessibilityRole="tab"
              aria-selected={tab === t}
              onPress={() => {
                tap();
                setTab(t);
              }}
              style={[{ flex: 1, height: 44, borderRadius: 999, alignItems: 'center', justifyContent: 'center', backgroundColor: tab === t ? colors.plum : colors.white }, tab !== t && shadow.card]}>
              <Text numberOfLines={1} style={{ fontFamily: fonts[900], fontSize: 15, color: tab === t ? colors.white : colors.plum }}>
                {t === 'mariam' ? GAME.mariam : byWork(GAME.mine, work)}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
      <Title size={24} sub={GAME.cost(unit, rm(cost))}>
        {GAME.title}
      </Title>
      <WhiteCard style={{ alignItems: 'center', gap: 6, paddingVertical: 18, paddingHorizontal: 16, borderRadius: 28 }}>
        <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.muted }}>{GAME.price}</Text>
        <Text style={{ fontFamily: fonts[900], fontSize: 44, lineHeight: 50, color: colors.coral }}>{rm(price)}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'stretch' }}>
          <RoundStep icon="minus" label={GAME.lower} onPress={() => setPrice(price - range.step)} />
          <PriceSlider value={price} {...range} cost={cost} onChange={setPrice} />
          <RoundStep icon="plus" label={GAME.higher} onPress={() => setPrice(price + range.step)} />
        </View>
        <View style={{ alignSelf: 'stretch', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 52 }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{rm(range.min)}</Text>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{rm(range.max)}</Text>
        </View>
      </WhiteCard>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <StatBox label={GAME.profitOne(unit)} value={rm(profit)} bad={profit < 0} />
        <StatBox label={GAME.perWeek(perWeek, plural(unit))} value={rm(weekProfit(price, cost, perWeek))} bad={profit < 0} />
      </View>
      <Feedback tone={fb.tone} head={fb.head} text={fb.text} />
      {v.mine && !canMine && <Note icon="coins" tone="lilac" text={GAME.noCost} />}
    </Screen>
  );
}

function StatBox({ label: l, value, bad }: { label: string; value: string; bad: boolean }) {
  return (
    <View style={[{ flex: 1, gap: 2, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
      <Words style={{ fontFamily: fonts[800], fontSize: 13, lineHeight: 18, color: colors.muted }}>{l}</Words>
      <Text style={{ fontFamily: fonts[900], fontSize: 24, color: bad ? colors.coralText : GREEN_TXT }}>{value}</Text>
    </View>
  );
}

function RoundStep({ icon, label: l, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={l}
      onPress={() => {
        tap();
        onPress();
      }}
      style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: ROSE, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={icon} size={20} strokeWidth={3} color={colors.plum} />
    </Pressable>
  );
}

/** A price slider: drag the knob, or tap the track. The track shows the 4 zones (lose, almost none, fair, very high). */
function PriceSlider({ value, min, max, step, high, cost, onChange }: { value: number; min: number; max: number; step: number; high: number; cost: number; onChange: (n: number) => void }) {
  const width = useRef(0);
  const startX = useRef(0);
  const live = useRef({ min, max, onChange });
  useEffect(() => {
    live.current = { min, max, onChange };
  });
  const toValue = (x: number) => {
    const { min: lo, max: hi } = live.current;
    return lo + (Math.min(width.current, Math.max(0, x)) / (width.current || 1)) * (hi - lo);
  };
  // The refs are only read inside the gesture callbacks, not while rendering.
  // eslint-disable-next-line react-hooks/refs
  const [pan] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        startX.current = e.nativeEvent.locationX;
        live.current.onChange(toValue(startX.current));
      },
      onPanResponderMove: (_, g) => live.current.onChange(toValue(startX.current + g.dx)),
    }),
  );

  const pct = (n: number) => `${((Math.min(max, Math.max(min, n)) - min) / (max - min)) * 100}%` as const;
  const zero = sen(cost + Math.max(0.5, cost * 0.15));
  const zones: [PriceLevel, number, number][] = [
    ['lose', min, cost],
    ['zero', cost, zero],
    ['fair', zero, high],
    ['high', high, max],
  ];

  return (
    <View
      accessibilityRole="adjustable"
      accessibilityLabel={GAME.slider}
      accessibilityValue={{ min, max, now: value, text: rm(value) }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => onChange(value + (e.nativeEvent.actionName === 'increment' ? step : -step))}
      onLayout={(e) => (width.current = e.nativeEvent.layout.width)}
      {...pan.panHandlers}
      style={[{ flex: 1, height: 44, justifyContent: 'center' }, Platform.OS === 'web' && ({ touchAction: 'none', cursor: 'pointer', userSelect: 'none' } as object)]}>
      <View pointerEvents="none" style={{ height: 10, borderRadius: 999, overflow: 'hidden', flexDirection: 'row', backgroundColor: colors.track }}>
        {zones.map(([lv, a, b]) =>
          b > a && b > min && a < max ? (
            <View
              key={lv}
              style={{ position: 'absolute', top: 0, bottom: 0, left: pct(a), width: `${((Math.min(max, b) - Math.max(min, a)) / (max - min)) * 100}%`, backgroundColor: LEVEL_COLOR[lv] }}
            />
          ) : null,
        )}
      </View>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: pct(value),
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
  );
}

const MY = s.m3.myPrice;

/** Prices to tap instead of typing: from her cost, in the "fair" part of the profit game. Without a cost, the usual examples. */
function quickPrices(cost?: number) {
  if (cost === undefined) return s.m2.messages.priceSuggestions.map(Number);
  const step = cost < 4 ? 0.5 : 1;
  return [...new Set([1.4, 1.7, 2].map((k) => sen(Math.ceil((cost * k) / step) * step)))];
}

// My price (curriculum.md 3.2 step 7). She sets her price and picks her way. Her price fills in her poster and shop.
export function MyPriceScreen({ id, beat, next, back }: LessonCtx) {
  const [ps, set] = useSheet();
  const setAnswers = useStore((st) => st.setAnswers);
  const { v } = useView(ps);
  const [open, setOpen] = useState<'price' | 'bundle' | null>(null);
  const below = v.profit1 !== undefined && v.profit1 < 0;
  const bundleLow = v.bundleProfit !== undefined && v.bundleProfit < 0;

  const save = () => {
    setAnswers((a) => {
      const sheet = { ...a.priceSheet, price: v.price, saved: true };
      if (!v.mine || v.price === undefined) return { priceSheet: sheet };
      // Her price fills in her Module 2 shop and poster. She can still change it there.
      const priceText = rm(v.price).replace('RM', '');
      return {
        priceSheet: sheet,
        shop: { ...a.shop, price: priceText, unit: v.unit, product: a.shop.product ?? a.priceSheet.product },
        poster: { ...a.poster, price: undefined, image: undefined },
        caption: a.caption.price ? { ...a.caption, price: priceText } : a.caption,
      };
    });
    next();
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={MY.save} icon="check" disabled={v.price === undefined} onPress={save} />
          {v.price === undefined && <TextButton label={s.common.skip} onPress={next} />}
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <LabelRow label={v.product.toUpperCase()} meta={v.mine ? undefined : s.m3.pretend} />
      <Title size={24} sub={MY.sub}>
        {MY.title}
      </Title>
      <WhiteCard style={{ gap: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Dot icon="tag" bg={colors.coralBg} color={colors.coralText} />
          <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 16, lineHeight: 21, color: colors.ink }}>{MY.priceFor(v.unit)}</Text>
          <AmountBox value={v.price} label={MY.priceFor(v.unit)} onPress={() => setOpen('price')} highlight={v.price === undefined} />
        </View>
        {v.price !== undefined && <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted }}>{MY.changeHint}</Text>}
        {v.cost1 !== undefined && <Text style={{ fontFamily: fonts[700], fontSize: 15, color: colors.muted }}>{MY.cost(rm(v.cost1))}</Text>}
        {v.profit1 !== undefined && !below && <Words style={{ fontFamily: fonts[900], fontSize: 17, color: GREEN_TXT }}>{MY.profit(rm(v.profit1))}</Words>}
        {below && <Feedback tone="try" head={MY.below} />}
      </WhiteCard>
      <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{MY.ways}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {WAYS.items.map((w) => {
          const on = ps.strategies.includes(w.id);
          return <CheckChip key={w.id} label={w.short} on={on} onPress={() => set((p) => ({ strategies: on ? p.strategies.filter((x) => x !== w.id) : [...p.strategies, w.id] }))} />;
        })}
      </View>
      <Words style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{MY.bundle}</Words>
      <WhiteCard style={{ gap: 10 }}>
        <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.muted }}>{MY.bundleN}</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {[0, ...MY.bundleNs].map((n) => {
            const on = (ps.bundleN ?? 0) === n;
            return (
              <Pressable
                key={n}
                accessibilityRole="radio"
                aria-selected={on}
                accessibilityLabel={n ? MY.bundleFor(n) : MY.noBundle}
                onPress={() => {
                  tap();
                  set({ bundleN: n || undefined, bundlePrice: n ? ps.bundlePrice : undefined });
                }}
                style={[
                  { flex: n ? 1 : 2, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? colors.accentBg : colors.white },
                  shadow.card,
                  on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
                ]}>
                <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>{n ? String(n) : MY.noBundle}</Text>
              </Pressable>
            );
          })}
        </View>
        {ps.bundleN ? (
          <>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>
                {MY.bundleFor(ps.bundleN)} ({MY.bundlePrice})
              </Text>
              <AmountBox value={ps.bundlePrice} label={`${MY.bundleFor(ps.bundleN)} ${MY.bundlePrice}`} onPress={() => setOpen('bundle')} />
            </View>
            {v.bundleProfit !== undefined && !bundleLow && <Words style={{ fontFamily: fonts[900], fontSize: 16, color: GREEN_TXT }}>{MY.bundleProfit(rm(v.bundleProfit))}</Words>}
            {bundleLow && <Feedback tone="try" head={MY.bundleLow} />}
          </>
        ) : null}
      </WhiteCard>
      <Note icon="image" tone="lilac" text={v.mine ? MY.note : s.m3.sheet.mariamNote} />
      <AmountSheet
        visible={open === 'price'}
        title={MY.priceFor(v.unit)}
        sub={v.cost1 !== undefined ? MY.cost(rm(v.cost1)) : undefined}
        value={v.price}
        quick={quickPrices(v.cost1)}
        onClose={() => setOpen(null)}
        onSave={(n) => set({ price: n })}
      />
      <AmountSheet
        visible={open === 'bundle'}
        title={`${MY.bundleFor(ps.bundleN ?? 0)} ${MY.bundlePrice}`}
        sub={v.price !== undefined && ps.bundleN ? `${ps.bundleN} × ${rm(v.price)} = ${rm(ps.bundleN * v.price)}` : undefined}
        value={ps.bundlePrice}
        onClose={() => setOpen(null)}
        onSave={(n) => set({ bundlePrice: n })}
      />
    </Screen>
  );
}

const HOLD = s.m3.hold;

// P12: hold your price (the manual's pricing role play). Kind feedback for each reply, then she says the good one.
export function HoldScreen({ id, beat, next, back }: LessonCtx) {
  const pick = useStore((st) => st.answers.holdPick);
  const recording = useStore((st) => st.answers.holdRecording);
  const setAnswers = useStore((st) => st.setAnswers);
  const [saying, setSaying] = useState(false);
  const ps = useStore((st) => st.answers.priceSheet);
  const reply = pick === undefined ? undefined : HOLD.replies[pick];
  const good = HOLD.replies.length - 1;
  // The numbers follow her own price. Without one, the curriculum's example: a RM10 jar.
  const { v, work } = useView(ps);
  const own = v.mine && v.price !== undefined;
  const price = own ? v.price! : HOLD_EXAMPLE.price;
  const unit = own ? v.unit : CALC.mariamUnit;
  const offer = holdOffer(price, own && ps.bundleN && ps.bundlePrice !== undefined ? { n: ps.bundleN, price: ps.bundlePrice } : undefined);
  const q = byWork(HOLD.q, work)(unit, rm(price), rm(offer.ask));
  const count = HOLD.numberWords[offer.bundleN] ?? String(offer.bundleN);
  const say = (r: (typeof HOLD.replies)[number]) => (r === HOLD.replies[good] ? byWork(HOLD.good, work)(count, rm(offer.bundlePrice)) : r.text(rm(offer.ask), count, rm(offer.bundlePrice)));

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={HOLD.sayIt} icon="mic" onPress={() => setSaying(true)} />
            <PrimaryButton label={s.common.next} icon="arrow" disabled={pick === undefined} onPress={next} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <LabelRow label={HOLD.eyebrow} />
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
        <Dot icon="users" bg="#E7DDF4" color={colors.plum} />
        <View style={[{ flex: 1, gap: 2, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 22, borderTopLeftRadius: 6, backgroundColor: colors.white }, shadow.card]}>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{HOLD.customer}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 19, lineHeight: 25, color: colors.ink }}>{q}</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{HOLD.pick}</Text>
        <ListenButton flat size={40} label={`${s.common.listen}: ${q}`} />
      </View>
      <View style={{ gap: 8 }}>
        {HOLD.replies.map((r, n) => (
          <Choice key={r.icon} icon={r.icon as IconName} title={say(r)} on={pick === n} tone={pick === n && n === good ? 'good' : undefined} onPress={() => setAnswers({ holdPick: n })} />
        ))}
      </View>
      {reply && <KindFeedback well={reply.well} toTry={reply.try(rm(offer.ask))} />}
      {saying && (
        <VoiceSheet
          title={HOLD.sayTitle}
          sub={`${HOLD.saySub}\n${say(HOLD.replies[good])}`}
          saved={recording}
          onClose={() => setSaying(false)}
          onKeep={(uri) => {
            setAnswers({ holdRecording: uri });
            setSaying(false);
          }}
          onDelete={() => setAnswers({ holdRecording: undefined })}
        />
      )}
    </Screen>
  );
}

// Hold your price: the teaching points, and what to do when costs go up.
export function HoldTipsScreen({ id, beat, next, back }: LessonCtx) {
  const t = s.m3.holdTips;
  const work = useWork();
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={t.sub}>
        {t.title}
      </Title>
      <View style={{ gap: 8 }}>
        {t.tips.map(([icon, text]) => (
          <TeachCard key={text} icon={icon as IconName} title={text} tint="lilac" right={<ListenButton flat size={40} label={`${s.common.listen}: ${text}`} />} />
        ))}
      </View>
      <WhiteCard style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Dot icon="flame" bg={colors.coralBg} color={colors.coralText} />
          <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{t.upTitle}</Text>
          <ListenButton flat size={40} label={`${s.common.listen}: ${t.upTitle}`} />
        </View>
        <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.ink }}>{byWork(t.up, work)}</Text>
        <View style={{ paddingVertical: 12, paddingHorizontal: 14, borderRadius: 18, backgroundColor: ROSE }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>{byWork(t.upSay, work)}</Text>
        </View>
      </WhiteCard>
    </Screen>
  );
}

/** The price checklist (curriculum.md, Module 3 reference content). */
export function priceChecks(ps: PriceSheet) {
  const v = sheetView(ps);
  const list: { id: keyof typeof s.m3.sheet.checks; on: boolean }[] = [
    { id: 'aboveCost', on: v.profit1 !== undefined && v.profit1 > 0 },
    { id: 'time', on: (v.costs.time ?? 0) > 0 },
    { id: 'easy', on: v.price !== undefined && isEasyNumber(v.price) },
    { id: 'others', on: !!ps.checkedOthers },
  ];
  if (v.bundleN) list.push({ id: 'bundle', on: (v.bundleProfit ?? -1) > 0 });
  return list;
}

/** The price sheet card (3.2 Show, and My Kit). */
export function PriceSheetCard({ ps, onOthers }: { ps: PriceSheet; onOthers?: () => void }) {
  const { v } = useView(ps);
  const sh = s.m3.sheet;
  const ways = WAYS.items.filter((w) => ps.strategies.includes(w.id)).map((w) => w.short);
  const rows: [string, string, string?][] = [
    [sh.cost1(v.unit), v.cost1 !== undefined ? rm(v.cost1) : '?'],
    [sh.price, v.price !== undefined ? rm(v.price) : '?', colors.coral],
    [sh.profit1, v.profit1 !== undefined ? rm(v.profit1) : '?', v.profit1 !== undefined && v.profit1 < 0 ? colors.coralText : GREEN_TXT],
  ];
  if (v.bundleN && v.bundlePrice !== undefined) rows.push([sh.bundle, sh.bundleText(v.bundleN, rm(v.bundlePrice))]);
  if (ways.length) rows.push([sh.ways, ways.join(' · ')]);
  return (
    <>
      <WhiteCard style={{ gap: 0, padding: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 8 }}>
          <Dot icon="tag" bg={colors.coralBg} color={colors.coralText} />
          <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 19, color: colors.plum }}>{v.product}</Text>
          {!v.mine && <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{s.m3.pretend}</Text>}
        </View>
        {rows.map(([l, r, c], n) => (
          <MoneyRow
            key={l}
            left={l}
            right={<Text style={{ flexShrink: 1, textAlign: 'right', fontFamily: fonts[900], fontSize: c === colors.coral ? 18 : 15, color: c ?? colors.ink }}>{r}</Text>}
            bold={!!c}
            color={c && c !== colors.coral ? c : colors.ink}
            line={n < rows.length - 1}
          />
        ))}
      </WhiteCard>
      <WhiteCard style={{ gap: 8 }}>
        <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{sh.check}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {priceChecks(ps).map((c) => (
            <CheckChip key={c.id} label={sh.checks[c.id]} on={c.on} onPress={c.id === 'others' && onOthers ? onOthers : undefined} />
          ))}
        </View>
        {onOthers && !ps.checkedOthers && <Text style={{ fontFamily: fonts[700], fontSize: 13, lineHeight: 18, color: colors.muted }}>{sh.checkHint}</Text>}
      </WhiteCard>
    </>
  );
}

// P11 (Show): her price sheet, saved to her Business Kit.
export function PriceSheetScreen({ id, beat, next, back }: LessonCtx) {
  const [ps, set] = useSheet();
  const mine = !ps.mariam;
  // She skipped "My price": say so kindly, and never that it is saved or on her poster.
  const saved = !!ps.saved && sheetView(ps).price !== undefined;
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={saved ? s.m3.sheet.sub : s.m3.sheet.notYet}>
        {s.m3.sheet.title}
      </Title>
      <PriceSheetCard ps={ps} onOthers={() => set((p) => ({ checkedOthers: !p.checkedOthers }))} />
      <Note icon="image" tone="lilac" text={!saved ? s.m3.sheet.notYetHow : mine ? s.m3.sheet.filled : s.m3.sheet.mariamNote} />
    </Screen>
  );
}
