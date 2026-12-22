import * as ImagePicker from 'expo-image-picker';
import { useVideoPlayer, VideoView } from 'expo-video';
import { ComponentRef, useEffect, useRef, useState } from 'react';
import { Platform, Pressable, Text, TextInput, View } from 'react-native';

import {
  BottomBar,
  DashedButton,
  Eyebrow,
  Field,
  Icon,
  IconName,
  ListenButton,
  PlayBar,
  PrimaryButton,
  RecordPanel,
  Screen,
  SecondaryButton,
  Sheet,
  SoonBubble,
  tap,
  TextButton,
  Title,
  TopBar,
  useSoon,
  useVoice,
  VoiceSheet,
  plain,
  wordJustTapped,
  WatchedStrip,
  Words,
  WordTip,
} from '@/components';
import { hasRoom, keepMedia, removeMedia } from '@/files';
import { s } from '@/strings';
import { Answers, Customer, CustomerTag, SalesPath, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from '../engine';
import { byWork } from '../work';
import { CopyButton, Dot, Pill } from '../m2/ui';
import { AmountSheet, Feedback, TeachCard } from '../m3/ui';
import { plural, rm } from '../m3/money';
import {
  AddButton,
  Box,
  capture,
  CustomerRow,
  DeleteSheet,
  endText,
  Label,
  LengthSlider,
  lengthText,
  M4Note,
  newId,
  NumberBox,
  OwnLengthSheet,
  PlanLine,
  ProductCardView,
  RemoveButton,
  SalesInfo,
  salesInfo,
  shareImage,
  TextSheet,
  useSales,
  Tip,
} from './ui';

// Lesson 4.1 Plan a small test (curriculum.md section 6). Screens S2 to S10, and S4b.

const M = s.m4;

function useSet() {
  return useStore((st) => st.setAnswers);
}

function Next({ onPress, label: text = s.common.next, icon = 'arrow', disabled }: { onPress: () => void; label?: string; icon?: IconName; disabled?: boolean }) {
  return (
    <BottomBar>
      <PrimaryButton label={text} icon={icon} onPress={onPress} disabled={disabled} />
    </BottomBar>
  );
}

// Recap: her Business Kit so far: idea, shop, poster, price (curriculum.md 4.1 step 1).
export function KitRecap({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const r = M.kitRecap;
  const idea = a.ideas.find((i) => i.id === a.favouriteIdea)?.name;
  const price = a.priceSheet.price !== undefined && !a.priceSheet.mariam ? rm(a.priceSheet.price) : a.shop.price ? `RM${a.shop.price}` : undefined;
  const rows: [IconName, string, string | undefined][] = [
    ['bulb', r.idea, idea],
    ['shop', r.shop, a.shop.name],
    ['image', r.poster, a.poster.saved ? (a.poster.product ?? r.poster) : undefined],
    ['tag', r.price, price],
  ];
  const any = rows.some(([, , v]) => v);
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Eyebrow size={15}>{s.recap.eyebrow}</Eyebrow>
      <Title size={24} sub={r.sub}>
        {r.title}
      </Title>
      <Box style={{ gap: 0, paddingVertical: 6 }}>
        {rows.map(([icon, name, value], i) => (
          <PlanLine key={name} icon={icon} label={name} value={value ?? r.none} last={i === rows.length - 1} />
        ))}
      </Box>
      {!any && <M4Note icon="star" tone="rose" text={r.empty} />}
    </Screen>
  );
}

// S2: Where are you now? Start selling, learning for now, or a service. She can change it later.
// TODO: check with CSB — what learners may legally do (selling, services); the app gives no legal advice until CSB confirms.
export function PathScreen({ id, beat, next, back }: LessonCtx) {
  const path = useStore((st) => st.answers.path);
  const set = useSet();
  return (
    <Screen bottom={<Next onPress={next} disabled={!path} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={M.path.sub}>
        {M.path.title}
      </Title>
      <PathChoices path={path} onPick={(p) => set({ path: p })} />
      <PathFeedback path={path} />
    </Screen>
  );
}

export function PathChoices({ path, onPick }: { path?: SalesPath; onPick: (p: SalesPath) => void }) {
  return (
    <View style={{ gap: 10 }}>
      {(Object.keys(M.path.choices) as SalesPath[]).map((p) => {
        const [icon, t, d] = M.path.choices[p];
        return <ChoiceCard key={p} icon={icon as IconName} title={t} sub={d} on={path === p} onPress={() => onPick(p)} />;
      })}
    </View>
  );
}

export function PathFeedback({ path }: { path?: SalesPath }) {
  if (!path) return null;
  const [head, text] = path === 'learn' ? [M.path.learnHead, M.path.learnText] : path === 'service' ? [M.path.serviceHead, M.path.serviceText] : [M.path.sellHead, M.path.sellText];
  return <Feedback head={head} text={text} />;
}

/** A picture choice card (icon, title, small line), tick when picked. */
export function ChoiceCard({ icon, title, sub, on, onPress }: { icon: IconName; title: string; sub?: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="radio"
      aria-selected={on}
      accessibilityLabel={sub ? `${plain(title)}. ${plain(sub)}` : plain(title)}
      onPress={() => {
        if (wordJustTapped()) return;
        tap();
        onPress();
      }}
      style={[
        { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 20, backgroundColor: on ? colors.accentBg : colors.white },
        shadow.card,
        on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
      ]}>
      <Dot icon={icon} bg="#E7DDF4" color={colors.plum} />
      <View style={{ flex: 1, gap: 1 }}>
        <Words inButton style={{ fontFamily: fonts[900], fontSize: 15, lineHeight: 20, color: colors.ink }}>{title}</Words>
        {sub ? <Words inButton style={{ fontFamily: fonts[700], fontSize: 13, lineHeight: 17, color: colors.muted }}>{sub}</Words> : null}
      </View>
      {on && <Icon name="check" size={20} strokeWidth={3} color={colors.ink} />}
    </Pressable>
  );
}

// S3: Start small. Teaching cards (curriculum.md 4.1 step 3).
export function SmallScreen({ id, beat, next, back }: LessonCtx) {
  const { service } = useSales();
  const cards = service ? M.small.serviceCards : M.small.cards;
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <WatchedStrip text={`${s.lesson.watch['4.1'][0]} · 2 min`} onPress={back} />
      <Title size={24}>{M.small.title}</Title>
      <View style={{ gap: 10 }}>
        {cards.map(([icon, t, d]) => (
          <TeachCard key={t} icon={icon as IconName} title={t} text={d} right={<ListenButton flat size={40} label={`${s.common.listen}: ${t.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, '$1')}`} />} />
        ))}
      </View>
      <WordTip />
    </Screen>
  );
}

// S4 and S4b: My product card. Practice: Mariam's words to pick. Her own: an empty list, she adds at least 2.
export function ProductScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const set = useSet();
  const info = salesInfo(a);
  const ref = useRef<ComponentRef<typeof View>>(null);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState('');
  const [editName, setEditName] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const card = a.productCard;
  const words = card.words;
  const setCard = (patch: Partial<typeof card>) => set((x) => ({ productCard: { ...x.productCard, ...patch } }));
  const [saying, setSaying] = useState(false);
  // Typing is never the only way: 2 words, or her voice. Or skip for now.
  const ready = info.practice || words.length >= 2 || !!card.voice;

  const addWord = () => {
    const w = draft.trim();
    if (w && words.length < 5 && !words.some((x) => x.toLowerCase() === w.toLowerCase())) setCard({ words: [...words, w], saved: false });
    setDraft('');
    setAdding(false);
  };
  const toggleMariam = (w: string) => {
    const cur = info.words;
    const nextWords = cur.includes(w) ? cur.filter((x) => x !== w) : cur.length < 3 ? [...cur, w] : cur;
    setCard({ mariamWords: nextWords });
  };
  const save = async () => {
    const image = await capture(ref);
    setCard({ image: image && hasRoom(image) ? image : card.image, saved: true });
    next();
  };
  const share = async () => {
    setMsg(null);
    const image = await capture(ref);
    if (image) setCard({ image: hasRoom(image) ? image : card.image, saved: true });
    if (!image || !(await shareImage(image, 'product-card.png'))) setMsg(M.card.cantShare);
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={M.card.share} icon="share" onPress={share} disabled={!ready} />
            <PrimaryButton label={M.card.save} icon="check" onPress={save} disabled={!ready} />
          </View>
          {!ready && <TextButton label={s.common.skip} onPress={next} />}
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={info.practice ? M.card.subMariam : M.card.subOwn}>
        {M.card.title}
      </Title>
      <View ref={ref} collapsable={false} style={{ padding: 2, backgroundColor: colors.bg }}>
        <ProductCardView info={info} />
      </View>
      {!info.practice && <TextButton label={M.card.name} icon="pencil" color={colors.plum} onPress={() => setEditName(true)} />}

      {info.practice ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {M.card.mariamWords.map((w) => (
            <WordChip key={w} text={w} on={info.words.includes(w)} onPress={() => toggleMariam(w)} />
          ))}
        </View>
      ) : (
        <>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {words.map((w) => (
              <View key={w} style={{ height: 44, paddingLeft: 14, paddingRight: 6, borderRadius: 999, backgroundColor: colors.plum, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.white }}>{w}</Text>
                <RemoveButton light label={M.remove(w)} onPress={() => setCard({ words: words.filter((x) => x !== w), saved: false })} />
              </View>
            ))}
            {words.length < 5 && !adding && <AddButton small label={M.card.add} onPress={() => setAdding(true)} />}
          </View>
          {adding && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, height: 54, paddingLeft: 14, paddingRight: 6, borderRadius: 16, borderWidth: 2.5, borderColor: colors.accent, backgroundColor: colors.white }}>
              <TextInput
                value={draft}
                onChangeText={setDraft}
                autoFocus
                maxLength={30}
                returnKeyType="done"
                onSubmitEditing={addWord}
                accessibilityLabel={M.card.addLabel}
                placeholder={byWork(M.card.addHint, info.work)}
                placeholderTextColor="#9A84A3"
                style={{ flex: 1, minWidth: 0, height: 50, fontFamily: fonts[800], fontSize: 16, color: colors.ink }}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={M.card.add}
                disabled={!draft.trim()}
                onPress={() => {
                  tap();
                  addWord();
                }}
                style={{ height: 44, paddingHorizontal: 14, borderRadius: 999, backgroundColor: colors.plum, alignItems: 'center', justifyContent: 'center', opacity: draft.trim() ? 1 : 0.45 }}>
                <Text style={{ fontFamily: fonts[900], fontSize: 14, color: colors.white }}>{M.card.add}</Text>
              </Pressable>
            </View>
          )}
          {card.voice ? (
            <View style={{ gap: 6 }}>
              <PlayBar uri={card.voice} label={M.card.sayTitle} />
              <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.success }}>{M.card.said}</Text>
            </View>
          ) : null}
          <View style={{ flexDirection: 'row' }}>
            <DashedButton label={card.voice ? M.card.sayAgain : M.card.say} icon="mic" onPress={() => setSaying(true)} />
          </View>
          <Tip icon="mic" text={M.card.mic} />
          {words.length >= 5 ? (
            <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{M.card.max}</Text>
          ) : !card.voice && M.card.need(words.length) ? (
            <Text accessibilityLiveRegion="polite" style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>
              {M.card.need(words.length)}
            </Text>
          ) : null}
        </>
      )}
      <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted }}>{byWork(M.card.only, info.work)}</Text>
      {msg && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>{msg}</Text>}
      {saying && (
        <VoiceSheet
          title={M.card.sayTitle}
          sub={M.card.saySub}
          saved={card.voice}
          onClose={() => setSaying(false)}
          onKeep={(uri) => {
            setCard({ voice: uri });
            setSaying(false);
          }}
          onDelete={() => setCard({ voice: undefined })}
        />
      )}
      <NameSheet visible={editName} info={info} onClose={() => setEditName(false)} onSave={(name, product) => setCard({ name, product, saved: false })} />
    </Screen>
  );
}

