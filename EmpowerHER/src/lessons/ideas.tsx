import { ComponentRef, useEffect, useRef, useState } from 'react';
import { Animated, PanResponder, Pressable, Text, View } from 'react-native';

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
  VoiceSheet,
  WatchedStrip,
} from '@/components';
import { s } from '@/strings';
import { Idea, IdeaAnswer, useStore } from '@/store';
import { colors, fonts, shadow, tints } from '@/theme';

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

// A card she can drag into the circle, or just tap.
function DragChip({ k, dim, onDrop }: { k: string; dim: boolean; onDrop: (pageX: number, pageY: number, tapped: boolean) => void }) {
  const [pos] = useState(() => new Animated.ValueXY());
  const [lifted, setLifted] = useState(false);
  const info = skillInfo(k);
  const self = useRef<ComponentRef<typeof Animated.View>>(null);
  // Where the card's centre was when the drag began (window coordinates).
  const origin = useRef({ x: 0, y: 0 });
  // The handler below is created once, so always call the latest onDrop.
  const dropRef = useRef(onDrop);
  useEffect(() => {
    dropRef.current = onDrop;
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
        self.current?.measureInWindow((x, y, w, h) => {
          origin.current = { x: x + w / 2, y: y + h / 2 };
        });
      },
      onPanResponderMove: Animated.event([null, { dx: pos.x, dy: pos.y }], { useNativeDriver: false }),
      onPanResponderRelease: (_e, g) => {
        setLifted(false);
        dropRef.current(origin.current.x + g.dx, origin.current.y + g.dy, Math.abs(g.dx) + Math.abs(g.dy) < 8);
        Animated.spring(pos, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
      },
      onPanResponderTerminate: () => {
        setLifted(false);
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
      style={{ transform: pos.getTranslateTransform(), zIndex: lifted ? 50 : 1, minHeight: 44, justifyContent: 'center' }}>
      <Chip icon={info.icon} label={info.name} dim={dim} />
    </Animated.View>
  );
}

// 1.2 Do: mix cards into ideas (up to 3). Prototype screen 11.
export function MixScreen({ id, beat, next, back }: LessonCtx) {
  const picked = useStore((st) => st.answers.skills);
  const ideas = useStore((st) => st.answers.ideas);
  const setAnswers = useStore((st) => st.setAnswers);
  const [inCircle, setInCircle] = useState<string[]>([]);
  const [have, setHave] = useState<string[]>([]);
  const [name, setName] = useState<string | null>(null);
  const [naming, setNaming] = useState(false);
  const [draft, setDraft] = useState('');
  const circle = useRef<ComponentRef<typeof View>>(null);

  // Her cards from her map (1.1); if she picked fewer than 2, offer the 8 skill cards.
  const cards = picked.length >= 2 ? picked : SKILLS.map((k) => k.id);
  const full = ideas.length >= 3;
  const idea = inCircle.length >= 2 ? ideaFor(inCircle) : null;

  const add = (k: string) => {
    if (inCircle.includes(k) || inCircle.length >= MAX_IN_CIRCLE) return;
    tap();
    setInCircle([...inCircle, k]);
    setName(null);
  };

  const drop = (k: string) => (pageX: number, pageY: number, tapped: boolean) => {
    if (tapped) return add(k);
    circle.current?.measureInWindow((x, y, w, h) => {
      if (pageX >= x && pageX <= x + w && pageY >= y && pageY <= y + h) add(k);
    });
  };

  const save = () => {
    if (!idea) return;
    const newIdea: Idea = { id: `${Date.now()}`, name: name ?? idea.name, mix: inCircle, have, check: [null, null, null] };
    const count = ideas.length + 1;
    setAnswers((a) => ({ ideas: [...a.ideas, newIdea], favouriteIdea: a.favouriteIdea ?? newIdea.id }));
    setInCircle([]);
    setHave([]);
    setName(null);
    if (count >= 3) next();
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          {full ? (
            <PrimaryButton label={s.ideas.seeIdeas} icon="arrow" onPress={next} />
          ) : (
            <PrimaryButton label={s.ideas.save} icon="check" onPress={save} disabled={!idea} />
          )}
          {!full && <TextButton label={ideas.length ? s.ideas.seeIdeas : s.common.skip} onPress={next} />}
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <View style={{ gap: 6 }}>
        <Title size={24} sub={s.ideas.sub}>
          {s.ideas.title}
        </Title>
        {!full && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>{s.ideas.count(ideas.length + 1)}</Text>}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, zIndex: 20 }}>
        {cards.map((k) => (
          <DragChip key={k} k={k} dim={inCircle.includes(k) || inCircle.length >= MAX_IN_CIRCLE} onDrop={drop(k)} />
        ))}
      </View>

      <View
        ref={circle}
        style={{
          alignSelf: 'center',
          width: 230,
          minHeight: 150,
          paddingVertical: 12,
          borderRadius: 999,
          borderWidth: 3,
          borderStyle: 'dashed',
          borderColor: colors.accent,
          backgroundColor: colors.accentBg,
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
        }}>
        {inCircle.length === 0 && <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.coralText }}>{s.ideas.dropHere}</Text>}
        {inCircle.map((k, i) => {
          const info = skillInfo(k);
          return (
            <View key={k} style={{ alignItems: 'center', gap: 6 }}>
              {i > 0 && <Icon name="plus" size={20} strokeWidth={3} color={colors.coral} />}
              <Chip
                icon={info.icon}
                label={info.name}
                big
                onPress={() => {
                  setInCircle(inCircle.filter((x) => x !== k));
                  setName(null);
                }}
              />
            </View>
          );
        })}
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
          {ideas.length < 3 && <SecondaryButton label={s.ideas.makeMore} icon="plus" onPress={() => jump('do', MIX_STEP)} />}
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={ideas.length ? s.ideas.ideasSub : s.ideas.noIdeas}>
        {ideas.length === 3 ? s.ideas.ideasTitle : s.ideas.ideasTitleFew}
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

  return (
    <Screen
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
