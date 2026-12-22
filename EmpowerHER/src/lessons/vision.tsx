import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useRef, useState } from 'react';
import { Animated, PanResponder, Platform, Pressable, Text, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { BottomBar, Field, Icon, IconName, PrimaryButton, Screen, SecondaryButton, Sheet, tap, Title, TopBar, useScrollLock } from '@/components';
import { keepMedia, removeMedia } from '@/files';
import { s } from '@/strings';
import { useStore, VisionItem } from '@/store';
import { colors, fonts, shadow, Tint, tints } from '@/theme';

import { label, LessonCtx } from './engine';

// 1.3 vision board: pictures, words, finger drawings and photos she can drag anywhere on the board.

// Ready-made pictures (icon + tint).
const PICTURES: { icon: IconName; tint: Tint }[] = [
  { icon: 'home', tint: 'lilac' },
  { icon: 'pot', tint: 'coral' },
  { icon: 'users', tint: 'mint' },
  { icon: 'school', tint: 'amber' },
  { icon: 'coins', tint: 'lilac' },
  { icon: 'shop', tint: 'coral' },
  { icon: 'leaf', tint: 'mint' },
  { icon: 'sun', tint: 'yellow' },
  { icon: 'heart', tint: 'pink' },
  { icon: 'phone', tint: 'lilac' },
  { icon: 'scissors', tint: 'amber' },
  { icon: 'star', tint: 'yellow' },
];

// Colour shapes from the first version of the board. New boards use finger drawing instead;
// shapes already on a board still show.
const STICKER_COLOURS: Record<string, string> = {
  coral: colors.accent,
  plum: colors.plum,
  gold: colors.gold,
  pink: '#E7799A',
  green: colors.successFill,
  lilac: '#B79CD6',
};
const NOTE_COLOURS = ['#FFF1C2', '#F6DDE5', '#DDF0E5', '#E7DDF4'];

function Sticker({ id, size }: { id: string; size: number }) {
  const [shape, colour] = id.split('-');
  const c = STICKER_COLOURS[colour] ?? colors.accent;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {shape === 'circle' && <Circle cx={12} cy={12} r={10} fill={c} />}
      {shape === 'square' && <Rect x={3} y={3} width={18} height={18} rx={4} fill={c} />}
      {shape === 'star' && <Path d="M12 2l3 6.3 6.9 1-5 4.8 1.2 6.9L12 17.8 5.9 21l1.2-6.9-5-4.8 6.9-1z" fill={c} />}
      {shape === 'heart' && <Path d="M12 21s-8-5-8-11.5A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 8 2.9C20 16 12 21 12 21z" fill={c} />}
      {shape === 'sun' && (
        <>
          <Circle cx={12} cy={12} r={5.5} fill={c} />
          <Path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke={c} strokeWidth={2.4} strokeLinecap="round" />
        </>
      )}
      {shape === 'leaf' && <Path d="M4 20C4 10 10 3 21 3c0 11-7 18-17 17z" fill={c} />}
      {shape === 'flower' && (
        <>
          <Circle cx={12} cy={6} r={4} fill={c} />
          <Circle cx={12} cy={18} r={4} fill={c} />
          <Circle cx={6} cy={12} r={4} fill={c} />
          <Circle cx={18} cy={12} r={4} fill={c} />
          <Circle cx={12} cy={12} r={3} fill={colors.gold} />
        </>
      )}
    </Svg>
  );
}

// ---- Drawings -------------------------------------------------------------------------------

type Stroke = { d: string; c: string; w: number };
/** A drawing as saved in VisionItem.value. */
type Drawing = { w: number; h: number; strokes: Stroke[] };

const PEN_COLOURS: { id: string; c: string }[] = [
  { id: 'plum', c: colors.plum },
  { id: 'coral', c: colors.coral },
  { id: 'gold', c: '#F2A900' },
  { id: 'green', c: colors.successFill },
  { id: 'blue', c: '#3D7BD9' },
  { id: 'ink', c: colors.ink },
];
const PEN_SIZES = [4, 9, 16];

