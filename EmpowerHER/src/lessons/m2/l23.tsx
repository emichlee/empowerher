import { Image } from 'expo-image';
import { Asset, requestPermissionsAsync } from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import { ComponentRef, useRef, useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import Svg, { Ellipse, Path, Rect } from 'react-native-svg';
import { captureRef } from 'react-native-view-shot';

import { BottomBar, Eyebrow, Icon, IconName, PrimaryButton, Screen, SecondaryButton, Sheet, tap, TextButton, Title, TopBar, WatchedStrip } from '@/components';
import { hasRoom, keepMedia } from '@/files';
import { s } from '@/strings';
import { Answers, PhotoSlot, Poster, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from '../engine';
import { byWork, useWork, workKind } from '../work';
import { categoryIcon, ShopPreview, useShopName } from './l22';
import { LINKS } from './links';
import { CopyButton, Dot, FieldButton, FillSheet, fillPlain, FillText, LabelRow, Note, openLink, pickPhoto, Pill, SoonButton, WhiteCard, YELLOW_BG, YELLOW_CARD, YELLOW_ICON } from './ui';

// Lesson 2.3 Photos and poster (curriculum.md section 4). Screens M12 to M16.

// 2.3 Recap: her shop name card.
export function PhotoRecap({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const name = useShopName();
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Eyebrow size={15}>{s.recap.eyebrow}</Eyebrow>
      <Title size={24} sub={name ? s.m2.photoRecap.sub : s.m2.photoRecap.none}>
        {s.m2.photoRecap.title}
      </Title>
      {name ? <ShopPreview a={a} /> : null}
    </Screen>
  );
}

// ---- Which photo is better? Drawn examples of a jar, following the product photo rules. ----

export function Jar({ w = 96, good = true }: { w?: number; good?: boolean }) {
  return (
    <Svg width={w} height={Math.round(w * 1.15)} viewBox="0 0 100 115">
      <Ellipse cx={50} cy={110} rx={38} ry={5} fill={`rgba(0,0,0,${good ? 0.12 : 0.35})`} />
      <Rect x={22} y={8} width={56} height={16} rx={4} fill={good ? '#7A3B8C' : '#4A2F52'} />
      <Rect x={16} y={22} width={68} height={86} rx={14} fill={good ? '#D04530' : '#8E3A2A'} />
      <Rect x={24} y={48} width={52} height={30} rx={6} fill={good ? '#FFF4E0' : '#B9A98F'} />
      <Path d="M32 58h36M32 67h24" stroke={good ? '#A33A22' : '#6B5A40'} strokeWidth={4} strokeLinecap="round" />
    </Svg>
  );
}

/** One photo in a pair: pair 0 window vs flash, 1 plain vs busy background, 2 soft light vs direct sun, 3 white card vs one dark side. */
function Scene({ pair, good }: { pair: number; good: boolean }) {
  const box = { height: 200, borderRadius: 20, overflow: 'hidden' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
  if (good)
    return (
      <View style={[box, { backgroundColor: '#FBF7F2' }]}>
        {pair !== 2 && <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 50, backgroundColor: 'rgba(255,255,255,0.85)' }} />}
        {pair === 3 && <View style={{ position: 'absolute', right: 8, top: 40, width: 14, height: 120, borderRadius: 3, backgroundColor: colors.white, ...shadow.tile }} />}
        <Jar />
      </View>
    );
  if (pair === 0)
    return (
      <View style={[box, { backgroundColor: '#3B2E22' }]}>
        <View style={{ position: 'absolute', left: 14, top: 20, width: 40, height: 60, borderRadius: 6, backgroundColor: '#5A4632' }} />
        <View style={{ position: 'absolute', right: 12, bottom: 16, width: 54, height: 30, borderRadius: 6, backgroundColor: '#6B4E7A' }} />
        <Jar good={false} />
        <View style={{ position: 'absolute', top: 92, width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.85)' }} />
      </View>
    );
  if (pair === 1)
    return (
      <View style={[box, { backgroundColor: '#E9D6C3' }]}>
        {[['#6B4E7A', 6, 10, 50, 70], ['#3E9B6E', 120, 20, 40, 90], ['#FFC65C', 20, 120, 60, 40], ['#D04530', 110, 140, 50, 50], ['#5B2A6E', 70, 4, 40, 30]].map(([c, l, t, w, h], i) => (
          <View key={i} style={{ position: 'absolute', left: l as number, top: t as number, width: w as number, height: h as number, borderRadius: 8, backgroundColor: c as string }} />
        ))}
        <Jar />
      </View>
    );
  if (pair === 2)
    return (
      <View style={[box, { backgroundColor: '#FFE9A8' }]}>
        <View style={{ position: 'absolute', left: 70, top: 120, width: 110, height: 30, borderRadius: 15, backgroundColor: 'rgba(40,20,0,0.55)', transform: [{ rotate: '-20deg' }] }} />
        <Jar />
        <View style={{ position: 'absolute', top: 70, left: 52, width: 22, height: 50, borderRadius: 11, backgroundColor: 'rgba(255,255,255,0.9)' }} />
      </View>
    );
  return (
    <View style={[box, { backgroundColor: '#FBF7F2' }]}>
      <Jar />
      <View style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '50%', backgroundColor: 'rgba(30,15,10,0.55)' }} />
    </View>
  );
}

