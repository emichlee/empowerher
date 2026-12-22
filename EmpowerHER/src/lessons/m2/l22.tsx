import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { BottomBar, Eyebrow, Icon, IconCircle, IconName, PrimaryButton, PrivateNote, Screen, SecondaryButton, tap, TextButton, Title, TopBar } from '@/components';
import { s } from '@/strings';
import { Answers, Shop, useStore, WorkKind } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from '../engine';
import { byWork, useWork, workKind } from '../work';
import { LINKS } from './links';
import {
  CopyButton,
  Dot,
  FieldButton,
  FillSheet,
  fillPlain,
  FillText,
  LabelRow,
  LinkRow,
  Note,
  ScreenshotButton,
  ShowMeSheet,
  TickBox,
  WhiteCard,
  YELLOW_BG,
  YELLOW_CARD,
  YELLOW_ICON,
} from './ui';

// Lesson 2.2 Set up my shop on WhatsApp (curriculum.md section 4). Screens M8 to M11.
// Everything here is a pretend shop inside the app. Nothing connects to WhatsApp.

type CategoryId = keyof typeof s.m2.shop.categories;
export const CATEGORIES: { id: CategoryId; icon: IconName }[] = [
  { id: 'food', icon: 'pot' },
  { id: 'sewing', icon: 'scissors' },
  { id: 'crafts', icon: 'flower' },
  { id: 'service', icon: 'hand' },
  { id: 'beauty', icon: 'sparkle' },
  { id: 'other', icon: 'star' },
];

export const categoryIcon = (id?: string): IconName => CATEGORIES.find((c) => c.id === id)?.icon ?? 'shop';

/** Values for the {blanks} in her shop's messages. */
export const shopValues = (shop: Shop) => ({ shop: shop.name, product: shop.product, price: shop.price, unit: shop.unit, pickup: shop.pickup });

/** Her shop name: what she chose, or her favourite idea's name. */
export function useShopName() {
  return useStore((st) => st.answers.shop.name ?? st.answers.ideas.find((i) => i.id === st.answers.favouriteIdea)?.name);
}

function useSetShop() {
  const setAnswers = useStore((st) => st.setAnswers);
  return (patch: Partial<Shop>) => setAnswers((a) => ({ shop: { ...a.shop, ...patch } }));
}

// 2.2 Recap: her favourite idea from lesson 1.2. "This could be your shop name. Keep it or change it."
export function ShopRecap({ id, beat, next, back }: LessonCtx) {
  const shop = useStore((st) => st.answers.shop);
  const fav = useStore((st) => st.answers.ideas.find((i) => i.id === st.answers.favouriteIdea));
  const setShop = useSetShop();
  const [editing, setEditing] = useState(false);
  const name = shop.name ?? fav?.name;
  const kept = !!shop.name;

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton
            label={s.common.next}
            icon="arrow"
            onPress={() => {
              if (!shop.name && name) setShop({ name });
              next();
            }}
          />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Eyebrow size={15}>{s.recap.eyebrow}</Eyebrow>
      <Title size={24} sub={name ? s.m2.shopRecap.sub : s.m2.shopRecap.noIdea}>
        {s.m2.shopRecap.title}
      </Title>
      {name ? (
        <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card, { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum }]}>
          <IconCircle icon="shop" size={50} iconSize={24} bg={colors.plum} color={colors.white} />
          <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 20, lineHeight: 25, color: colors.ink }}>{name}</Text>
          {kept && <Icon name="check" size={22} strokeWidth={3} color={colors.success} />}
        </View>
      ) : null}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        {name && !kept && <SecondaryButton label={s.m2.shopRecap.keep} icon="check" grow onPress={() => setShop({ name })} />}
        <SecondaryButton label={name ? s.m2.shopRecap.change : s.m2.shopRecap.choose} icon="pencil" grow onPress={() => setEditing(true)} />
      </View>
      {kept && <Note icon="star" tone="lilac" text={s.m2.shopRecap.kept} />}
      <FillSheet
        visible={editing}
        title={s.m2.shop.name}
        sub={s.m2.shop.nameHint}
        value={name}
        onClose={() => setEditing(false)}
        onSave={(v) => setShop({ name: v || undefined })}
      />
    </Screen>
  );
}