function parseDrawing(value: string): Drawing | null {
  try {
    const d = JSON.parse(value) as Drawing;
    return d && Array.isArray(d.strokes) ? d : null;
  } catch {
    return null;
  }
}

function DrawingView({ drawing, width, height }: { drawing: Drawing; width: number; height: number }) {
  return (
    <Svg width={width} height={height} viewBox={`0 0 ${drawing.w} ${drawing.h}`} pointerEvents="none">
      {drawing.strokes.map((st, i) => (
        <Path key={i} d={st.d} stroke={st.c} strokeWidth={st.w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ))}
    </Svg>
  );
}

const round1 = (n: number) => Math.round(n * 10) / 10;

// Finger drawing pad: a few colours, three pen sizes, undo and clear.
function DrawPad({ onAdd, onClose }: { onAdd: (d: Drawing) => void; onClose: () => void }) {
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [current, setCurrent] = useState<Stroke | null>(null);
  const [colour, setColour] = useState(PEN_COLOURS[0].c);
  const [pen, setPen] = useState(PEN_SIZES[1]);
  const [size, setSize] = useState({ w: 300, h: 300 });
  // The handler below is created once, so it reads the latest pen from a ref.
  const penRef = useRef({ colour, pen });
  useEffect(() => {
    penRef.current = { colour, pen };
  });
  const path = useRef('');

  // Created once; its handlers only read refs when touched, never during render.
  // eslint-disable-next-line react-hooks/refs
  const [pan] = useState(() =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        const { locationX: x, locationY: y } = e.nativeEvent;
        // A dot, so a single tap leaves a mark.
        path.current = `M${round1(x)} ${round1(y)}l0.1 0`;
        setCurrent({ d: path.current, c: penRef.current.colour, w: penRef.current.pen });
      },
      onPanResponderMove: (e) => {
        const { locationX: x, locationY: y } = e.nativeEvent;
        path.current += `L${round1(x)} ${round1(y)}`;
        setCurrent({ d: path.current, c: penRef.current.colour, w: penRef.current.pen });
      },
      onPanResponderRelease: () => {
        const done = { d: path.current, c: penRef.current.colour, w: penRef.current.pen };
        setStrokes((all) => [...all, done]);
        setCurrent(null);
      },
      onPanResponderTerminate: () => setCurrent(null),
    }),
  );

  const all = current ? [...strokes, current] : strokes;

  return (
    <Sheet visible onClose={onClose} title={s.vision.drawTitle} scroll={false}>
      <View
        {...pan.panHandlers}
        onLayout={(e) => setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
        accessibilityLabel={s.vision.drawHint}
        style={[
          { height: 300, borderRadius: 22, backgroundColor: colors.white, overflow: 'hidden', ...(Platform.OS === 'web' && { cursor: 'crosshair', touchAction: 'none' }) },
          shadow.card,
        ]}>
        {all.length === 0 && (
          <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Icon name="pencil" size={32} color={colors.dashed} />
            <Text style={{ fontFamily: fonts[800], fontSize: 15, color: colors.muted }}>{s.vision.drawHint}</Text>
          </View>
        )}
        <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0 }}>
          <DrawingView drawing={{ w: size.w, h: size.h, strokes: all }} width={size.w} height={size.h} />
        </View>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {PEN_COLOURS.map((p) => {
          const on = p.c === colour;
          return (
            <Pressable
              key={p.id}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={s.vision.colours[p.id]}
              onPress={() => {
                tap();
                setColour(p.c);
              }}
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 3,
                borderColor: on ? colors.plum : 'transparent',
              }}>
              <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: p.c }} />
            </Pressable>
          );
        })}
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        {PEN_SIZES.map((w, i) => {
          const on = w === pen;
          return (
            <Pressable
              key={w}
              accessibilityRole="radio"
              aria-selected={on}
              accessibilityLabel={s.vision.pens[i]}
              onPress={() => {
                tap();
                setPen(w);
              }}
              style={[
                { width: 48, height: 44, borderRadius: 14, backgroundColor: on ? colors.accentBg : colors.white, alignItems: 'center', justifyContent: 'center' },
                shadow.card,
                on && { outlineWidth: 2.5, outlineStyle: 'solid', outlineColor: colors.accent },
              ]}>
              <View style={{ width: w + 4, height: w + 4, borderRadius: (w + 4) / 2, backgroundColor: colour }} />
            </Pressable>
          );
        })}
        <View style={{ flex: 1 }} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s.vision.undo}
          disabled={!strokes.length}
          onPress={() => {
            tap();
            setStrokes(strokes.slice(0, -1));
          }}
          style={[{ height: 44, paddingHorizontal: 12, borderRadius: 999, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 4, opacity: strokes.length ? 1 : 0.45 }, shadow.card]}>
          <Icon name="back" size={18} color={colors.plum} />
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.plum }}>{s.vision.undo}</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s.vision.clear}
          disabled={!strokes.length}
          onPress={() => {
            tap();
            setStrokes([]);
          }}
          style={[{ height: 44, paddingHorizontal: 12, borderRadius: 999, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 4, opacity: strokes.length ? 1 : 0.45 }, shadow.card]}>
          <Icon name="trash" size={18} color={colors.plum} />
          <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.plum }}>{s.vision.clear}</Text>
        </Pressable>
      </View>

      <PrimaryButton label={s.vision.addDrawing} icon="plus" grow={false} disabled={!strokes.length} onPress={() => onAdd({ w: Math.round(size.w), h: Math.round(size.h), strokes })} />
    </Sheet>
  );
}