function WordChip({ text, on, onPress }: { text: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      aria-checked={on}
      accessibilityLabel={text}
      onPress={() => {
        tap();
        onPress();
      }}
      style={[{ height: 44, paddingHorizontal: 12, borderRadius: 999, backgroundColor: on ? colors.plum : colors.white, flexDirection: 'row', alignItems: 'center', gap: 4 }, shadow.card]}>
      {on && <Icon name="check" size={14} strokeWidth={3} color={colors.white} />}
      <Text style={{ fontFamily: fonts[800], fontSize: 14, color: on ? colors.white : colors.plum }}>{text}</Text>
    </Pressable>
  );
}

/** Change the name on the card and what the product is. */
function NameSheet({ visible, info, onClose, onSave }: { visible: boolean; info: SalesInfo; onClose: () => void; onSave: (name: string, product: string) => void }) {
  const [name, setName] = useState(info.name);
  const [product, setProduct] = useState(info.product);
  const [shown, setShown] = useState(false);
  if (visible !== shown) {
    setShown(visible);
    if (visible) {
      setName(info.name);
      setProduct(info.hasProduct ? info.product : '');
    }
  }
  return (
    <Sheet visible={visible} onClose={onClose} title={M.card.name}>
      <Label text={M.card.name} />
      <Field value={name} onChangeText={setName} maxLength={30} accessibilityLabel={M.card.name} placeholder={M.card.nameHint} />
      <Label text={M.card.product} />
      <Field value={product} onChangeText={setProduct} maxLength={40} accessibilityLabel={M.card.product} placeholder={M.card.productHint} />
      <PrimaryButton
        label={s.m2.save}
        icon="check"
        grow={false}
        disabled={!name.trim() || !product.trim()}
        onPress={() => {
          onSave(name.trim(), product.trim());
          onClose();
        }}
      />
    </Sheet>
  );
}