/** Which side is the better photo in each pair (0 = A, 1 = B). */
const BETTER = [0, 1, 1, 0];
const LETTERS = ['A', 'B'];

// M12: which photo is better? 4 pairs, kind feedback for each.
export function WhichPhotoScreen({ id, beat, next, back }: LessonCtx) {
  const picks = useStore((st) => st.answers.photoPairs);
  const setAnswers = useStore((st) => st.setAnswers);
  const firstOpen = BETTER.findIndex((_, i) => picks[i] == null);
  const [i, setI] = useState(firstOpen < 0 ? BETTER.length - 1 : firstOpen);
  const picked = picks[i];
  const better = BETTER[i];
  const pair = s.m2.which.pairs[i];
  const last = i === BETTER.length - 1;

  const pick = (side: number) =>
    setAnswers((a) => {
      const photoPairs = [...a.photoPairs];
      while (photoPairs.length < BETTER.length) photoPairs.push(null);
      photoPairs[i] = side;
      return { photoPairs };
    });

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton
            label={last ? s.common.next : s.m2.which.nextPair}
            icon="arrow"
            disabled={picked == null}
            onPress={() => (last ? next() : setI(i + 1))}
          />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={i > 0 ? () => setI(i - 1) : back} />
      {i === 0 && <WatchedStrip text={s.m2.watchedStrip['2.3']} onPress={back} />}
      <LabelRow label={s.m2.which.eyebrow} meta={s.m2.of(i + 1, BETTER.length)} />
      <View style={{ flexDirection: 'row', gap: 12 }}>
        {[0, 1].map((side) => {
          const on = picked === side;
          const shownGood = picked != null && side === better;
          return (
            <Pressable
              key={side}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={s.m2.which.photo(LETTERS[side])}
              onPress={() => {
                tap();
                pick(side);
              }}
              style={[
                { flex: 1, gap: 8, padding: 8, borderRadius: 26, backgroundColor: colors.white },
                shadow.card,
                shownGood && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.successFill },
                on && !shownGood && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.dashed },
              ]}>
              <Scene pair={i} good={side === better} />
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                {shownGood && <Icon name="check" size={18} strokeWidth={3} color={colors.success} />}
                <Text style={{ fontFamily: fonts[900], fontSize: 16, color: shownGood ? colors.success : colors.muted }}>{LETTERS[side]}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
      {picked != null && (
        <View style={{ gap: 8, padding: 16, borderRadius: 24, backgroundColor: colors.successBg }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Icon name={picked === better ? 'check' : 'eye'} size={20} strokeWidth={3} color={colors.successText} />
            <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 18, color: colors.successText }}>
              {picked === better ? s.m2.which.yes(LETTERS[better]) : s.m2.which.try(LETTERS[better])}
            </Text>
          </View>
          {pair.good.map(([icon, t]) => (
            <Reason key={t} icon={icon as IconName} text={t} />
          ))}
          <Reason icon={pair.bad[0] as IconName} text={s.m2.which.badPrefix(LETTERS[1 - better], pair.bad[1])} />
        </View>
      )}
    </Screen>
  );
}

