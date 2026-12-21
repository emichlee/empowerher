import { ComponentRef, useEffect, useRef, useState } from 'react';
import { Animated, PanResponder, Platform, Pressable, Text, View } from 'react-native';

import {
  BottomBar,
  Chip,
  Eyebrow,
  Field,
  Icon,
  IconCircle,
  IconName,
  ListenButton,
  PrimaryButton,
  Screen,
  SecondaryButton,
  Sheet,
  tap,
  TextButton,
  Tick,
  Title,
  TopBar,
  useScrollLock,
  VoiceSheet,
  WatchedStrip,
} from '@/components';
import { s } from '@/strings';
import { Idea, IdeaAnswer, useStore } from '@/store';
import { colors, fonts, shadow, tints } from '@/theme';

import { Confetti } from './common';
import { label, LessonCtx } from './engine';
import { SKILLS, skillInfo } from './skills';

const MAX_IN_CIRCLE = 3;

/** An idea for a mix of cards: a curriculum example if one fits, otherwise her own to name. */
export function ideaFor(keys: string[]): { name: string; text: string } {
  const ids = [...keys].sort();
  for (let i = 0; i < ids.length; i++)
    for (let j = i + 1; j < ids.length; j++) {
      const ex = s.ideas.examples[`${ids[i]}+${ids[j]}`];
      if (ex) return { name: ex[0], text: ex[1] };
    }
  const names = keys.map((k) => skillInfo(k).name);
  return { name: s.ideas.ownIdeaName(names[0], names[1]), text: s.ideas.ownIdeaText };
}

/** What she would sell, for sentences: "weekly home meals". Her own mixes have no product, so none. */
export function productFor(mix: string[]): string | undefined {
  const idea = ideaFor(mix);
  return idea.text === s.ideas.ownIdeaText ? undefined : idea.name.charAt(0).toLowerCase() + idea.name.slice(1);
}

export const mixLabel = (keys: string[]) => keys.map((k) => skillInfo(k).name).join(' + ');

type Rect = { x: number; y: number; w: number; h: number };
const inside = (r: Rect | null, x: number, y: number) => !!r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;

// A card she can drag into the circle, or just tap. While dragging it lifts and follows her finger.
function DragChip({
  k,
  dim,
  onStart,
  onMove,
  onDrop,
}: {
  k: string;
  dim: boolean;
  onStart: () => void;
  onMove: (x: number, y: number) => void;
  onDrop: (x: number, y: number, tapped: boolean) => void;
}) {
  const [pos] = useState(() => new Animated.ValueXY());
  const [lifted, setLifted] = useState(false);
  const info = skillInfo(k);
  const self = useRef<ComponentRef<typeof Animated.View>>(null);
  // Where the card's centre was when the drag began (window coordinates).
  const origin = useRef({ x: 0, y: 0 });
  // The handler below is created once, so always call the latest callbacks.
  const lock = useScrollLock();
  const cb = useRef({ onStart, onMove, onDrop, lock });
  useEffect(() => {
    cb.current = { onStart, onMove, onDrop, lock };
  });
  // Created once; its handlers only read refs when touched, never during render.
  // eslint-disable-next-line react-hooks/refs
  const [pan] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dx) + Math.abs(g.dy) > 4,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => {
        setLifted(true);
        cb.current.lock(true);
        cb.current.onStart();
        self.current?.measureInWindow((x, y, w, h) => {
          origin.current = { x: x + w / 2, y: y + h / 2 };
        });
      },
      onPanResponderMove: (e, g) => {
        pos.setValue({ x: g.dx, y: g.dy });
        cb.current.onMove(origin.current.x + g.dx, origin.current.y + g.dy);
      },
      onPanResponderRelease: (_e, g) => {
        setLifted(false);
        cb.current.lock(false);
        const tapped = Math.abs(g.dx) + Math.abs(g.dy) < 8;
        cb.current.onDrop(origin.current.x + g.dx, origin.current.y + g.dy, tapped);
        // A card that went into the circle shows there, so it can jump home; others glide back.
        Animated.spring(pos, { toValue: { x: 0, y: 0 }, useNativeDriver: false, speed: 20 }).start();
      },
      onPanResponderTerminate: () => {
        setLifted(false);
        cb.current.lock(false);
        cb.current.onMove(-1, -1);
        Animated.spring(pos, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
      },
    }),
  );

  return (
    <Animated.View
      {...(dim ? {} : pan.panHandlers)}
      accessible
      accessibilityRole="button"
      accessibilityLabel={info.name}
      aria-disabled={dim}
      ref={self}
      onAccessibilityTap={() => onDrop(0, 0, true)}
      style={{
        transform: [...pos.getTranslateTransform(), { scale: lifted ? 1.08 : 1 }],
        zIndex: lifted ? 50 : 1,
        minHeight: 44,
        justifyContent: 'center',
        ...(lifted && { boxShadow: '0 10px 22px rgba(91,42,110,0.28)', borderRadius: 999 }),
        ...(Platform.OS === 'web' && !dim && { cursor: lifted ? 'grabbing' : 'grab' }),
      }}>
      <Chip icon={info.icon} label={info.name} dim={dim} big />
    </Animated.View>
  );
}

