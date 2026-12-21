import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import {
  BottomBar,
  Field,
  Icon,
  IconName,
  PrimaryButton,
  Screen,
  SecondaryButton,
  Sheet,
  tap,
  Title,
  TopBar,
} from '@/components';
import { keepMedia, removeMedia } from '@/files';
import { s } from '@/strings';
import { useStore, VisionItem } from '@/store';
import { colors, fonts, shadow, Tint, tints } from '@/theme';

import { label, LessonCtx } from './engine';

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

// "Draw" is simplified to colour shapes (stickers), not free drawing.
const STICKERS = ['circle-coral', 'circle-plum', 'star-gold', 'heart-pink', 'sun-gold', 'leaf-green', 'square-lilac', 'flower-coral'] as const;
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

const TILE = 96;
const SLOTS = 9; // 3 × 3 board

function slotFor(i: number) {
  const col = i % 3;
  const row = Math.floor(i / 3);
  return { x: col, y: row, rot: [-4, 3, -2, 2, -3, 4, -1, 3, -4][i] };
}

function BoardItem({
  item,
  selected,
  onPress,
  onRemove,
  tile = TILE,
}: {
  item: VisionItem;
  selected: boolean;
  onPress?: () => void;
  onRemove?: () => void;
  tile?: number;
}) {
  const small = tile < TILE;
  const base = [
    { width: '100%' as const, height: tile, borderRadius: 18, alignItems: 'center' as const, justifyContent: 'center' as const, overflow: 'hidden' as const },
    shadow.tile,
  ];
  let body;
  if (item.kind === 'picture') {
    const p = PICTURES.find((x) => x.icon === item.value) ?? PICTURES[0];
    const [bg, fg] = tints[p.tint];
    body = (
      <View style={[base, { backgroundColor: bg, gap: 4 }]}>
        <Icon name={p.icon} size={small ? 26 : 34} strokeWidth={2} color={fg} />
        {!small && <Text style={{ fontFamily: fonts[800], fontSize: 12, color: fg }}>{s.vision.pictures[p.icon]}</Text>}
      </View>
    );
  } else if (item.kind === 'words') {
    body = (
      <View style={[base, { backgroundColor: NOTE_COLOURS[Math.abs(item.x + item.y) % NOTE_COLOURS.length], padding: 10, borderRadius: 12 }]}>
        <Text numberOfLines={small ? 3 : 4} style={{ fontFamily: fonts[900], fontSize: small ? 12 : 14, lineHeight: small ? 15 : 18, color: colors.ink, textAlign: 'center' }}>
          {item.value}
        </Text>
      </View>
    );
  } else if (item.kind === 'sticker') {
    body = (
      <View style={[base, { backgroundColor: colors.white }]}>
        <Sticker id={item.value} size={small ? 40 : 64} />
      </View>
    );
  } else {
    body = (
      <View style={[base, { backgroundColor: colors.white }]}>
        <Image source={{ uri: item.value }} style={{ width: '100%', height: '100%' }} contentFit="cover" />
      </View>
    );
  }
  return (
    <View style={{ width: '31%', transform: [{ rotate: `${item.rot}deg` }] }}>
      <Pressable
        disabled={!onPress}
        accessibilityRole={onPress ? 'button' : 'image'}
        accessibilityLabel={item.kind === 'words' ? item.value : item.kind === 'picture' ? s.vision.pictures[item.value] : s.vision.tools[item.kind === 'sticker' ? 'draw' : 'photo']}
        onPress={() => {
          tap();
          onPress?.();
        }}
        style={selected ? { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum, borderRadius: 18 } : undefined}>
        {body}
      </Pressable>
      {selected && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s.vision.removeItem}
          onPress={() => {
            tap();
            onRemove?.();
          }}
          hitSlop={8}
          style={{ position: 'absolute', right: -10, top: -10, width: 36, height: 36, borderRadius: 18, backgroundColor: colors.coral, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="x" size={18} strokeWidth={3} color={colors.white} />
        </Pressable>
      )}
    </View>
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
  const full = vision.length >= SLOTS;

  const add = (kind: VisionItem['kind'], value: string) => {
    if (full) return;
    const i = vision.length;
    const { x, y, rot } = slotFor(i);
    setAnswers((a) => ({ vision: [...a.vision, { id: `${Date.now()}`, kind, value, x, y, rot }] }));
    setTool(null);
  };

  const remove = (item: VisionItem) => {
    if (item.kind === 'photo') removeMedia(item.value);
    // Re-flow the remaining items into the slots.
    setAnswers((a) => ({
      vision: a.vision.filter((v) => v.id !== item.id).map((v, i) => ({ ...v, ...slotFor(i) })),
    }));
    setSelected(null);
  };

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
      add('photo', await keepMedia(res.assets[0].uri, 'photo'));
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

      <Pressable
        accessible={false}
        onPress={() => setSelected(null)}
        style={[{ minHeight: 350, padding: 14, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
        {vision.length === 0 ? (
          <View style={{ flex: 1, minHeight: 322, alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <Icon name="image" size={40} strokeWidth={2} color={colors.dashed} />
            <Text style={{ maxWidth: 220, fontFamily: fonts[800], fontSize: 15, lineHeight: 21, color: colors.muted, textAlign: 'center' }}>{s.vision.empty}</Text>
          </View>
        ) : (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 14 }}>
            {vision.map((item) => (
              <BoardItem
                key={item.id}
                item={item}
                selected={selected === item.id}
                onPress={() => setSelected(selected === item.id ? null : item.id)}
                onRemove={() => remove(item)}
              />
            ))}
            {Array.from({ length: (3 - (vision.length % 3)) % 3 }, (_, i) => (
              <View key={`pad${i}`} style={{ width: '31%' }} />
            ))}
          </View>
        )}
      </Pressable>
      {full && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted, textAlign: 'center' }}>{s.vision.full}</Text>}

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

      <Sheet visible={tool === 'draw'} onClose={() => setTool(null)} title={s.vision.drawTitle}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {STICKERS.map((st) => (
            <Pressable
              key={st}
              accessibilityRole="button"
              accessibilityLabel={s.vision.shapes[st.split('-')[0]]}
              onPress={() => {
                tap();
                add('sticker', st);
              }}
              style={[{ width: '22%', flexGrow: 1, height: 76, borderRadius: 18, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' }, shadow.card]}>
              <Sticker id={st} size={44} />
            </Pressable>
          ))}
        </View>
      </Sheet>

      <Sheet visible={tool === 'photo'} onClose={() => setTool(null)} title={s.vision.photoTitle} sub={s.vision.photoSub}>
        <PrimaryButton label={s.vision.takePhoto} icon="camera" grow={false} onPress={() => photo('camera')} />
        <SecondaryButton label={s.vision.choosePhoto} icon="image" onPress={() => photo('library')} />
        {photoError && <Text style={{ fontFamily: fonts[800], fontSize: 14, lineHeight: 20, color: colors.coralText, textAlign: 'center' }}>{photoError}</Text>}
      </Sheet>
    </Screen>
  );
}

/** Small, read-only copy of her board (goal card). */
export function VisionPreview() {
  const vision = useStore((st) => st.answers.vision);
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 }}>
      {vision.map((item) => (
        <BoardItem key={item.id} item={item} selected={false} tile={64} />
      ))}
      {Array.from({ length: (3 - (vision.length % 3)) % 3 }, (_, i) => (
        <View key={`pad${i}`} style={{ width: '31%' }} />
      ))}
    </View>
  );
}