function Reason({ icon, text }: { icon: IconName; text: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Icon name={icon} size={18} color={colors.ink} />
      <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.ink }}>{text}</Text>
    </View>
  );
}

// M13: keep your photos safe.
export function SafePhotosScreen({ id, beat, next, back }: LessonCtx) {
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.m2.safePhotos.sub}>
        {s.m2.safePhotos.title}
      </Title>
      <View style={{ gap: 10 }}>
        {s.m2.safePhotos.items.map(([icon, t, d]) => (
          <View key={t} style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 22, backgroundColor: colors.white }, shadow.card]}>
            <Dot icon={icon as IconName} bg={colors.coralBg} color={colors.coralText} size={48} iconSize={24} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{t}</Text>
              <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted }}>{d}</Text>
            </View>
          </View>
        ))}
      </View>
      {/* TODO: check with CSB — picture steps for turning off camera location (curriculum.md 2.3 step 4). */}
      <SoonButton label={s.m2.safePhotos.showMe} hint={s.m2.safePhotos.showMeSoon} />
    </Screen>
  );
}

export const SLOTS: PhotoSlot[] = ['whole', 'close', 'use'];
type CheckId = keyof typeof s.m2.take3.checks;
const CHECKS: CheckId[] = ['window', 'plain', 'noFlash', 'safe'];

// M14: take 3 photos (whole, close-up, in use), with a check for each.
export function Take3Screen({ id, beat, next, back }: LessonCtx) {
  const work = useWork();
  const photos = useStore((st) => st.answers.photos);
  const checks = useStore((st) => st.answers.photoChecks);
  const setAnswers = useStore((st) => st.setAnswers);
  const [slot, setSlot] = useState<PhotoSlot | null>(null);
  const [current, setCurrent] = useState<PhotoSlot>(SLOTS.find((k) => photos[k]) ?? 'whole');
  const [error, setError] = useState<string | null>(null);

  const take = async (from: 'camera' | 'library') => {
    if (!slot) return;
    setError(null);
    const r = await pickPhoto(from);
    if (r.error) return setError(r.error);
    if (r.uri) {
      const k = slot;
      setAnswers((a) => ({ photos: { ...a.photos, [k]: r.uri } }));
      setCurrent(k);
      setSlot(null);
    }
  };
  const toggleCheck = (c: CheckId) =>
    setAnswers((a) => {
      const list = a.photoChecks[current] ?? [];
      return { photoChecks: { ...a.photoChecks, [current]: list.includes(c) ? list.filter((x) => x !== c) : [...list, c] } };
    });

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.m2.take3.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.m2.take3.sub}>
        {s.m2.take3.title}
      </Title>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {SLOTS.map((k, n) => {
          const uri = photos[k];
          const name = s.m2.take3.slots[k];
          return (
            <View
              key={k}
              style={[
                { flex: 1, gap: 6, padding: 8, borderRadius: 22, backgroundColor: colors.white },
                shadow.card,
                uri && current === k && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum },
              ]}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={s.m2.take3.take(name)}
                onPress={() => {
                  tap();
                  if (uri && current !== k) setCurrent(k);
                  else setSlot(k);
                }}
                style={{ height: 110, borderRadius: 16, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', ...(uri ? {} : { borderWidth: 2.5, borderStyle: 'dashed', borderColor: colors.dashed }) }}>
                {uri ? <Image source={{ uri }} style={{ width: '100%', height: '100%' }} contentFit="cover" /> : <Icon name="camera" size={30} color={colors.plum} />}
              </Pressable>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                {uri && <Icon name="check" size={14} strokeWidth={3} color={colors.success} />}
                <Text style={{ fontFamily: fonts[900], fontSize: 13, color: uri ? colors.success : colors.ink }}>{s.m2.take3.slotLabel(n + 1, name)}</Text>
              </View>
            </View>
          );
        })}
      </View>
      {photos[current] && (
        <WhiteCard>
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>
            {s.m2.take3.check} · {s.m2.take3.slots[current]}
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {CHECKS.map((c) => {
              const on = (checks[current] ?? []).includes(c);
              const t = s.m2.take3.checks[c];
              return (
                <Pressable
                  key={c}
                  accessibilityRole="checkbox"
                  aria-checked={on}
                  accessibilityLabel={t}
                  onPress={() => {
                    tap();
                    toggleCheck(c);
                  }}
                  style={{ minHeight: 40, paddingHorizontal: 12, borderRadius: 999, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: on ? colors.successBg : colors.chipDim }}>
                  {on && <Icon name="check" size={14} strokeWidth={3} color={colors.success} />}
                  <Text style={{ fontFamily: fonts[800], fontSize: 14, color: on ? colors.success : colors.muted }}>{on ? t : `${t}?`}</Text>
                </Pressable>
              );
            })}
          </View>
        </WhiteCard>
      )}
      <Note icon="help" tone="lilac" text={byWork(s.m2.take3.noProduct, work)} />
      <Sheet visible={!!slot} onClose={() => setSlot(null)} title={slot ? s.m2.take3.sheetTitle(s.m2.take3.slots[slot]) : ''}>
        <PrimaryButton label={s.m2.camera} icon="camera" grow={false} onPress={() => take('camera')} />
        <SecondaryButton label={s.m2.gallery} icon="image" grow onPress={() => take('library')} />
        {slot && photos[slot] && (
          <TextButton
            label={s.m2.remove}
            icon="trash"
            onPress={() => {
              const k = slot;
              setAnswers((a) => {
                const { [k]: _gone, ...rest } = a.photos;
                return { photos: rest };
              });
              setSlot(null);
            }}
          />
        )}
        {error && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText, textAlign: 'center' }}>{error}</Text>}
      </Sheet>
    </Screen>
  );
}