// S5: My first customers. Nicknames and a picture tag only.
export function CustomersScreen({ id, beat, next, back }: LessonCtx) {
  const customers = useStore((st) => st.answers.customers);
  const practice = useStore((st) => st.answers.path === 'learn');
  const set = useSet();
  const [adding, setAdding] = useState(false);

  // Practice: start with Mariam's 3 made-up customers, which she can change.
  useEffect(() => {
    if (practice && customers.length === 0)
      set({ customers: M.customers.samples.map(([nick, tag], i) => ({ id: `c${i}`, nick, tag: tag as CustomerTag })) });
  }, [practice, customers.length, set]);

  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={M.customers.sub}>
        {M.customers.title}
      </Title>
      <View style={{ gap: 8 }}>
        {customers.map((c) => (
          <CustomerRow key={c.id} c={c} onRemove={() => set((a) => ({ customers: a.customers.filter((x) => x.id !== c.id) }))} />
        ))}
        {customers.length < 5 ? <AddButton label={M.customers.add} onPress={() => setAdding(true)} /> : <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{M.customers.max}</Text>}
      </View>
      <M4Note icon="lock" tone="rose" text={M.customers.private} />
      <Tip text={M.customers.tip} />
      <AddCustomerSheet visible={adding} onClose={() => setAdding(false)} onAdd={(c) => set((a) => ({ customers: [...a.customers, c].slice(0, 5) }))} />
    </Screen>
  );
}

