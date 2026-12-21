import { ComponentRef, useEffect, useRef, useState } from 'react';
import { Animated, PanResponder, Pressable, Text, View } from 'react-native';

import {
  BottomBar,
  Chip,
  Eyebrow,
  Field,
  Icon,
  IconCircle,
  PrimaryButton,
  Screen,
  SecondaryButton,
  Sheet,
  tap,
  TextButton,
  Tick,
  Title,
  TopBar,
} from '@/components';
import { s } from '@/strings';
import { Idea, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label } from './common';
import { LessonCtx } from './engine';
import { SKILLS, skillInfo } from './l12';

const MAX_IN_CIRCLE = 3;

/** An idea for a mix of cards: a curriculum example if one fits, otherwise her own to name. */
export function ideaFor(keys: string[]): { name: string; text: string } {
  const ids = [...keys].sort();
  for (let i = 0; i < ids.length; i++)
    for (let j = i + 1; j < ids.length; j++) {
      const ex = s.l13.examples[`${ids[i]}+${ids[j]}`];
      if (ex) return { name: ex[0], text: ex[1] };
    }
  const names = keys.map((k) => skillInfo(k).name);
  return { name: s.l13.ownIdeaName(names[0], names[1]), text: s.l13.ownIdeaText };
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

// 1.3 Do: mix cards into ideas (up to 3).
export function L13Mix({ id, beat, next, back }: LessonCtx) {
  const picked = useStore((st) => st.answers.skills);
  const ideas = useStore((st) => st.answers.ideas);
  const setAnswers = useStore((st) => st.setAnswers);
  const [inCircle, setInCircle] = useState<string[]>([]);
  const [have, setHave] = useState<string[]>([]);
  const [name, setName] = useState<string | null>(null);
  const [naming, setNaming] = useState(false);
  const [draft, setDraft] = useState('');
  const circle = useRef<ComponentRef<typeof View>>(null);

  // Her cards from 1.2; if she picked fewer than 2, offer all 8.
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
    const newIdea: Idea = { id: `${Date.now()}`, name: name ?? idea.name, mix: inCircle, have };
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
            <PrimaryButton label={s.l13.seeIdeas} icon="arrow" onPress={next} />
          ) : (
            <PrimaryButton label={s.l13.save} icon="check" onPress={save} disabled={!idea} />
          )}
          {!full && <TextButton label={ideas.length ? s.l13.seeIdeas : s.common.skip} onPress={next} />}
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <View style={{ gap: 6 }}>
        <Title size={24} sub={s.l13.sub}>
          {s.l13.title}
        </Title>
        {!full && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>{s.l13.count(ideas.length + 1)}</Text>}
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
        {inCircle.length === 0 && <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.coralText }}>{s.l13.dropHere}</Text>}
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
            <Eyebrow>{s.l13.newIdea}</Eyebrow>
            <Text style={{ fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.ink }}>{name ?? idea.text}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={s.l13.rename}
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
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.ink }}>{s.l13.have}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {s.l13.haves.map((h) => (
              <Tick key={h} label={h} on={have.includes(h)} onPress={() => setHave(have.includes(h) ? have.filter((x) => x !== h) : [...have, h])} />
            ))}
          </View>
        </View>
      )}

      <Sheet visible={naming} onClose={() => setNaming(false)} title={s.l13.nameTitle}>
        <Field value={draft} onChangeText={setDraft} placeholder={s.l13.namePlaceholder} maxLength={40} autoFocus />
        <PrimaryButton
          label={s.l13.save2}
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

// 1.3 Show: her ideas, pick a favourite, rename with the pencil.
export function L13Ideas({ id, beat, next, back, jump }: LessonCtx) {
  const ideas = useStore((st) => st.answers.ideas);
  const fav = useStore((st) => st.answers.favouriteIdea);
  const setAnswers = useStore((st) => st.setAnswers);
  const [editing, setEditing] = useState<Idea | null>(null);
  const [draft, setDraft] = useState('');

  return (
    <Screen
      bottom={
        <BottomBar>
          {ideas.length ? (
            <PrimaryButton label={s.l13.favourite} icon="heart" onPress={next} disabled={!fav} />
          ) : (
            <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
          )}
          {ideas.length < 3 && <SecondaryButton label={s.l13.makeMore} icon="plus" onPress={() => jump('do')} />}
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={ideas.length ? s.l13.ideasSub : s.l13.noIdeas}>
        {ideas.length === 3 ? s.l13.ideasTitle : s.l13.ideasTitleFew}
      </Title>
      <View style={{ gap: 12 }}>
        {ideas.map((idea) => {
          const on = idea.id === fav;
          return (
            <View
              key={idea.id}
              style={[
                { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 24, backgroundColor: colors.white },
                shadow.card,
                on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum },
              ]}>
              <Pressable
                accessibilityRole="radio"
                aria-selected={on}
                accessibilityLabel={s.l13.fav(idea.name)}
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
                accessibilityLabel={s.l13.rename}
                onPress={() => {
                  tap();
                  setDraft(idea.name);
                  setEditing(idea);
                }}
                style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="pencil" size={20} color={colors.muted} />
              </Pressable>
            </View>
          );
        })}
      </View>
      {ideas.length > 0 && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.coralBg }}>
          <Icon name="pencil" size={18} color={colors.coralText} />
          <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, lineHeight: 20, color: colors.coralText }}>{s.l13.ideasHint}</Text>
        </View>
      )}

      <Sheet visible={!!editing} onClose={() => setEditing(null)} title={s.l13.nameTitle}>
        <Field value={draft} onChangeText={setDraft} placeholder={s.l13.namePlaceholder} maxLength={40} autoFocus />
        <PrimaryButton
          label={s.l13.save2}
          icon="check"
          grow={false}
          disabled={!draft.trim()}
          onPress={() => {
            const t = draft.trim();
            setAnswers((a) => ({ ideas: a.ideas.map((x) => (x.id === editing?.id ? { ...x, name: t } : x)) }));
            setEditing(null);
          }}
        />
      </Sheet>
    </Screen>
  );
}
