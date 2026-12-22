import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { BottomBar, Eyebrow, Icon, IconName, ListenButton, PrimaryButton, Screen, Sheet, tap, Title, TopBar, WatchedStrip } from '@/components';
import { s } from '@/strings';
import { Answers, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from '../engine';
import { byWork, useWork, workKind } from '../work';
import { categoryIcon, productSuggestions, Screenshot } from './l22';
import { POSTER_BG, PosterView } from './l23';
import { LINKS } from './links';
import { CopyButton, Dot, FillSheet, fillPlain, FillText, KindFeedback, LabelRow, LinkRow, Note, ScreenshotButton, Steps, WhiteCard } from './ui';

// Lesson 2.4 Post and sell safely (curriculum.md section 4). Screens M17 to M20.

// 2.4 Recap: her poster.
export function PosterRecap({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Eyebrow size={15}>{s.recap.eyebrow}</Eyebrow>
      <Title size={24} sub={a.poster.saved ? s.m2.posterRecap.sub : s.m2.posterRecap.none}>
        {s.m2.posterRecap.title}
      </Title>
      {a.poster.saved && (
        <View style={{ alignItems: 'center' }}>
          <PosterView a={a} width={260} />
        </View>
      )}
    </Screen>
  );
}

// M17: where can you sell? One line each, and a Listen button.
export function WhereSellScreen({ id, beat, next, back }: LessonCtx) {
  const work = useWork();
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <WatchedStrip text={s.m2.watchedStrip['2.4']} onPress={back} />
      <Title size={24} sub={s.m2.where.sub}>
        {s.m2.where.title}
      </Title>
      <View style={{ gap: 8 }}>
        {s.m2.where.places.map(([icon, t, d, best]) => (
          <View key={t as string} style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
            <Dot icon={icon as IconName} bg="#E7DDF4" color={colors.plum} />
            <View style={{ flex: 1, alignItems: 'flex-start', gap: 2 }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.ink }}>{t as string}</Text>
              <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{(d as string) || byWork(s.m2.where.marketplace, work)}</Text>
              {best ? (
                <View style={{ marginTop: 2, paddingVertical: 2, paddingHorizontal: 10, borderRadius: 999, backgroundColor: colors.successBg }}>
                  <Text style={{ fontFamily: fonts[900], fontSize: 12, color: colors.success }}>{byWork(s.m2.where.best, work)}</Text>
                </View>
              ) : null}
            </View>
            <ListenButton flat label={`${s.common.listen}: ${t as string}`} />
          </View>
        ))}
      </View>
    </Screen>
  );
}

type CaptionKey = 'product' | 'price' | 'day' | 'pickup';

/** Caption words, with her shop's details as the starting values. */
export function captionValues(a: Answers): Record<CaptionKey, string | undefined> {
  const c = a.caption;
  return { product: c.product ?? a.shop.product, price: c.price ?? a.shop.price, day: c.day, pickup: c.pickup ?? a.shop.pickup };
}

export const captionText = (a: Answers) => fillPlain(byWork(s.m2.caption.parts, workKind(a)), captionValues(a));