function AddCustomerSheet({ visible, onClose, onAdd }: { visible: boolean; onClose: () => void; onAdd: (c: Customer) => void }) {
  const [nick, setNick] = useState('');
  const [tag, setTag] = useState<CustomerTag>('neighbour');
  const close = () => {
    setNick('');
    setTag('neighbour');
    onClose();
  };
  return (
    <Sheet visible={visible} onClose={close} title={M.customers.addTitle} sub={M.customers.private}>
      <Label text={M.customers.nick} />
      <Field value={nick} onChangeText={setNick} maxLength={24} autoFocus accessibilityLabel={M.customers.nick} placeholder={M.customers.nickHint} />
      <Label text={M.customers.tag} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {(Object.keys(M.customers.tags) as CustomerTag[]).map((t) => {
          const [icon, name] = M.customers.tags[t];
          return <Pill key={t} label={name} icon={icon as IconName} grow={false} on={tag === t} onPress={() => setTag(t)} />;
        })}
      </View>
      <PrimaryButton
        label={M.customers.save}
        icon="check"
        grow={false}
        disabled={!nick.trim()}
        onPress={() => {
          onAdd({ id: newId(), nick: nick.trim(), tag });
          close();
        }}
      />
    </Sheet>
  );
}

/** Who buys: her first customers' tags ("Neighbour, CSB group"), or a default. */
export function whoText(a: Answers) {
  if (a.plan.who) return a.plan.who;
  const tags = [...new Set(a.customers.map((c) => M.customers.tags[c.tag][1]))];
  return tags.length ? tags.join(', ') : M.plan.whoDefault;
}