type NumberChoice = 'normal' | 'second' | 'move';
const NUMBER_CHOICES: { id: NumberChoice; icon: IconName }[] = [
  { id: 'normal', icon: 'chat' },
  { id: 'second', icon: 'sim' },
  { id: 'move', icon: 'shop' },
];

// M8: one phone, one number. Think first.
// TODO: check with CSB what they advise learners (own number, second SIM, or normal WhatsApp). curriculum.md 2.2 step 3.
export function OneNumberScreen({ id, beat, next, back }: LessonCtx) {
  const choice = useStore((st) => st.answers.numberChoice);
  const setAnswers = useStore((st) => st.setAnswers);
  const seeIcons: IconName[] = ['users', 'chat', 'phone'];
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.m2.number.sub}>
        {s.m2.number.title}
      </Title>
      <WhiteCard style={{ backgroundColor: YELLOW_CARD }}>
        <Text style={{ fontFamily: fonts[900], fontSize: 16, lineHeight: 21, color: YELLOW_ICON }}>{s.m2.number.ifMove}</Text>
        {s.m2.number.sees.map((t, i) => (
          <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Dot icon={seeIcons[i]} bg={YELLOW_BG} color={YELLOW_ICON} size={36} iconSize={18} />
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.ink }}>{t}</Text>
          </View>
        ))}
      </WhiteCard>
      <View style={{ gap: 8 }}>
        {NUMBER_CHOICES.map((c) => {
          const [t, d] = s.m2.number.choices[c.id];
          const on = choice === c.id;
          return (
            <Pressable
              key={c.id}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={`${t}. ${d}`}
              onPress={() => {
                tap();
                setAnswers({ numberChoice: c.id });
              }}
              style={[
                { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 20, backgroundColor: on ? colors.accentBg : colors.white },
                shadow.card,
                on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
              ]}>
              <Dot icon={c.icon} bg="#E7DDF4" color={colors.plum} />
              <View style={{ flex: 1, gap: 1 }}>
                <Text style={{ fontFamily: fonts[900], fontSize: 15, lineHeight: 20, color: colors.ink }}>{t}</Text>
                <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{d}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
      <TextButton label={s.m2.number.notSure} icon="help" color={colors.plum} onPress={() => setAnswers({ numberChoice: 'notSure' })} />
      {choice === 'notSure' && <Note icon="help" tone="lilac" text={s.m2.number.notSureSaved} />}
    </Screen>
  );
}

type ShopField = 'name' | 'product' | 'hours' | 'pickup' | 'price' | 'unit';
/** What to tap instead of typing: examples for her shop's category only, so nobody is offered food unless she sells food. */
export const productSuggestions = (a: Answers) => s.m2.shop.productSuggestions[a.shop.category ?? workKind(a) ?? ''] ?? [];

const fieldInfo = (a: Answers, work?: WorkKind): Record<ShopField, { title: string; sub?: string; suggestions: readonly string[]; numeric?: boolean }> => ({
  name: { title: s.m2.shop.name, sub: s.m2.shop.nameHint, suggestions: [] },
  product: { title: byWork(s.m2.shop.product, work), suggestions: productSuggestions(a) },
  hours: { title: s.m2.shop.hours, suggestions: s.m2.shop.hoursOptions },
  pickup: { title: byWork(s.m2.shop.pickup, work), sub: s.m2.shop.pickupHint, suggestions: s.m2.shop.pickupSuggestions },
  price: { title: s.m2.messages.price, suggestions: s.m2.messages.priceSuggestions, numeric: true },
  unit: { title: s.m2.messages.unit, suggestions: byWork(s.m2.messages.unitSuggestions, work) },
});

function useShopEditor() {
  const a = useStore((st) => st.answers);
  const shop = a.shop;
  const setShop = useSetShop();
  const [field, setField] = useState<ShopField | null>(null);
  const info = field ? fieldInfo(a, workKind(a))[field] : undefined;
  const sheet = (
    <FillSheet
      visible={!!field}
      title={info?.title ?? ''}
      sub={info?.sub}
      value={field ? shop[field] : undefined}
      suggestions={info?.suggestions}
      numeric={info?.numeric}
      onClose={() => setField(null)}
      onSave={(v) => field && setShop({ [field]: v || undefined })}
    />
  );
  return { shop, setShop, open: (f: ShopField) => setField(f), sheet };
}

// M9: practise here. A pretend shop profile.
export function ShopPracticeScreen({ id, beat, next, back }: LessonCtx) {
  const { shop, setShop, open, sheet } = useShopEditor();
  const name = useShopName();
  const work = useWork();
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton
            label={s.m2.shop.see}
            icon="arrow"
            onPress={() => {
              if (!shop.name && name) setShop({ name });
              next();
            }}
          />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <LabelRow label={s.m2.practiseHere} meta={s.m2.noData} />
      <Title size={24}>{s.m2.shop.title}</Title>
      <Note icon="eye" text={s.m2.shop.seeNote} />
      <FieldButton label={s.m2.shop.name} value={name} icon="shop" onPress={() => open('name')} />
      <View style={{ gap: 6 }}>
        <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{s.m2.shop.sell}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {CATEGORIES.map((c) => {
            const on = shop.category === c.id;
            const t = s.m2.shop.categories[c.id];
            return (
              <Pressable
                key={c.id}
                accessibilityRole="radio"
                aria-selected={on}
                accessibilityLabel={t}
                onPress={() => {
                  tap();
                  setShop({ category: c.id });
                }}
                style={[
                  { width: '31%', flexGrow: 1, height: 64, borderRadius: 18, alignItems: 'center', justifyContent: 'center', gap: 2, backgroundColor: on ? colors.accentBg : colors.white },
                  shadow.card,
                  on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
                ]}>
                <Icon name={c.icon} size={22} color={colors.plum} />
                <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.ink }}>{t}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
      <View style={{ gap: 4 }}>
        <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{s.m2.shop.about}</Text>
        <View style={{ paddingVertical: 8, paddingHorizontal: 14, borderRadius: 16, borderWidth: 2, borderColor: colors.inputBorder, backgroundColor: colors.white }}>
          <FillText parts={byWork(s.m2.shop.aboutParts, work)} values={{ product: shop.product }} labels={{ product: byWork(s.m2.shop.product, work) }} onBlank={() => open('product')} size={16} />
        </View>
      </View>
      <FieldButton label={s.m2.shop.hours} value={shop.hours} icon="clock" onPress={() => open('hours')} />
      <FieldButton label={byWork(s.m2.shop.pickup, work)} value={shop.pickup} icon="pin" onPress={() => open('pickup')} />
      {sheet}
    </Screen>
  );
}

type MsgId = keyof typeof s.m2.messages.templates;
const messageParts = (id: MsgId, work?: WorkKind): readonly string[] => byWork<{ any: readonly string[] }>(s.m2.messages.templates[id], work);
const aboutText = (shop: Shop, work?: WorkKind) => fillPlain(byWork(s.m2.shop.aboutParts, work), { product: shop.product });

function MessageCard({ id, title, shop, onBlank }: { id: MsgId; title: string; shop: Shop; onBlank?: (key: string) => void }) {
  const setShop = useSetShop();
  const work = useWork();
  const on = shop.messages.includes(id);
  const toggle = () => setShop({ messages: on ? shop.messages.filter((m) => m !== id) : [...shop.messages, id] });
  return (
    <WhiteCard style={on ? { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.successFill } : undefined}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <TickBox on={on} label={`${s.m2.messages.use}: ${title}`} onPress={toggle} />
        <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{title}</Text>
        {on && <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.success }}>{s.m2.messages.using}</Text>}
      </View>
      <FillText
        parts={messageParts(id, work)}
        values={shopValues(shop)}
        labels={{ product: byWork(s.m2.shop.product, work), price: s.m2.messages.price, unit: s.m2.messages.unit, pickup: byWork(s.m2.shop.pickup, work), shop: s.m2.shop.name }}
        onBlank={onBlank}
        size={16}
      />
    </WhiteCard>
  );
}

// Practise here, part 2: greeting, away message and 3 quick replies (curriculum.md 2.2 step 5). No approved screen; uses M9 and M10 parts.
export function MessagesScreen({ id, beat, next, back }: LessonCtx) {
  const { shop, open, sheet } = useShopEditor();
  const onBlank = (key: string) => key !== 'shop' && open(key as ShopField);
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.m2.messages.see} icon="eye" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <LabelRow label={s.m2.practiseHere} meta={s.m2.noData} />
      <Title size={24} sub={s.m2.messages.sub}>
        {s.m2.messages.title}
      </Title>
      <MessageCard id="greeting" title={s.m2.messages.greeting} shop={shop} />
      <MessageCard id="away" title={s.m2.messages.away} shop={shop} />
      <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{s.m2.messages.quick}</Text>
      {(['price', 'pickup', 'payment'] as const).map((q) => (
        <MessageCard key={q} id={q} title={s.m2.messages.quickNames[q]} shop={shop} onBlank={onBlank} />
      ))}
      {sheet}
    </Screen>
  );
}