function RoundDots({ done, current }: { done: number; current?: boolean }) {
  // Three dots for the 3 ideas she aims for; more appear if she makes more.
  const total = Math.max(3, done + (current ? 1 : 0));
  return (
    <View style={{ flexDirection: 'row', gap: 6 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={{
            width: i === done && current ? 26 : 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: i < done ? colors.successFill : i === done && current ? colors.accent : colors.track,
          }}
        />
      ))}
    </View>
  );
}

// 1.2 Do: mix cards into ideas, one idea per round. She is asked for 3 and can make as many as she likes.
// Between rounds an "Idea N saved!" card makes the repeat clear. Prototype screen 11.
export function MixScreen({ id, beat, next, back }: LessonCtx) {
  const picked = useStore((st) => st.answers.skills);
  const ideas = useStore((st) => st.answers.ideas);
  const setAnswers = useStore((st) => st.setAnswers);
  const [inCircle, setInCircle] = useState<string[]>([]);
  const [have, setHave] = useState<string[]>([]);
  const [name, setName] = useState<string | null>(null);
  const [naming, setNaming] = useState(false);
  const [draft, setDraft] = useState('');
  // The idea just saved: shows the "Idea N saved!" card until she starts the next one.
  const [saved, setSaved] = useState<Idea | null>(null);
  const [hover, setHover] = useState(false);
  const circle = useRef<ComponentRef<typeof View>>(null);
  const circleRect = useRef<Rect | null>(null);

  // Her cards from her map (1.1); if she picked fewer than 2, offer the 8 skill cards.
  const cards = picked.length >= 2 ? picked : SKILLS.map((k) => k.id);
  const idea = inCircle.length >= 2 ? ideaFor(inCircle) : null;
  const round = ideas.length + 1;

  const measure = () =>
    circle.current?.measureInWindow((x, y, w, h) => {
      circleRect.current = { x, y, w, h };
    });

  const add = (k: string) => {
    if (inCircle.includes(k) || inCircle.length >= MAX_IN_CIRCLE) return;
    tap();
    setInCircle([...inCircle, k]);
    setName(null);
  };

  const drop = (k: string) => (x: number, y: number, tapped: boolean) => {
    setHover(false);
    if (tapped || inside(circleRect.current, x, y)) add(k);
  };

  const save = () => {
    if (!idea) return;
    const newIdea: Idea = { id: `${Date.now()}`, name: name ?? idea.name, mix: inCircle, have, check: [null, null, null] };
    setAnswers((a) => ({ ideas: [...a.ideas, newIdea], favouriteIdea: a.favouriteIdea ?? newIdea.id }));
    setInCircle([]);
    setHave([]);
    setName(null);
    setSaved(newIdea);
  };

  // ---- Between rounds: "Idea N saved!" ----
  if (saved) {
    const n = ideas.length;
    const left = 3 - n;
    return (
      <Screen
        key="saved"
        background={<Confetti pieces={SMALL_CONFETTI} />}
        bottom={
          <BottomBar>
            {left > 0 ? (
              <>
                <PrimaryButton label={s.ideas.makeIdea(n + 1)} icon="plus" onPress={() => setSaved(null)} />
                <TextButton label={s.ideas.doneForNow} onPress={next} />
              </>
            ) : (
              <>
                <PrimaryButton label={s.ideas.checkIdeas} icon="arrow" onPress={next} />
                <SecondaryButton label={s.ideas.makeIdea(n + 1)} icon="plus" onPress={() => setSaved(null)} />
              </>
            )}
          </BottomBar>
        }>
        <TopBar label={label(id)} beat={beat} onBack={back} />
        <View style={{ alignItems: 'center', gap: 14, paddingTop: 10 }}>
          <View style={{ width: 84, height: 84, borderRadius: 42, backgroundColor: colors.successFill, borderWidth: 8, borderColor: colors.successRing, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="check" size={38} strokeWidth={3} color={colors.white} />
          </View>
          <Text accessibilityRole="header" accessibilityLiveRegion="polite" style={{ fontFamily: fonts[900], fontSize: 28, lineHeight: 34, color: colors.plum, textAlign: 'center' }}>
            {s.ideas.savedTitle(n)}
          </Text>
          <RoundDots done={n} />
          <Text style={{ maxWidth: 300, fontFamily: fonts[800], fontSize: 17, lineHeight: 24, color: colors.muted, textAlign: 'center' }}>
            {left > 0 ? s.ideas.toGo(left) : n === 3 ? s.ideas.madeThree : s.ideas.madeMore(n)}
          </Text>
        </View>
        <View style={{ gap: 10 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{s.ideas.soFar}</Text>
          {ideas.map((x, i) => (
            <View
              key={x.id}
              style={[
                { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 20, backgroundColor: colors.white },
                shadow.card,
                x.id === saved.id && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
              ]}>
              <IconCircle icon="bulb" tint="yellow" size={40} iconSize={20} />
              <View style={{ flex: 1, gap: 1 }}>
                <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.coralText }}>{s.ideas.round(i + 1)}</Text>
                <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.ink }}>{x.name}</Text>
                <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{mixLabel(x.mix)}</Text>
              </View>
            </View>
          ))}
        </View>
      </Screen>
    );
  }

  // ---- Making idea N ----
  return (
    <Screen
      key={`round-${round}`}
      bottom={
        <BottomBar>
          <PrimaryButton label={s.ideas.save(round)} icon="check" onPress={save} disabled={!idea} />
          <TextButton label={ideas.length ? (ideas.length >= 3 ? s.ideas.checkIdeas : s.ideas.doneForNow) : s.common.skip} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Eyebrow size={15}>{s.ideas.round(round)}</Eyebrow>
          <RoundDots done={ideas.length} current />
        </View>
        <Title size={24} sub={ideas.length < 3 ? `${s.ideas.sub} ${s.ideas.aim}` : s.ideas.sub}>
          {s.ideas.title}
        </Title>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, zIndex: 20 }}>
        {cards.map((k) => (
          <DragChip
            key={k}
            k={k}
            dim={inCircle.includes(k) || inCircle.length >= MAX_IN_CIRCLE}
            onStart={measure}
            onMove={(x, y) => setHover(inside(circleRect.current, x, y))}
            onDrop={drop(k)}
          />
        ))}
      </View>

      <View
        ref={circle}
        onLayout={measure}
        style={{
          alignSelf: 'stretch',
          minHeight: 132,
          paddingVertical: 14,
          paddingHorizontal: 14,
          borderRadius: 999,
          borderWidth: 3,
          borderStyle: hover ? 'solid' : 'dashed',
          borderColor: hover ? colors.coral : colors.accent,
          backgroundColor: hover ? colors.coralBg : colors.accentBg,
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          transform: [{ scale: hover ? 1.03 : 1 }],
        }}>
        {inCircle.length === 0 && (
          <View style={{ alignItems: 'center', gap: 4 }}>
            <Icon name={hover ? 'plus' : 'hand'} size={24} color={colors.coralText} />
            <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.coralText }}>{hover ? s.ideas.letGo : s.ideas.dragHint}</Text>
          </View>
        )}
        {inCircle.map((k, i) => {
          const info = skillInfo(k);
          return (
            <View key={k} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              {i > 0 && <Icon name="plus" size={18} strokeWidth={3} color={colors.coral} />}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={s.ideas.removeFromCircle(info.name)}
                onPress={() => {
                  tap();
                  setInCircle(inCircle.filter((x) => x !== k));
                  setName(null);
                }}
                style={[{ height: 44, paddingLeft: 10, paddingRight: 8, borderRadius: 999, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 6 }, shadow.card]}>
                <Icon name={info.icon} size={18} color={colors.plum} />
                <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{info.name}</Text>
                <Icon name="x" size={14} strokeWidth={3} color={colors.muted} />
              </Pressable>
            </View>
          );
        })}
        {hover && inCircle.length > 0 && inCircle.length < MAX_IN_CIRCLE && <Icon name="plus" size={18} strokeWidth={3} color={colors.coral} />}
      </View>

      {idea && (
        <View
          style={[
            { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 24, backgroundColor: colors.white },
            shadow.card,
            { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
          ]}>
          <IconCircle icon="bulb" tint="yellow" size={48} iconSize={26} />
          <View style={{ flex: 1, gap: 2 }}>
            <Eyebrow>{s.ideas.newIdea}</Eyebrow>
            <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{name ?? idea.text}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={s.ideas.rename}
            onPress={() => {
              tap();
              setDraft(name ?? idea.name);
              setNaming(true);
            }}
            style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="pencil" size={20} color={colors.muted} />
          </Pressable>
        </View>
      )}

      {idea && (
        <View style={{ gap: 8 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.ink }}>{s.ideas.have}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {s.ideas.haves.map((h) => (
              <Tick key={h} label={h} on={have.includes(h)} onPress={() => setHave(have.includes(h) ? have.filter((x) => x !== h) : [...have, h])} />
            ))}
          </View>
        </View>
      )}

      <Sheet visible={naming} onClose={() => setNaming(false)} title={s.ideas.nameTitle}>
        <Field value={draft} onChangeText={setDraft} placeholder={s.ideas.namePlaceholder} maxLength={40} autoFocus />
        <PrimaryButton
          label={s.ideas.save2}
          icon="check"
          grow={false}
          disabled={!draft.trim()}
          onPress={() => {
            setName(draft.trim());
            setNaming(false);
          }}
        />
      </Sheet>
    </Screen>
  );
}