// ---- The board -------------------------------------------------------------------------------

const MAX_ITEMS = 12;
/** Board height as a share of its width. */
const BOARD_RATIO = 1.08;
/** Item size as a share of the board's width. */
const ITEM = 0.28;
const DRAWING = 0.36;

const sizeOf = (item: VisionItem) => (item.kind === 'drawing' ? DRAWING : ITEM);

/** Centre of an item as a share of the board (old items sit in their 3 x 3 slot). */
function centreOf(item: VisionItem) {
  return { cx: item.cx ?? (item.x + 0.5) / 3, cy: item.cy ?? (item.y + 0.5) / 3 };
}

/** Keep an item of this size fully on the board. */
function clampCentre(kind: VisionItem['kind'], cx: number, cy: number) {
  const half = (kind === 'drawing' ? DRAWING : ITEM) / 2;
  const halfY = half / BOARD_RATIO;
  return { cx: Math.min(1 - half, Math.max(half, cx)), cy: Math.min(1 - halfY, Math.max(halfY, cy)) };
}

/** A spot for a new item: the next 3 x 3 slot, nudged a little after the first 9. */
function spotFor(i: number, kind: VisionItem['kind']) {
  const slot = i % 9;
  const nudge = Math.floor(i / 9) * 0.06;
  return {
    x: slot % 3,
    y: Math.floor(slot / 3),
    ...clampCentre(kind, ((slot % 3) + 0.5) / 3 + nudge, (Math.floor(slot / 3) + 0.5) / 3 + nudge),
    rot: [-4, 3, -2, 2, -3, 4, -1, 3, -4][slot],
  };
}

function ItemBody({ item, size }: { item: VisionItem; size: number }) {
  const small = size < 80;
  const base = [{ width: size, height: size, borderRadius: small ? 12 : 18, alignItems: 'center' as const, justifyContent: 'center' as const, overflow: 'hidden' as const }, shadow.tile];
  if (item.kind === 'picture') {
    const p = PICTURES.find((x) => x.icon === item.value) ?? PICTURES[0];
    const [bg, fg] = tints[p.tint];
    return (
      <View style={[base, { backgroundColor: bg, gap: 4 }]}>
        <Icon name={p.icon} size={Math.round(size * 0.35)} strokeWidth={2} color={fg} />
        {!small && <Text style={{ fontFamily: fonts[800], fontSize: 12, color: fg }}>{s.vision.pictures[p.icon]}</Text>}
      </View>
    );
  }
  if (item.kind === 'words') {
    const note = NOTE_COLOURS[item.id.charCodeAt(item.id.length - 1) % NOTE_COLOURS.length];
    return (
      <View style={[base, { backgroundColor: note, padding: small ? 6 : 10, borderRadius: small ? 8 : 12 }]}>
        <Text numberOfLines={small ? 3 : 4} style={{ fontFamily: fonts[900], fontSize: small ? 11 : 14, lineHeight: small ? 14 : 18, color: colors.ink, textAlign: 'center' }}>
          {item.value}
        </Text>
      </View>
    );
  }
  if (item.kind === 'sticker') {
    return (
      <View style={[base, { backgroundColor: colors.white }]}>
        <Sticker id={item.value} size={Math.round(size * 0.66)} />
      </View>
    );
  }
  if (item.kind === 'drawing') {
    const d = parseDrawing(item.value);
    return (
      <View style={[base, { backgroundColor: '#FFFCF5', borderWidth: 2, borderColor: colors.track }]}>
        {d && <DrawingView drawing={d} width={size - 8} height={size - 8} />}
      </View>
    );
  }
  return (
    <View style={[base, { backgroundColor: colors.white }]}>
      <Image source={{ uri: item.value }} style={{ width: '100%', height: '100%' }} contentFit="cover" />
    </View>
  );
}