/** What customers would see: her practice shop profile (M10). Also used in My Kit and the 2.3 recap. */
export function ShopPreview({ a }: { a: Answers }) {
  const shop = a.shop;
  const work = workKind(a);
  const name = shop.name ?? a.ideas.find((i) => i.id === a.favouriteIdea)?.name ?? s.m2.preview.noName;
  const photo = a.photos.whole ?? a.photos.close;
  const cat = CATEGORIES.find((c) => c.id === shop.category);
  return (
    <View style={[{ alignItems: 'center', gap: 8, paddingVertical: 20, paddingHorizontal: 16, borderRadius: 28, backgroundColor: colors.white }, shadow.card]}>
      <View style={{ width: 84, height: 84, borderRadius: 42, backgroundColor: colors.coralBg, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        {photo ? <Image source={{ uri: photo }} style={{ width: 84, height: 84 }} contentFit="cover" /> : <Icon name={categoryIcon(shop.category)} size={40} color={colors.coral} />}
      </View>
      <Text style={{ fontFamily: fonts[900], fontSize: 22, lineHeight: 27, color: colors.plum, textAlign: 'center' }}>{name}</Text>
      {cat && (
        <View style={{ paddingVertical: 3, paddingHorizontal: 10, borderRadius: 999, backgroundColor: colors.chipDim }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{s.m2.shop.categories[cat.id]}</Text>
        </View>
      )}
      {shop.product ? (
        <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.ink, textAlign: 'center' }}>{aboutText(shop, work)}</Text>
      ) : null}
      {(shop.pickup || shop.hours) && (
        <View style={{ alignSelf: 'stretch', gap: 8, marginTop: 4, paddingTop: 12, borderTopWidth: 2, borderTopColor: colors.chipDim }}>
          {shop.pickup ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Icon name="pin" size={18} color={colors.ink} />
              <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{byWork(s.m2.preview.pickup, work)(shop.pickup)}</Text>
            </View>
          ) : null}
          {shop.hours ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Icon name="clock" size={18} color={colors.ink} />
              <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{shop.hours}</Text>
            </View>
          ) : null}
        </View>
      )}
    </View>
  );
}