const SMALL_CONFETTI: Parameters<typeof Confetti>[0]['pieces'] = [
  [40, 110, colors.accent, 20, 'r'],
  [330, 90, colors.gold, -15, 'c'],
  [300, 200, colors.successFill, 10, 'r'],
  [70, 220, colors.gold, 45, 'r'],
];

/** Number of "yes" answers in the idea check. */
export const yesCount = (idea: Idea) => (idea.check ?? []).filter((a) => a === 'yes').length;

// 1.2 Show: heart the idea that feels most doable this month, and name it. Prototype screen 12.
// Ideas with more "yes" in the idea check come first and are highlighted.
export function FavouriteScreen({ id, beat, next, back, jump }: LessonCtx) {
  const ideas = useStore((st) => st.answers.ideas);
  const fav = useStore((st) => st.answers.favouriteIdea);
  const nickname = useStore((st) => st.nickname.trim());
  const setAnswers = useStore((st) => st.setAnswers);
  const [editing, setEditing] = useState<Idea | null>(null);
  const [saying, setSaying] = useState<Idea | null>(null);
  const [draft, setDraft] = useState('');

  const sorted = [...ideas].sort((a, b) => yesCount(b) - yesCount(a));
  const top = sorted.length > 1 && yesCount(sorted[0]) > yesCount(sorted[1]) ? sorted[0].id : null;
  const update = (ideaId: string, patch: Partial<Idea>) =>
    setAnswers((a) => ({ ideas: a.ideas.map((x) => (x.id === ideaId ? { ...x, ...patch } : x)) }));
  const rename = (t: string) => {
    if (editing && t.trim()) update(editing.id, { name: t.trim() });
    setEditing(null);
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          {ideas.length ? (
            <PrimaryButton label={s.ideas.favourite} icon="heart" onPress={next} disabled={!fav} />
          ) : (
            <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
          )}
          <SecondaryButton label={s.ideas.makeMore} icon="plus" onPress={() => jump('do', MIX_STEP)} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={ideas.length ? s.ideas.ideasSub : s.ideas.noIdeas}>
        {s.ideas.ideasTitle(ideas.length)}
      </Title>
      <View style={{ gap: 12 }}>
        {sorted.map((idea) => {
          const on = idea.id === fav;
          const yes = yesCount(idea);
          return (
            <View
              key={idea.id}
              style={[
                { gap: 8, padding: 14, borderRadius: 24, backgroundColor: idea.id === top ? colors.accentBg : colors.white },
                shadow.card,
                on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum },
              ]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Pressable
                  accessibilityRole="radio"
                  aria-selected={on}
                  accessibilityLabel={s.ideas.fav(idea.name)}
                  onPress={() => {
                    tap();
                    setAnswers({ favouriteIdea: idea.id });
                  }}
                  style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <IconCircle icon="heart" size={46} iconSize={22} bg={on ? colors.plum : colors.chipDim} color={on ? colors.white : colors.muted} />
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.ink }}>{idea.name}</Text>
                    <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted }}>{mixLabel(idea.mix)}</Text>
                  </View>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={s.ideas.rename}
                  onPress={() => {
                    tap();
                    setDraft(idea.name);
                    setEditing(idea);
                  }}
                  style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="pencil" size={20} color={colors.muted} />
                </Pressable>
              </View>
              {(yes > 0 || idea.nameRecording) && (
                <View style={{ flexDirection: 'row', gap: 8, paddingLeft: 58 }}>
                  {yes > 0 && <Pill icon="check" text={s.ideas.yesCount(yes)} bg={colors.successBg} color={colors.success} />}
                  {idea.nameRecording && <Pill icon="mic" text={s.ideas.recorded} bg={colors.coralBg} color={colors.coralText} />}
                </View>
              )}
            </View>
          );
        })}
      </View>
      {ideas.length > 0 && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.coralBg }}>
          <Icon name="pencil" size={18} color={colors.coralText} />
          <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, lineHeight: 20, color: colors.coralText }}>{s.ideas.ideasHint}</Text>
        </View>
      )}

      <Sheet visible={!!editing} onClose={() => setEditing(null)} title={s.ideas.nameTitle}>
        <Field value={draft} onChangeText={setDraft} placeholder={s.ideas.namePlaceholder} maxLength={40} autoFocus />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {editing &&
            [ideaFor(editing.mix).name, ...s.ideas.namesFor(nickname)]
              .filter((n, i, all) => all.indexOf(n) === i)
              .map((n) => <Chip key={n} icon="bulb" label={n} onPress={() => rename(n)} />)}
        </View>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <SecondaryButton
            label={s.ideas.sayName}
            icon="mic"
            onPress={() => {
              setSaying(editing);
              setEditing(null);
            }}
          />
          <PrimaryButton label={s.ideas.save2} icon="check" disabled={!draft.trim()} onPress={() => rename(draft)} />
        </View>
      </Sheet>

      {saying && (
        <VoiceSheet
          title={s.ideas.sayNameTitle}
          sub={s.ideas.sayNameSub}
          maxSec={10}
          saved={saying.nameRecording}
          onClose={() => setSaying(null)}
          onKeep={(uri) => {
            update(saying.id, { nameRecording: uri });
            setSaying(null);
          }}
          onDelete={() => update(saying.id, { nameRecording: undefined })}
        />
      )}
    </Screen>
  );
}