/** The goal as words: "Sell 10 jars", or "10 customers" for a service. */
export const goalText = (info: SalesInfo) => (info.service ? M.plan.goalService(info.goal) : M.plan.goalText(info.goal, plural(info.unit, info.goal)));

type PlanEdit = 'product' | 'who' | 'hear' | 'price' | 'goal' | 'batch' | null;

// S6: My plan card, filled in from earlier lessons. She checks and changes each line.
export function PlanScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const set = useSet();
  const info = salesInfo(a);
  const [edit, setEdit] = useState<PlanEdit>(null);
  const setPlan = (patch: Partial<Answers['plan']>) => set((x) => ({ plan: { ...x.plan, ...patch } }));
  return (
    <Screen bottom={<Next onPress={() => (setPlan({ checked: true }), next())} label={M.plan.ok} icon="check" />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={M.plan.sub}>
        {M.plan.title}
      </Title>
      <PlanCard a={a} info={info} onEdit={setEdit} />
      <WordTip />
      <TextSheet visible={edit === 'product'} title={info.service ? M.plan.whatService : M.plan.what} value={a.plan.product ?? info.product} onClose={() => setEdit(null)} onSave={(v) => setPlan({ product: v })} max={60} />
      <TextSheet visible={edit === 'who'} title={M.plan.who} value={whoText(a)} onClose={() => setEdit(null)} onSave={(v) => setPlan({ who: v })} max={60} />
      <TextSheet visible={edit === 'hear'} title={M.plan.hear} value={a.plan.hear ?? M.plan.hearDefault} onClose={() => setEdit(null)} onSave={(v) => setPlan({ hear: v })} max={60} />
      <AmountSheet
        visible={edit === 'price'}
        title={s.m3.sheet.price}
        value={info.price}
        onClose={() => setEdit(null)}
        onSave={(v) => set((x) => ({ priceSheet: { ...x.priceSheet, price: v, mariam: false } }))}
      />
      <AmountSheet count visible={edit === 'goal'} title={M.plan.goalTitle} sub={M.plan.goalSub} value={info.goal} quick={[5, 10, 20]} onClose={() => setEdit(null)} onSave={(v) => setPlan({ goal: v })} />
      <AmountSheet count visible={edit === 'batch'} title={M.plan.batchTitle} sub={M.plan.batchSub(info.goal)} value={info.batch} quick={[info.goal]} onClose={() => setEdit(null)} onSave={(v) => setPlan({ batch: v })} />
    </Screen>
  );
}

/** The plan card (4.1 Show, 4.2 recap, My Kit). onEdit makes each line tappable. */
export function PlanCard({ a, info, onEdit }: { a: Answers; info: SalesInfo; onEdit?: (k: Exclude<PlanEdit, null>) => void }) {
  const edit = (k: Exclude<PlanEdit, null>) => (onEdit ? () => onEdit(k) : undefined);
  const practiceEdit = info.practice ? undefined : edit;
  const price = info.price !== undefined ? M.plan.priceText(rm(info.price), info.cost1 !== undefined ? rm(info.cost1) : undefined) : M.plan.priceNone;
  return (
    <Box style={{ gap: 0, paddingTop: 6, paddingBottom: 12 }}>
      <PlanLine icon={info.icon} label={info.service ? M.plan.whatService : M.plan.what} from={M.from('1.2')} value={a.plan.product ?? info.product} onPress={practiceEdit?.('product')} />
      <PlanLine icon="users" label={M.plan.who} from={M.from('4.1')} value={info.practice ? s.m4.customers.samples.map(([, t]) => M.customers.tags[t as CustomerTag][1]).join(', ') : whoText(a)} onPress={practiceEdit?.('who')} />
      <PlanLine icon="tag" label={M.plan.price} from={M.from('3.2')} value={price} onPress={practiceEdit?.('price')} />
      <PlanLine icon="chat" label={M.plan.hear} from={M.from('2.4')} value={a.plan.hear ?? M.plan.hearDefault} onPress={practiceEdit?.('hear')} last />
      <View style={{ flexDirection: 'row', gap: 8, paddingTop: 10 }}>
        <NumberBox label={M.plan.goal} value={goalText(info)} tone="coral" onPress={edit('goal')} />
        {!info.service && <NumberBox label={M.plan.batch} value={M.plan.batchText(info.batch)} tone="rose" onPress={edit('batch')} />}
      </View>
    </Box>
  );
}