function GreetingBubble({ shop }: { shop: Shop }) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{s.m2.preview.greeting}</Text>
      <View style={{ alignSelf: 'flex-end', maxWidth: 300, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, borderBottomRightRadius: 6, backgroundColor: colors.plum }}>
        <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.white }}>{fillPlain(messageParts('greeting'), shopValues(shop))}</Text>
      </View>
    </View>
  );
}

// M10 (Show): this is what customers see. "Do it for real" is optional; "Save" goes on to Feel.
export function ShopPreviewScreen({ id, beat, next, back, jump }: LessonCtx) {
  const a = useStore((st) => st.answers);
  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={s.m2.preview.forReal} icon="link" onPress={next} />
            <PrimaryButton label={s.m2.preview.save} icon="check" onPress={() => jump('feel')} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24}>{s.m2.preview.title}</Title>
      <ShopPreview a={a} />
      {a.shop.messages.includes('greeting') && <GreetingBubble shop={a.shop} />}
      {a.shop.screenshot && <Screenshot uri={a.shop.screenshot} title={s.m2.preview.realShot} />}
      <PrivateNote text={s.m2.preview.privateNote} />
    </Screen>
  );
}

export function Screenshot({ uri, title }: { uri: string; title: string }) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{title}</Text>
      <Image source={{ uri }} style={{ width: '100%', aspectRatio: 0.6, maxHeight: 420, borderRadius: 18, backgroundColor: colors.chipDim }} contentFit="contain" accessibilityLabel={title} />
    </View>
  );
}