function Pill({ icon, text, bg, color }: { icon: IconName; text: string; bg: string; color: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 3, paddingHorizontal: 10, borderRadius: 999, backgroundColor: bg }}>
      <Icon name={icon} size={14} strokeWidth={2.8} color={color} />
      <Text style={{ fontFamily: fonts[800], fontSize: 13, color }}>{text}</Text>
    </View>
  );
}

/** The Mix screen's step in lesson 1.2's Do beat (Examples is step 0). */
export const MIX_STEP = 1;

const EXAMPLE_LOOK: { icons: IconName[]; icon: IconName; bg: string; color: string }[] = [
  { icons: ['pot', 'phone', 'users'], icon: 'pot', bg: tints.coral[0], color: tints.coral[1] },
  { icons: ['scissors', 'globe'], icon: 'scissors', bg: tints.lilac[0], color: tints.lilac[1] },
  { icons: ['pencil', 'image'], icon: 'pencil', bg: tints.amber[0], color: tints.amber[1] },
];

function SmallChip({ icon, text }: { icon: IconName; text: string }) {
  return (
    <View style={{ height: 34, paddingLeft: 8, paddingRight: 10, borderRadius: 999, backgroundColor: colors.chipDim, flexDirection: 'row', alignItems: 'center', gap: 5 }}>
      <Icon name={icon} size={16} color={colors.plum} />
      <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.ink }}>{text}</Text>
    </View>
  );
}