/** The little picture next to the caption: her poster photo, a photo, or her shop icon. */
function CaptionThumb({ a }: { a: Answers }) {
  const photo = (a.poster.photo && a.photos[a.poster.photo]) || a.photos.whole || a.photos.close || a.photos.use;
  return (
    <View style={{ width: 72, height: 88, flexShrink: 0, borderRadius: 14, backgroundColor: POSTER_BG[a.poster.layout] ?? POSTER_BG[0], alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      {photo ? <Image source={{ uri: photo }} style={{ width: '100%', height: '100%' }} contentFit="cover" /> : <Icon name={categoryIcon(a.shop.category)} size={34} color={colors.coral} />}
    </View>
  );
}

/** Post it for real (optional): open WhatsApp or get Facebook, and our steps. Her caption can be copied. */
export function PostRealSheet({ visible, onClose, a }: { visible: boolean; onClose: () => void; a: Answers }) {
  const [open, setOpen] = useState<'status' | 'group' | 'page' | null>(null);
  const how = { status: [s.m2.post.howStatus, s.m2.post.statusSteps], group: [s.m2.post.howGroup, s.m2.post.groupSteps], page: [s.m2.post.howPage, s.m2.post.pageSteps] } as const;
  return (
    <Sheet visible={visible} onClose={onClose} title={s.m2.post.realTitle} sub={s.m2.post.realSub}>
      <CopyButton text={captionText(a)} label={s.m2.caption.copy} />
      <LinkRow icon="chat" title={s.m2.post.whatsapp} sub={s.m2.post.whatsappSub} url={LINKS.whatsapp} primary />
      <LinkRow icon="users" title={s.m2.post.facebook} sub={s.m2.opensStore} url={LINKS.facebookApp} />
      <Note icon="help" tone="lilac" text={s.m2.post.fbNote} />
      <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{s.m2.ourSteps}</Text>
      {(Object.keys(how) as (keyof typeof how)[]).map((k) => (
        <View key={k} style={{ gap: 8 }}>
          <LinkRow icon={open === k ? 'check' : 'play'} title={how[k][0]} dashed onPress={() => setOpen(open === k ? null : k)} />
          {open === k && (
            <WhiteCard>
              <Steps steps={how[k][1]} />
            </WhiteCard>
          )}
        </View>
      ))}
    </Sheet>
  );
}

type CheckId = keyof typeof s.m2.caption.checks;

// M18: write a caption. Fill in the template (no AI), then check it.
export function CaptionScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const setAnswers = useStore((st) => st.setAnswers);
  const [blank, setBlank] = useState<CaptionKey | null>(null);
  const [real, setReal] = useState(false);
  const values = captionValues(a);
  const work = workKind(a);
  const blanks = byWork(s.m2.caption.blanks, work);
  const set = (patch: Partial<Answers['caption']>) => setAnswers((x) => ({ caption: { ...x.caption, ...patch } }));
  // Price and how to order are ticked when filled in; "no home address" she checks herself.
  const on: Record<CheckId, boolean> = { price: !!values.price, order: !!values.day, noAddress: a.caption.checks.includes('noAddress') };
  const suggestions: Record<CaptionKey, readonly string[]> = {
    product: productSuggestions(a),
    price: s.m2.messages.priceSuggestions,
    day: s.m2.caption.daySuggestions,
    pickup: s.m2.shop.pickupSuggestions,
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton
            label={s.m2.caption.next}
            icon="arrow"
            onPress={() => {
              // Save the words as shown, so the caption card keeps them.
              set({ product: values.product, price: values.price, pickup: values.pickup });
              next();
            }}
          />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.m2.caption.sub}>
        {s.m2.caption.title}
      </Title>
      <WhiteCard style={{ flexDirection: 'row', gap: 12, padding: 14 }}>
        <CaptionThumb a={a} />
        <View style={{ flex: 1 }}>
          <FillText parts={byWork(s.m2.caption.parts, work)} values={values} labels={blanks} onBlank={(k) => setBlank(k as CaptionKey)} />
        </View>
      </WhiteCard>
      <WhiteCard>
        <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{s.m2.caption.check}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {(Object.keys(on) as CheckId[]).map((c) => {
            const t = s.m2.caption.checks[c];
            const tappable = c === 'noAddress';
            const chip = (
              <View style={{ minHeight: 40, paddingHorizontal: 12, borderRadius: 999, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: on[c] ? colors.successBg : colors.chipDim }}>
                {on[c] && <Icon name="check" size={14} strokeWidth={3} color={colors.success} />}
                <Text style={{ fontFamily: fonts[800], fontSize: 14, color: on[c] ? colors.success : colors.muted }}>{on[c] ? t : `${t}?`}</Text>
              </View>
            );
            return tappable ? (
              <Pressable
                key={c}
                accessibilityRole="checkbox"
                aria-checked={on[c]}
                accessibilityLabel={t}
                onPress={() => {
                  tap();
                  set({ checks: on[c] ? a.caption.checks.filter((x) => x !== c) : [...a.caption.checks, c] });
                }}>
                {chip}
              </Pressable>
            ) : (
              <View key={c} accessibilityLabel={t}>
                {chip}
              </View>
            );
          })}
        </View>
        {!on.noAddress && <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{s.m2.caption.checkHint}</Text>}
      </WhiteCard>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <CopyButton text={captionText({ ...a, caption: { ...a.caption, ...values } })} label={s.m2.caption.copy} big />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s.m2.caption.postReal}
          onPress={() => {
            tap();
            setReal(true);
          }}
          style={{ flex: 1, minHeight: 52, borderRadius: 18, borderWidth: 2.5, borderStyle: 'dashed', borderColor: colors.dashed, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <Icon name="link" size={18} color={colors.plum} />
          <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.plum }}>{s.m2.caption.postReal}</Text>
        </Pressable>
      </View>
      <FillSheet
        visible={!!blank}
        title={blank ? blanks[blank] : ''}
        sub={blank === 'pickup' ? s.m2.shop.pickupHint : undefined}
        value={blank ? values[blank] : undefined}
        suggestions={blank ? suggestions[blank] : []}
        numeric={blank === 'price'}
        onClose={() => setBlank(null)}
        onSave={(v) => blank && set({ [blank]: v || undefined })}
      />
      <PostRealSheet visible={real} onClose={() => setReal(false)} a={a} />
    </Screen>
  );
}