// S7 and S8: How long is my launch? A week slider, 2 weeks by default, or her own time.
export function LengthScreen({ id, beat, next, back }: LessonCtx) {
  const days = useStore((st) => st.answers.launchDays);
  const practice = useStore((st) => st.answers.path === 'learn');
  const { service } = useSales();
  const set = useSet();
  const [own, setOwn] = useState(false);
  const weeks = days % 7 === 0;
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={practice ? undefined : service ? M.length.subService : M.length.sub}>
        {M.length.title}
      </Title>
      {practice ? (
        <M4Note icon="calendar" tone="rose" text={`${M.length.practiceTitle}: ${M.length.practiceText}`} />
      ) : (
        <>
          <View style={[{ alignItems: 'center', gap: 4, paddingTop: 22, paddingHorizontal: 16, paddingBottom: 14, borderRadius: 28, backgroundColor: colors.white }, shadow.card]}>
            <Text accessibilityLiveRegion="polite" style={{ fontFamily: fonts[900], fontSize: 52, lineHeight: 58, color: colors.coral }}>
              {weeks ? days / 7 : days}
            </Text>
            <Text style={{ fontFamily: fonts[900], fontSize: 18, color: colors.plum }}>{lengthText(days).replace(/^\d+ /, '')}</Text>
            <View style={{ alignSelf: 'stretch', marginTop: 10 }}>
              <LengthSlider days={days} onChange={(d) => set({ launchDays: d })} onOwn={() => setOwn(true)} />
            </View>
          </View>
          <Box style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Dot icon="calendar" bg="#DDF0E5" color="#2F7A55" />
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 21, color: colors.ink }}>
              {M.length.tasks} {M.length.ends(endText(days))}
            </Text>
          </Box>
          <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted, textAlign: 'center' }}>{M.length.later}</Text>
        </>
      )}
      <OwnLengthSheet visible={own} days={days} onClose={() => setOwn(false)} onSave={(d) => set({ launchDays: d })} />
    </Screen>
  );
}

// ---- My advert (curriculum.md 4.1 step 8) ----

/** The 5 advert blocks: her changes, or filled in from her product card and price sheet (Mariam's on the practice path). */
export function advertBlocks(a: Answers, info = salesInfo(a)): string[] {
  const A = M.advert;
  const auto = info.practice
    ? [...A.mariam]
    : [
        info.hasProduct ? A.hello(info.short) : A.helloAny,
        info.hasProduct ? byWork(A.sell, info.work)(info.short) : '',
        A.special(info.words),
        info.price !== undefined ? A.price(info.unit, rm(info.price), info.bundle ? A.bundle(info.bundle.n, rm(info.bundle.price)) : undefined) : '',
        byWork(A.order, info.work)(info.pickup),
      ];
  return auto.map((t, i) => a.advert.blocks[i] ?? t);
}

export const advertText = (a: Answers) => advertBlocks(a).filter(Boolean).join(' ');