// M11 (optional): do it for real. Links to the app and the official guide, and our steps for days 1 to 3.
export function RealShopScreen({ id, beat, next, back }: LessonCtx) {
  const shop = useStore((st) => st.answers.shop);
  const setShop = useSetShop();
  const [open, setOpen] = useState<number | null>(null);
  const days = shop.realDays ?? [];
  const values = shopValues(shop);
  const work = useWork();
  const toggleDay = (d: number) => {
    const on = days.includes(d);
    const realDays = on ? days.filter((x) => x !== d) : [...days, d];
    setShop({ realDays, real: realDays.length > 0 || !!shop.screenshot });
  };

  // What to copy into the real app on each day.
  const copies: string[][] = [
    [shop.name, shop.product ? aboutText(shop, work) : undefined, shop.hours, shop.pickup].filter((x): x is string => !!x),
    (['greeting', 'away'] as const).map((q) => fillPlain(messageParts(q, work), values)),
    (['price', 'pickup', 'payment'] as const).map((q) => fillPlain(messageParts(q, work), values)),
  ];

  return (
    <Screen
      bottom={
        <BottomBar>
          <ScreenshotButton
            primary
            uri={shop.screenshot}
            onPicked={(uri) => {
              setShop({ screenshot: uri, real: true });
              next();
            }}
          />
          <TextButton label={shop.screenshot ? s.common.next : s.m2.real.skip} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <LabelRow label={s.m2.forReal} meta={s.m2.optionalData} />
      <Title size={24}>{s.m2.real.title}</Title>
      <Note icon="warn" text={s.m2.real.readFirst} />
      <LinkRow icon="phone" title={s.m2.getApp} sub={s.m2.opensStore} url={LINKS.waBusinessApp} primary />
      <LinkRow icon="book" title={s.m2.real.guide} sub={s.m2.real.guideSub} url={LINKS.waBusinessGuide} />
      <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{s.m2.ourSteps}</Text>
      <View style={{ gap: 8 }}>
        {s.m2.real.days.map((d, i) => {
          const on = days.includes(i);
          return (
            <View key={d.day} style={[{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, paddingLeft: 12, paddingRight: 6, borderRadius: 18, backgroundColor: colors.white }, shadow.card]}>
              <TickBox on={on} label={s.m2.real.dayLabel(d.day, d.title)} onPress={() => toggleDay(i)} />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${s.m2.showMe}: ${s.m2.real.dayLabel(d.day, d.title)}`}
                onPress={() => {
                  tap();
                  setOpen(i);
                }}
                style={{ flex: 1, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={{ width: 46, fontFamily: fonts[900], fontSize: 13, color: colors.coralText }}>{d.day}</Text>
                <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, color: colors.ink }}>{d.title}</Text>
                <Icon name="arrow" size={18} color={colors.muted} />
              </Pressable>
            </View>
          );
        })}
      </View>
      <Note icon="screen" tone="lilac" text={s.m2.real.note} />
      {shop.screenshot && <Screenshot uri={shop.screenshot} title={s.m2.myScreenshot} />}
      {open !== null && (
        <ShowMeSheet
          visible
          onClose={() => setOpen(null)}
          onDone={() => !days.includes(open) && toggleDay(open)}
          title={s.m2.real.dayLabel(s.m2.real.days[open].day, s.m2.real.days[open].title)}
          steps={s.m2.real.daySteps[open]}
          extra={
            copies[open].length > 0 ? (
              <View style={{ gap: 8 }}>
                <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{s.m2.real.copyThese}</Text>
                {copies[open].map((c) => (
                  <WhiteCard key={c} style={{ gap: 8, paddingVertical: 10 }}>
                    <Text style={{ fontFamily: fonts[800], fontSize: 15, lineHeight: 21, color: colors.ink }}>{c}</Text>
                    <CopyButton text={c} />
                  </WhiteCard>
                ))}
              </View>
            ) : undefined
          }
        />
      )}
    </Screen>
  );
}