// M19: answer 3 comments. Kind feedback: one thing you did well, then one thing to try.
export function CommentsScreen({ id, beat, next, back }: LessonCtx) {
  const picks = useStore((st) => st.answers.comments);
  const COMMENTS = byWork(s.m2.comments.items, useWork());
  const setAnswers = useStore((st) => st.setAnswers);
  const firstOpen = COMMENTS.findIndex((_, i) => picks[i] == null);
  const [i, setI] = useState(firstOpen < 0 ? COMMENTS.length - 1 : firstOpen);
  const c = COMMENTS[i];
  const picked = picks[i];
  const last = i === COMMENTS.length - 1;
  const pick = (r: number) =>
    setAnswers((a) => {
      const comments = [...a.comments];
      while (comments.length < COMMENTS.length) comments.push(null);
      comments[i] = r;
      return { comments };
    });

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton
            label={last ? s.m2.comments.done : s.m2.comments.next}
            icon="arrow"
            disabled={picked == null}
            onPress={() => (last ? next() : setI(i + 1))}
          />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={i > 0 ? () => setI(i - 1) : back} />
      <LabelRow label={s.m2.comments.eyebrow} meta={s.m2.of(i + 1, COMMENTS.length)} />
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
        <Dot icon="users" bg="#E7DDF4" color={colors.plum} />
        <View style={[{ flex: 1, gap: 2, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 22, borderTopLeftRadius: 6, backgroundColor: colors.white }, shadow.card]}>
          <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{s.m2.comments.buyer}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 19, lineHeight: 25, color: colors.ink }}>{c.q}</Text>
        </View>
      </View>
      <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{s.m2.comments.pick}</Text>
      <View style={{ gap: 8 }}>
        {c.replies.map((r, n) => {
          const on = picked === n;
          return (
            <Pressable
              key={r.text}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={r.text}
              onPress={() => {
                tap();
                pick(n);
              }}
              style={[
                { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: on ? colors.accentBg : colors.white },
                shadow.card,
                on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
              ]}>
              <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 16, lineHeight: 21, color: colors.ink }}>{r.text}</Text>
              <Icon name="speaker" size={18} color={colors.coralText} />
            </Pressable>
          );
        })}
      </View>
      {picked != null && <KindFeedback well={c.replies[picked].well} toTry={c.replies[picked].try} />}
    </Screen>
  );
}

const QUIZ = s.m2.quiz.items;