// S9: build my advert: 5 blocks, each can change.
export function AdvertScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const set = useSet();
  const [edit, setEdit] = useState<number | null>(null);
  const [hint, showHint] = useSoon();
  const blocks = advertBlocks(a);
  return (
    <Screen bottom={<Next onPress={next} label={M.advert.record} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10, zIndex: 5 }}>
        <View style={{ flex: 1 }}>
          <Title size={24}>{M.advert.title}</Title>
        </View>
        <View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={M.advert.hearMariam}
            onPress={showHint}
            style={{ height: 44, paddingHorizontal: 12, borderRadius: 999, backgroundColor: colors.coralBg, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Icon name="play" size={14} color={colors.coralText} />
            <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>{M.advert.hearMariam}</Text>
          </Pressable>
          {hint && <SoonBubble text={M.advert.mariamSoon} style={{ right: 0, top: 50, width: 200 }} />}
        </View>
      </View>
      <Text style={{ marginTop: -8, fontFamily: fonts[700], fontSize: 15, color: colors.muted }}>{M.advert.sub}</Text>
      <View style={{ gap: 8 }}>
        {blocks.map((t, i) => (
          <Pressable
            key={i}
            accessibilityRole="button"
            accessibilityLabel={`${i + 1}. ${M.advert.parts[i]}: ${t || M.advert.empty}. ${M.edit}`}
            onPress={() => {
              tap();
              setEdit(i);
            }}
            style={[{ flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 18, backgroundColor: colors.white }, shadow.card]}>
            <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: colors.plum, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 14, color: colors.white }}>{i + 1}</Text>
            </View>
            <View style={{ flex: 1, gap: 1 }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 12, letterSpacing: 0.5, color: colors.coralText }}>{M.advert.parts[i].toUpperCase()}</Text>
              <Text style={{ fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: t ? colors.ink : colors.muted }}>{t || M.advert.empty}</Text>
            </View>
            <Icon name="pencil" size={16} color={colors.muted} />
          </Pressable>
        ))}
      </View>
      <TextSheet
        visible={edit !== null}
        title={edit !== null ? M.advert.parts[edit] : ''}
        value={edit !== null ? blocks[edit] : ''}
        onClose={() => setEdit(null)}
        onSave={(v) => edit !== null && set((x) => ({ advert: { ...x.advert, blocks: { ...x.advert.blocks, [edit]: v } } }))}
      />
    </Screen>
  );
}

/** Film a short video with the phone's camera (Expo Go: expo-image-picker). */
async function filmVideo(): Promise<{ uri?: string; error?: string }> {
  try {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return { error: M.record.needCamera };
    const res = await ImagePicker.launchCameraAsync({ mediaTypes: ['videos'], videoMaxDuration: 60, quality: 0.5 as unknown as ImagePicker.UIImagePickerControllerQualityType });
    if (res.canceled || !res.assets[0]) return {};
    return { uri: res.assets[0].uri };
  } catch {
    return { error: M.record.cantFilm };
  }
}

/** Move a new video into the app's own folder. */
async function keepVideo(uri: string) {
  // On the web a video is too big to keep in the browser's storage, so it is kept only until the page closes.
  if (Platform.OS === 'web') return uri;
  const kept = await keepMedia(uri, 'video');
  if (kept) removeMedia(uri);
  return kept;
}

export function VideoPlayer({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri);
  return (
    <View accessibilityLabel={M.record.watch} style={{ borderRadius: 20, overflow: 'hidden', backgroundColor: colors.ink }}>
      <VideoView player={player} nativeControls contentFit="contain" style={{ width: '100%', height: 220 }} />
    </View>
  );
}