// ---- Poster maker (M15) ----

export const POSTER_BG = ['#FFE1D9', '#E7DDF4', '#DDF0E5', '#FFF1C2'];

/** Her poster's words, with the defaults from her shop. */
export function posterTexts(a: Answers) {
  const p = a.poster;
  const work = workKind(a);
  return {
    product: p.product ?? byWork(s.m2.poster.productDefault, work)(a.shop.product),
    price: p.price ?? s.m2.poster.priceDefault(a.shop.price, a.shop.unit),
    order: p.order ?? byWork(s.m2.poster.defaults.order, work),
  };
}

/** The poster: shop name, photo, product, price and how to order. Only 3 pieces of text (curriculum poster checklist). */
export function PosterView({ a, width = 250 }: { a: Answers; width?: number }) {
  const p = a.poster;
  const t = posterTexts(a);
  const name = a.shop.name ?? a.ideas.find((i) => i.id === a.favouriteIdea)?.name;
  const photo = p.photo ? a.photos[p.photo] : undefined;
  const k = width / 250;
  return (
    <View style={{ width, alignItems: 'center', gap: 4 * k, paddingTop: 14 * k, paddingHorizontal: 14 * k, paddingBottom: 16 * k, borderRadius: 20 * k, backgroundColor: POSTER_BG[p.layout] ?? POSTER_BG[0] }}>
      {name ? <Text style={{ fontFamily: fonts[900], fontSize: 14 * k, letterSpacing: 1.1 * k, color: colors.coralText, textAlign: 'center' }}>{name.toUpperCase()}</Text> : null}
      <View style={{ width: 150 * k, height: 120 * k, borderRadius: 14 * k, backgroundColor: '#FBF7F2', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        {photo ? <Image source={{ uri: photo }} style={{ width: '100%', height: '100%' }} contentFit="cover" /> : <Icon name={categoryIcon(a.shop.category)} size={56 * k} color={colors.coral} />}
      </View>
      {t.product ? <Text style={{ fontFamily: fonts[900], fontSize: 22 * k, lineHeight: 26 * k, color: colors.plum, textAlign: 'center' }}>{t.product}</Text> : null}
      {t.price ? <Text style={{ fontFamily: fonts[900], fontSize: 30 * k, lineHeight: 34 * k, color: colors.coral, textAlign: 'center' }}>{t.price}</Text> : null}
      {t.order ? (
        <View style={{ marginTop: 4 * k, paddingVertical: 6 * k, paddingHorizontal: 14 * k, borderRadius: 999, backgroundColor: colors.plum }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 14 * k, color: colors.white }}>{t.order}</Text>
        </View>
      ) : null}
    </View>
  );
}

/** Save the poster picture to the phone's gallery, or offer the phone's share button. */
export async function savePosterToGallery(uri: string): Promise<'saved' | 'shared' | 'web' | 'failed'> {
  if (Platform.OS === 'web') return 'web';
  try {
    const perm = await requestPermissionsAsync(true, ['photo']);
    if (perm.granted) {
      await Asset.create(uri);
      return 'saved';
    }
  } catch {
    // Expo Go on Android may not allow saving to the gallery. Use the share button instead.
  }
  try {
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, { mimeType: 'image/png' });
      return 'shared';
    }
  } catch {
    // fall through
  }
  return 'failed';
}