// 1.2 Do: the three overlap examples, each with Listen (new screen N5).
export function ExamplesScreen({ id, beat, next, back, jump }: LessonCtx) {
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.examples.go} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <WatchedStrip text={s.examples.watched} onPress={() => jump('watch', 1)} />
      <Title size={24} sub={s.examples.sub}>
        {s.examples.title}
      </Title>
      <View style={{ gap: 12 }}>
        {s.examples.items.map((ex, i) => {
          const look = EXAMPLE_LOOK[i];
          return (
            <View key={ex.result} style={[{ gap: 10, padding: 14, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 2 }}>
                {ex.parts.map((p, j) => (
                  <View key={p} style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                    {j > 0 && <Icon name="plus" size={12} strokeWidth={3} color={colors.coral} />}
                    <SmallChip icon={look.icons[j]} text={p} />
                  </View>
                ))}
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <IconCircle icon={look.icon} size={40} iconSize={20} bg={look.bg} color={look.color} />
                <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{ex.result}</Text>
                <ListenButton flat />
              </View>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}

const ANSWERS: { id: IdeaAnswer; icon: IconName; bg: string; color: string }[] = [
  { id: 'yes', icon: 'check', bg: colors.successBg, color: colors.success },
  { id: 'notSure', icon: 'help', bg: tints.yellow[0], color: '#7A5600' },
  { id: 'no', icon: 'x', bg: colors.chipDim, color: colors.plum },
];

// 1.2 Do: idea check (new screen N6). 3 questions per idea: yes, not sure or no. Never "wrong".
export function IdeaCheckScreen({ id, beat, next, back }: LessonCtx) {
  const ideas = useStore((st) => st.answers.ideas);
  const setAnswers = useStore((st) => st.setAnswers);
  // Start at the first idea that isn't fully answered.
  const [i, setI] = useState(() => Math.max(0, ideas.findIndex((x) => (x.check ?? []).some((a) => !a))));
  const idea = ideas[i];
  const check = idea?.check ?? [null, null, null];

  const answer = (q: number, a: IdeaAnswer) =>
    setAnswers((st) => ({
      ideas: st.ideas.map((x, n) => {
        if (n !== i) return x;
        const c = [...(x.check ?? [null, null, null])];
        c[q] = a;
        return { ...x, check: c };
      }),
    }));

  const last = i >= ideas.length - 1;
  const go = () => (last ? next() : setI(i + 1));
  const fresh = check.every((a) => !a);

  return (
    <Screen
      key={`check-${i}`}
      bottom={
        <BottomBar>
          <PrimaryButton label={last ? s.common.next : s.ideaCheck.nextIdea} icon="arrow" onPress={go} />
          <TextButton label={s.common.skip} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={i > 0 ? () => setI(i - 1) : back} />
      {!idea ? (
        <Title size={22}>{s.ideaCheck.noIdeas}</Title>
      ) : (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {ideas.map((x, n) => (
              <View
                key={x.id}
                style={{ width: n === i ? 26 : 12, height: 12, borderRadius: 6, backgroundColor: n < i ? colors.successFill : n === i ? colors.accent : colors.track }}
              />
            ))}
          </View>
          {i > 0 && fresh && (
            <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.successBg }}>
              <Icon name="check" size={18} strokeWidth={3} color={colors.success} />
              <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, color: colors.successText }}>{s.ideaCheck.checked(i)}</Text>
            </View>
          )}
          <View
            style={[
              { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 24, backgroundColor: colors.white },
              shadow.card,
              { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
            ]}>
            <IconCircle icon="bulb" tint="yellow" size={44} iconSize={24} />
            <View style={{ flex: 1, gap: 2 }}>
              <Eyebrow>{s.ideaCheck.eyebrow(i + 1, ideas.length)}</Eyebrow>
              <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.ink }}>{idea.name}</Text>
            </View>
          </View>
          {s.ideaCheck.questions.map((q, qi) => (
            <View key={q} style={[{ gap: 10, padding: 14, borderRadius: 22, backgroundColor: colors.white }, shadow.card]}>
              <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{q}</Text>
              <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 8 }}>
                {ANSWERS.map((a) => {
                  const on = check[qi] === a.id;
                  return (
                    <Pressable
                      key={a.id}
                      accessibilityRole="radio"
                      aria-selected={on}
                      accessibilityLabel={s.ideaCheck.answers[a.id]}
                      onPress={() => {
                        tap();
                        answer(qi, a.id);
                      }}
                      style={[
                        { flex: 1, height: 44, borderRadius: 999, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, backgroundColor: on ? a.bg : colors.white },
                        shadow.card,
                        on && { outlineWidth: 2.5, outlineStyle: 'solid', outlineColor: a.color },
                      ]}>
                      <Icon name={a.icon} size={16} strokeWidth={2.6} color={on ? a.color : colors.muted} />
                      <Text style={{ fontFamily: fonts[800], fontSize: 14, color: on ? a.color : colors.muted }}>{s.ideaCheck.answers[a.id]}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ))}
          {check.includes('notSure') && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: tints.yellow[0] }}>
              <Icon name="users" size={20} color="#5C4100" />
              <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: '#5C4100' }}>{s.ideaCheck.askCsb}</Text>
            </View>
          )}
        </>
      )}
    </Screen>
  );
}