// S10 (Show): video or voice note, or Not now (the words are kept to copy).
export function RecordScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const set = useSet();
  const advert = a.advert;
  const [mode, setMode] = useState<'video' | 'voice'>(advert.mode === 'video' ? 'video' : 'voice');
  const v = useVoice(60, advert.recording);
  const [video, setVideo] = useState<string | undefined>(advert.video);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [asking, setAsking] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const text = advertText(a);

  const save = async () => {
    if (mode === 'voice' && v.uri && v.uri !== advert.recording) {
      const kept = await v.keep();
      if (!kept) return;
      removeMedia(advert.recording);
      set((x) => ({ advert: { ...x.advert, mode: 'voice', recording: kept } }));
    } else if (mode === 'voice' && v.uri) {
      set((x) => ({ advert: { ...x.advert, mode: 'voice' } }));
    } else if (mode === 'voice' && !v.uri && advert.recording) {
      removeMedia(advert.recording);
      set((x) => ({ advert: { ...x.advert, mode: 'text', recording: undefined } }));
    } else if (mode === 'video' && video) {
      if (video !== advert.video) {
        setSaving(true);
        const kept = await keepVideo(video).catch(() => null);
        setSaving(false);
        if (!kept) return setError(M.record.cantSave);
        removeMedia(advert.video);
        setVideo(kept);
        set((x) => ({ advert: { ...x.advert, mode: 'video', video: kept } }));
      } else {
        set((x) => ({ advert: { ...x.advert, mode: 'video' } }));
      }
    } else {
      set((x) => ({ advert: { ...x.advert, mode: x.advert.mode ?? 'text' } }));
    }
    next();
  };
  /** A video she filmed but did not save. It should not stay on a shared phone. */
  const dropUnsaved = () => {
    if (video && video !== advert.video) removeMedia(video);
  };
  const notNow = () => {
    dropUnsaved();
    setVideo(advert.video);
    set((x) => ({ advert: { ...x.advert, mode: x.advert.recording || x.advert.video ? x.advert.mode : 'text' } }));
    next();
  };
  const film = async () => {
    setError(null);
    const r = await filmVideo();
    if (r.error) setError(r.error);
    if (!r.uri) return;
    dropUnsaved();
    setDeleted(false);
    setVideo(r.uri);
  };
  // Delete means no video is left: the one on screen, and an older saved one she filmed over.
  const deleteVideo = () => {
    dropUnsaved();
    removeMedia(advert.video);
    setVideo(undefined);
    setError(null);
    setDeleted(true);
    set(({ advert: x }) => ({ advert: { ...x, video: undefined, mode: x.mode === 'video' ? (x.recording ? 'voice' : 'text') : x.mode } }));
  };
  const canSave = mode === 'voice' ? !v.recording : !!video && !saving;

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={M.record.notNow} onPress={notNow} />
            <PrimaryButton label={M.record.save} icon="check" onPress={save} disabled={!canSave} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={M.record.sub}>
        {M.record.title}
      </Title>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <BigChoice icon="video" title={M.record.video} sub={M.record.videoSub} on={mode === 'video'} onPress={() => setMode('video')} />
        <BigChoice icon="mic" title={M.record.voice} sub={M.record.voiceSub} on={mode === 'voice'} onPress={() => setMode('voice')} />
      </View>
      {mode === 'video' ? (
        <>
          <M4Note icon="hand" tone="rose" text={M.record.videoTip} />
          {video && <VideoPlayer uri={video} />}
          {deleted && (
            <Text accessibilityLiveRegion="polite" style={{ fontFamily: fonts[800], fontSize: 15, color: colors.muted, textAlign: 'center' }}>
              {M.record.deleted}
            </Text>
          )}
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {video && <SecondaryButton label={s.common.delete} icon="trash" onPress={() => setAsking(true)} disabled={saving} />}
            <SecondaryButton label={video ? M.record.filmAgain : M.record.film} icon="video" grow onPress={film} disabled={saving} />
          </View>
          {Platform.OS === 'web' && video ? <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{M.record.webVideo}</Text> : null}
          {error && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>{error}</Text>}
        </>
      ) : (
        <>
          <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted }}>{M.record.voiceGood}</Text>
          <Box>
            <RecordPanel v={v} privateText={M.record.private} />
          </Box>
        </>
      )}
      <Box style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{M.record.words}</Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{M.record.under}</Text>
        </View>
        <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.ink }}>{text}</Text>
        <CopyButton text={text} />
      </Box>
      <DeleteSheet visible={asking} title={M.record.deleteTitle} text={M.record.deleteText} onClose={() => setAsking(false)} onDelete={deleteVideo} />
    </Screen>
  );
}

function BigChoice({ icon, title, sub, on, onPress }: { icon: IconName; title: string; sub: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="radio"
      aria-selected={on}
      accessibilityLabel={`${title}. ${sub}`}
      onPress={() => {
        tap();
        onPress();
      }}
      style={[
        { flex: 1, alignItems: 'center', gap: 6, paddingVertical: 16, paddingHorizontal: 10, borderRadius: 26, backgroundColor: on ? colors.accentBg : colors.white },
        shadow.card,
        on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
      ]}>
      <Dot icon={icon} bg={colors.coralBg} color={colors.coralText} size={56} iconSize={28} />
      <Text style={{ fontFamily: fonts[900], fontSize: 18, color: colors.ink }}>{title}</Text>
      <Text style={{ fontFamily: fonts[700], fontSize: 13, lineHeight: 18, color: colors.muted, textAlign: 'center' }}>{sub}</Text>
    </Pressable>
  );
}