type PosterField = 'product' | 'price' | 'order';

// M15 (Show): the poster maker. Pick a style, a photo, and 3 pieces of text. Saves in the app; can also go to the gallery.
export function PosterScreen({ id, beat, next, back, jump }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const setAnswers = useStore((st) => st.setAnswers);
  const ref = useRef<ComponentRef<typeof View>>(null);
  const [field, setField] = useState<PosterField | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const texts = posterTexts(a);
  const work = workKind(a);
  const setPoster = (patch: Partial<Poster>) => setAnswers((x) => ({ poster: { ...x.poster, ...patch } }));
  const photos = SLOTS.filter((k) => a.photos[k]);

  /** Make a picture of the poster and keep it in the app's own folder. */
  const capture = async (): Promise<string | undefined> => {
    try {
      const tmp = await captureRef(ref as Parameters<typeof captureRef>[0], { format: 'png', quality: 1, result: Platform.OS === 'web' ? 'data-uri' : 'tmpfile' });
      return Platform.OS === 'web' ? tmp : ((await keepMedia(tmp, 'photo')) ?? undefined);
    } catch {
      return undefined;
    }
  };

  /** Keep the words too, so the poster can be shown again even if the picture could not be made. */
  const keep = async () => {
    const image = await capture();
    setPoster({ ...texts, image: image && hasRoom(image) ? image : a.poster.image, saved: true });
  };
  const save = async () => {
    await keep();
    jump('feel');
  };
  // Trying AI is optional, so her own poster is saved first.
  const tryAI = async () => {
    await keep();
    next();
  };

  const toGallery = async () => {
    setMsg(null);
    const image = await capture();
    if (image && hasRoom(image)) setPoster({ image });
    const r = image ? await savePosterToGallery(image) : 'failed';
    setMsg(r === 'saved' ? s.m2.poster.savedGallery : r === 'web' ? s.m2.poster.cantSaveWeb : r === 'shared' ? null : s.m2.poster.shared);
  };

  const info: Record<PosterField, { title: string; suggestions: readonly string[] }> = {
    product: { title: s.m2.poster.product, suggestions: a.shop.product ? [byWork(s.m2.poster.productDefault, work)(a.shop.product)] : [] },
    price: { title: s.m2.poster.price, suggestions: [] },
    order: { title: s.m2.poster.order, suggestions: byWork(s.m2.poster.orderSuggestions, work) },
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${s.m2.poster.tryAI}. ${s.m2.poster.tryAISub}`}
            onPress={() => {
              tap();
              tryAI();
            }}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 56, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 20, backgroundColor: '#EFE6F6', borderWidth: 2, borderColor: '#D9C6EA' }}>
            <Dot icon="sparkle" bg={colors.plum} color={colors.white} size={38} iconSize={20} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{s.m2.poster.tryAI}</Text>
              <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.ink }}>{s.m2.poster.tryAISub}</Text>
            </View>
            <Icon name="arrow" size={20} color={colors.plum} />
          </Pressable>
          <PrimaryButton label={s.m2.poster.save} icon="check" onPress={save} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <View style={{ alignItems: 'center', gap: 8 }}>
        <View ref={ref} collapsable={false} style={{ borderRadius: 20, boxShadow: '0 8px 20px rgba(91,42,110,0.18)' }}>
          <PosterView a={a} />
        </View>
        <TextButton label={s.m2.poster.saveGallery} icon="download" color={colors.plum} onPress={toGallery} />
        {msg && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.success, textAlign: 'center' }}>{msg}</Text>}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text style={{ width: 60, fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{s.m2.poster.style}</Text>
        {POSTER_BG.map((bg, n) => (
          <Pressable
            key={bg}
            accessibilityRole="radio"
            aria-selected={a.poster.layout === n}
            accessibilityLabel={s.m2.poster.layout(n + 1)}
            onPress={() => {
              tap();
              setPoster({ layout: n });
            }}
            style={[{ width: 52, height: 52, borderRadius: 14, backgroundColor: bg }, shadow.card, a.poster.layout === n && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum }]}
          />
        ))}
      </View>
      {photos.length > 0 && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text style={{ width: 60, fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{s.m2.poster.photo}</Text>
          {photos.map((k) => (
            <Pressable
              key={k}
              accessibilityRole="radio"
              aria-selected={a.poster.photo === k}
              accessibilityLabel={s.m2.take3.slots[k]}
              onPress={() => {
                tap();
                setPoster({ photo: k });
              }}
              style={[{ width: 52, height: 52, borderRadius: 14, overflow: 'hidden' }, shadow.card, a.poster.photo === k && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum }]}>
              <Image source={{ uri: a.photos[k] }} style={{ width: 52, height: 52 }} contentFit="cover" />
            </Pressable>
          ))}
          <Pill label={s.m2.poster.noPhoto} on={!a.poster.photo} grow={false} onPress={() => setPoster({ photo: undefined })} />
        </View>
      )}
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <View style={{ flex: 1 }}>
          <FieldButton label={s.m2.poster.product} value={texts.product} onPress={() => setField('product')} />
        </View>
        <View style={{ flex: 1 }}>
          <FieldButton label={s.m2.poster.price} value={texts.price} onPress={() => setField('price')} />
        </View>
      </View>
      <FieldButton label={s.m2.poster.order} value={texts.order} icon="chat" onPress={() => setField('order')} />
      <Note icon="eye" tone="lilac" text={s.m2.poster.checkRead} />
      <FillSheet
        visible={!!field}
        title={field ? info[field].title : ''}
        value={field ? texts[field] : undefined}
        suggestions={field ? info[field].suggestions : []}
        onClose={() => setField(null)}
        onSave={(v) => field && setPoster({ [field]: v })}
      />
    </Screen>
  );
}

// Before the AI prompt (optional): what AI is, in simple words, with pictures. She can say no thanks.
export function WhatIsAIScreen({ id, beat, next, back, jump }: LessonCtx) {
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.m2.ai.intro.tryIt} icon="arrow" onPress={next} />
          <TextButton label={s.m2.ai.intro.noThanks} onPress={() => jump('feel')} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <LabelRow label={s.m2.optional} meta={s.m2.usesData} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <Dot icon="sparkle" bg={colors.plum} color={colors.white} size={64} iconSize={32} />
        <View style={{ flex: 1 }}>
          <Title size={26} sub={s.m2.ai.intro.sub}>
            {s.m2.ai.intro.title}
          </Title>
        </View>
      </View>
      <WhiteCard style={{ gap: 14 }}>
        {s.m2.ai.intro.points.map(([icon, t], n) => (
          <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Dot icon={icon as IconName} bg={n === 2 ? YELLOW_BG : '#E7DDF4'} color={n === 2 ? YELLOW_ICON : colors.plum} size={44} iconSize={22} />
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 17, lineHeight: 23, color: colors.ink }}>{t}</Text>
          </View>
        ))}
      </WhiteCard>
      <Note icon="sparkle" tone="lilac" text={s.m2.ai.intro.apps} />
      <Note icon="check" tone="lilac" text={s.m2.ai.intro.noNeed} />
    </Screen>
  );
}

// M16 (optional): ask AI for a poster. Copy the prompt and open ChatGPT or Gemini. The app sends nothing to AI.
// TODO: check with CSB whether free AI images may be used for selling (curriculum.md 2.3 step 7).
export function AskAIScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const name = useShopName();
  const texts = posterTexts(a);
  const [values, setValues] = useState<Record<string, string | undefined>>({
    shop: name,
    product: texts.product || a.shop.product,
    price: texts.price,
    colours: s.m2.ai.colourSuggestions[a.poster.layout] ?? s.m2.ai.colourSuggestions[0],
  });
  const [blank, setBlank] = useState<string | null>(null);
  const [going, setGoing] = useState<'chatgpt' | 'gemini' | null>(null);
  const [failed, setFailed] = useState(false);
  const parts = byWork(s.m2.ai.parts, workKind(a));
  const prompt = fillPlain(parts, values);
  const blanks = s.m2.ai.blanks as Record<string, string>;

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={s.m2.ai.chatgpt} icon="link" grow onPress={() => setGoing('chatgpt')} />
            <SecondaryButton label={s.m2.ai.gemini} icon="link" grow onPress={() => setGoing('gemini')} />
          </View>
          <TextButton label={s.m2.ai.finish} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <LabelRow label={s.m2.optional} meta={s.m2.usesData} />
      <Title size={22} sub={s.m2.ai.sub}>
        {s.m2.ai.title}
      </Title>
      <WhiteCard style={{ gap: 8, padding: 14, borderRadius: 22 }}>
        <FillText parts={parts} values={values} labels={blanks} onBlank={setBlank} size={15} />
        <CopyButton text={prompt} />
      </WhiteCard>
      <AIRules />
      <FillSheet
        visible={!!blank}
        title={blank ? blanks[blank] : ''}
        value={blank ? values[blank] : undefined}
        suggestions={blank === 'colours' ? s.m2.ai.colourSuggestions : []}
        onClose={() => setBlank(null)}
        onSave={(v) => blank && setValues((x) => ({ ...x, [blank]: v }))}
      />
      {/* Before she leaves the app: the warnings again, then open the AI app. */}
      <Sheet visible={!!going} onClose={() => setGoing(null)} title={s.m2.ai.before}>
        <AIRules />
        <CopyButton text={prompt} />
        <PrimaryButton
          label={going ? s.m2.ai.open(s.m2.ai[going]) : ''}
          icon="link"
          grow={false}
          onPress={async () => {
            if (!going) return;
            const ok = await openLink(going === 'chatgpt' ? LINKS.chatgpt : LINKS.gemini);
            setFailed(!ok);
            if (ok) setGoing(null);
          }}
        />
        {failed && <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.coralText, textAlign: 'center' }}>{s.m2.linkFailed}</Text>}
      </Sheet>
    </Screen>
  );
}

function AIRules() {
  return (
    <WhiteCard style={{ backgroundColor: YELLOW_CARD, gap: 8 }}>
      {s.m2.ai.rules.map(([icon, t]) => (
        <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Dot icon={icon as IconName} bg={YELLOW_BG} color={YELLOW_ICON} size={32} iconSize={16} />
          <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, lineHeight: 19, color: colors.ink }}>{t}</Text>
        </View>
      ))}
    </WhiteCard>
  );
}