const itemName = (item: VisionItem) =>
  item.kind === 'words'
    ? item.value
    : item.kind === 'picture'
      ? s.vision.pictures[item.value]
      : item.kind === 'drawing'
        ? s.vision.drawing
        : item.kind === 'sticker'
          ? s.vision.shapes[item.value.split('-')[0]]
          : s.vision.tools.photo;

// One item on the board. Drag it to move it; tap it to pick it (then the X removes it).
function BoardItem({
  item,
  board,
  selected,
  onSelect,
  onMoved,
  onRemove,
}: {
  item: VisionItem;
  board: number;
  selected: boolean;
  onSelect: () => void;
  onMoved: (cx: number, cy: number) => void;
  onRemove: () => void;
}) {
  const size = Math.round(board * sizeOf(item));
  const height = board * BOARD_RATIO;
  const { cx, cy } = centreOf(item);
  const [pos] = useState(() => new Animated.ValueXY());
  const [lifted, setLifted] = useState(false);
  // The handler below is created once, so it reads the latest values from a ref.
  const lock = useScrollLock();
  const latest = useRef({ cx, cy, board, height, size, onSelect, onMoved, lock });
  useEffect(() => {
    latest.current = { cx, cy, board, height, size, onSelect, onMoved, lock };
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
        latest.current.lock(true);
      },
      onPanResponderMove: Animated.event([null, { dx: pos.x, dy: pos.y }], { useNativeDriver: false }),
      onPanResponderRelease: (_e, g) => {
        setLifted(false);
        const L = latest.current;
        L.lock(false);
        pos.setValue({ x: 0, y: 0 });
        if (Math.abs(g.dx) + Math.abs(g.dy) < 6) {
          tap();
          L.onSelect();
          return;
        }
        // Keep it inside the board.
        const half = L.size / 2;
        const nx = Math.min(L.board - half, Math.max(half, L.cx * L.board + g.dx)) / L.board;
        const ny = Math.min(L.height - half, Math.max(half, L.cy * L.height + g.dy)) / L.height;
        L.onMoved(nx, ny);
      },
      onPanResponderTerminate: () => {
        setLifted(false);
        latest.current.lock(false);
        pos.setValue({ x: 0, y: 0 });
      },
    }),
  );

  return (
    <>
      <Animated.View
        {...pan.panHandlers}
        accessible
        accessibilityRole="button"
        accessibilityLabel={itemName(item)}
        aria-selected={selected}
        onAccessibilityTap={onSelect}
        style={{
          position: 'absolute',
          left: cx * board - size / 2,
          top: cy * height - size / 2,
          width: size,
          height: size,
          zIndex: lifted ? 100 : selected ? 50 : 1,
          transform: [...pos.getTranslateTransform(), { rotate: `${item.rot}deg` }, { scale: lifted ? 1.08 : 1 }],
          ...(Platform.OS === 'web' && { cursor: lifted ? 'grabbing' : 'grab', touchAction: 'none' }),
        }}>
        <View style={selected ? { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum, borderRadius: 18 } : undefined}>
          <ItemBody item={item} size={size} />
        </View>
      </Animated.View>
      {selected && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${s.vision.removeItem}: ${itemName(item)}`}
          onPress={() => {
            tap();
            onRemove();
          }}
          hitSlop={8}
          style={{
            position: 'absolute',
            left: Math.min(board - 40, cx * board + size / 2 - 24),
            top: Math.max(4, cy * height - size / 2 - 12),
            zIndex: 200,
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: colors.coral,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Icon name="x" size={18} strokeWidth={3} color={colors.white} />
        </Pressable>
      )}
    </>
  );
}

type Tool = 'picture' | 'words' | 'draw' | 'photo';
const TOOLS: { id: Tool; icon: IconName }[] = [
  { id: 'picture', icon: 'image' },
  { id: 'words', icon: 'type' },
  { id: 'draw', icon: 'pencil' },
  { id: 'photo', icon: 'camera' },
];

// 1.3 Do: vision board. Skip is allowed. Prototype screen 13.
export function VisionScreen({ id, beat, next, back }: LessonCtx) {
  const vision = useStore((st) => st.answers.vision);
  const setAnswers = useStore((st) => st.setAnswers);
  const [tool, setTool] = useState<Tool | null>(null);
  const [words, setWords] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [board, setBoard] = useState(0);
  const full = vision.length >= MAX_ITEMS;

  const add = (kind: VisionItem['kind'], value: string) => {
    if (full) return;
    setAnswers((a) => ({ vision: [...a.vision, { id: `${Date.now()}`, kind, value, ...spotFor(a.vision.length, kind) }] }));
    setTool(null);
  };

  const remove = (item: VisionItem) => {
    if (item.kind === 'photo') removeMedia(item.value);
    setAnswers((a) => ({ vision: a.vision.filter((v) => v.id !== item.id) }));
    setSelected(null);
  };

  // Save the new spot, and put the item on top of the others.
  const moved = (item: VisionItem, cx: number, cy: number) =>
    setAnswers((a) => ({ vision: [...a.vision.filter((v) => v.id !== item.id), { ...item, cx, cy }] }));

  const photo = async (from: 'camera' | 'library') => {
    setPhotoError(null);
    try {
      const perm = from === 'camera' ? await ImagePicker.requestCameraPermissionsAsync() : await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        setPhotoError(from === 'camera' ? s.vision.needCamera : s.vision.needPhotos);
        return;
      }
      const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.6, allowsEditing: true, aspect: [1, 1] };
      const res = from === 'camera' ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
      if (res.canceled || !res.assets[0]) return;
      const kept = await keepMedia(res.assets[0].uri, 'photo');
      if (!kept) return setPhotoError(s.saving.noRoomPhoto);
      add('photo', kept);
    } catch {
      setPhotoError(from === 'camera' ? s.vision.needCamera : s.vision.needPhotos);
    }
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={s.vision.skip} onPress={next} />
            <PrimaryButton label={s.vision.save} icon="check" onPress={next} disabled={!vision.length} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.vision.sub}>
        {s.vision.title}
      </Title>

      <View style={[{ borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
        <View onLayout={(e) => setBoard(e.nativeEvent.layout.width)} style={{ width: '100%', aspectRatio: 1 / BOARD_RATIO, borderRadius: 24, overflow: 'hidden' }}>
          {/* Tapping empty board un-picks; it sits behind the items so their taps don't reach it. */}
          <Pressable accessible={false} onPress={() => setSelected(null)} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} />
          {vision.length === 0 ? (
            <View pointerEvents="none" style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <Icon name="image" size={40} strokeWidth={2} color={colors.dashed} />
              <Text style={{ maxWidth: 220, fontFamily: fonts[800], fontSize: 15, lineHeight: 21, color: colors.muted, textAlign: 'center' }}>{s.vision.empty}</Text>
            </View>
          ) : (
            board > 0 &&
            vision.map((item) => (
              <BoardItem
                key={item.id}
                item={item}
                board={board}
                selected={selected === item.id}
                onSelect={() => setSelected(selected === item.id ? null : item.id)}
                onMoved={(cx, cy) => moved(item, cx, cy)}
                onRemove={() => remove(item)}
              />
            ))
          )}
        </View>
      </View>
      {vision.length > 0 && (
        <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted, textAlign: 'center' }}>{full ? s.vision.full : s.vision.boardHint}</Text>
      )}

      <View style={{ flexDirection: 'row', gap: 10 }}>
        {TOOLS.map((t) => (
          <Pressable
            key={t.id}
            accessibilityRole="button"
            accessibilityLabel={s.vision.tools[t.id]}
            aria-disabled={full}
            disabled={full}
            onPress={() => {
              tap();
              setPhotoError(null);
              setSelected(null);
              setTool(t.id);
            }}
            style={[
              { flex: 1, height: 64, borderRadius: 20, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', gap: 2, opacity: full ? 0.45 : 1 },
              shadow.card,
            ]}>
            <Icon name={t.icon} size={22} color={colors.plum} />
            <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.plum }}>{s.vision.tools[t.id]}</Text>
          </Pressable>
        ))}
      </View>

      <Sheet visible={tool === 'picture'} onClose={() => setTool(null)} title={s.vision.pictureTitle}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {PICTURES.map((p) => {
            const [bg, fg] = tints[p.tint];
            return (
              <Pressable
                key={p.icon}
                accessibilityRole="button"
                accessibilityLabel={s.vision.pictures[p.icon]}
                onPress={() => {
                  tap();
                  add('picture', p.icon);
                }}
                style={{ width: '30%', flexGrow: 1, height: 88, borderRadius: 18, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <Icon name={p.icon} size={30} strokeWidth={2} color={fg} />
                <Text style={{ fontFamily: fonts[800], fontSize: 12, color: fg }}>{s.vision.pictures[p.icon]}</Text>
              </Pressable>
            );
          })}
        </View>
      </Sheet>

      <Sheet visible={tool === 'words'} onClose={() => setTool(null)} title={s.vision.wordsTitle}>
        <Field value={words} onChangeText={setWords} placeholder={s.vision.wordsPlaceholder} maxLength={40} autoFocus multiline />
        <PrimaryButton
          label={s.vision.add}
          icon="plus"
          grow={false}
          disabled={!words.trim()}
          onPress={() => {
            add('words', words.trim());
            setWords('');
          }}
        />
      </Sheet>

      {tool === 'draw' && <DrawPad onClose={() => setTool(null)} onAdd={(d) => add('drawing', JSON.stringify(d))} />}

      <Sheet visible={tool === 'photo'} onClose={() => setTool(null)} title={s.vision.photoTitle} sub={s.vision.photoSub}>
        <PrimaryButton label={s.vision.takePhoto} icon="camera" grow={false} onPress={() => photo('camera')} />
        <SecondaryButton label={s.vision.choosePhoto} icon="image" onPress={() => photo('library')} />
        {photoError && <Text style={{ fontFamily: fonts[800], fontSize: 14, lineHeight: 20, color: colors.coralText, textAlign: 'center' }}>{photoError}</Text>}
      </Sheet>
    </Screen>
  );
}

/** Small, read-only copy of her board (goal card), with everything where she put it. */
export function VisionPreview() {
  const vision = useStore((st) => st.answers.vision);
  const [board, setBoard] = useState(0);
  return (
    <View
      onLayout={(e) => setBoard(e.nativeEvent.layout.width)}
      accessibilityLabel={vision.map(itemName).join(', ')}
      style={{ width: '100%', aspectRatio: 1 / BOARD_RATIO, borderRadius: 18, backgroundColor: colors.bg, overflow: 'hidden' }}>
      {board > 0 &&
        vision.map((item) => {
          const size = Math.round(board * sizeOf(item));
          const { cx, cy } = centreOf(item);
          return (
            <View
              key={item.id}
              pointerEvents="none"
              style={{ position: 'absolute', left: cx * board - size / 2, top: cy * board * BOARD_RATIO - size / 2, transform: [{ rotate: `${item.rot}deg` }] }}>
              <ItemBody item={item} size={size} />
            </View>
          );
        })}
    </View>
  );
}