// M20: safe selling quiz, 4 questions. Never "wrong": a good try shows the safe way.
export function SafeQuizScreen({ id, beat, next, back }: LessonCtx) {
  const picks = useStore((st) => st.answers.safeQuiz);
  const setAnswers = useStore((st) => st.setAnswers);
  const firstOpen = QUIZ.findIndex((_, i) => picks[i] == null);
  const [i, setI] = useState(firstOpen < 0 ? QUIZ.length - 1 : firstOpen);
  const q = QUIZ[i];
  const picked = picks[i];
  const last = i === QUIZ.length - 1;
  const pick = (r: number) =>
    setAnswers((a) => {
      const safeQuiz = [...a.safeQuiz];
      while (safeQuiz.length < QUIZ.length) safeQuiz.push(null);
      safeQuiz[i] = r;
      return { safeQuiz };
    });

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={last ? s.m2.quiz.done : s.m2.quiz.next} icon="arrow" disabled={picked == null} onPress={() => (last ? next() : setI(i + 1))} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={i > 0 ? () => setI(i - 1) : back} />
      <LabelRow label={s.m2.quiz.eyebrow} meta={s.m2.of(i + 1, QUIZ.length)} />
      <Title size={24}>{q.q}</Title>
      <View style={{ gap: 10 }}>
        {q.options.map(([icon, t], n) => {
          const on = picked === n;
          const right = picked != null && n === q.right;
          return (
            <Pressable
              key={t}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={t}
              onPress={() => {
                tap();
                pick(n);
              }}
              style={[
                { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 22, backgroundColor: right ? '#F2FAF5' : colors.white },
                shadow.card,
                right && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.successFill },
                on && !right && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.dashed },
              ]}>
              <Dot icon={icon as IconName} bg={right ? colors.successBg : colors.chipDim} color={right ? colors.success : colors.plum} size={44} iconSize={22} />
              <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{t}</Text>
              {right && <Icon name="check" size={22} strokeWidth={3} color={colors.success} />}
            </Pressable>
          );
        })}
      </View>
      {picked != null && (
        <View style={{ gap: 8, padding: 16, borderRadius: 24, backgroundColor: colors.successBg }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Icon name={picked === q.right ? 'check' : 'eye'} size={20} strokeWidth={3} color={colors.successText} />
            <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 18, lineHeight: 23, color: colors.successText }}>{picked === q.right ? q.yes : s.m2.quiz.tryHeader}</Text>
          </View>
          {picked !== q.right && <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 23, color: colors.ink }}>{q.yes}</Text>}
          <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 23, color: colors.ink }}>{q.more}</Text>
        </View>
      )}
      {picked != null && i === QUIZ.length - 1 && (
        <LinkRow icon="globe" title={s.m2.signs.unhcr} sub={s.m2.signs.unhcrSub} url={LINKS.unhcrScams} dot={[colors.successBg, colors.success]} />
      )}
    </Screen>
  );
}

/** Her caption card (2.4 Show, and My Kit). */
export function CaptionCard({ a }: { a: Answers }) {
  return (
    <WhiteCard style={{ flexDirection: 'row', gap: 12, padding: 14 }}>
      <CaptionThumb a={a} />
      <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 17, lineHeight: 25, color: colors.ink }}>{captionText(a)}</Text>
    </WhiteCard>
  );
}

// 2.4 Show: her caption card, or a screenshot of her real post.
export function PostShowScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const setAnswers = useStore((st) => st.setAnswers);
  const [real, setReal] = useState(false);
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.m2.post.save} icon="check" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.m2.post.sub}>
        {s.m2.post.title}
      </Title>
      <CaptionCard a={a} />
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <CopyButton text={captionText(a)} label={s.m2.caption.copy} big />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s.m2.caption.postReal}
          onPress={() => {
            tap();
            setReal(true);
          }}
          style={{ flex: 1, minHeight: 52, borderRadius: 18, borderWidth: 2.5, borderStyle: 'dashed', borderColor: colors.dashed, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <Icon name="link" size={18} color={colors.plum} />
          <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.plum }}>{s.m2.caption.postReal}</Text>
        </Pressable>
      </View>
      {a.postScreenshot && <Screenshot uri={a.postScreenshot} title={s.m2.myScreenshot} />}
      <ScreenshotButton uri={a.postScreenshot} onPicked={(uri) => setAnswers({ postScreenshot: uri })} />
      <PostRealSheet visible={real} onClose={() => setReal(false)} a={a} />
    </Screen>
  );
}
