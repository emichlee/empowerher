import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Text, View } from 'react-native';

import { BottomBar, Chip, Confetti, ConfettiPiece, Eyebrow, Icon, ListenButton, PrimaryButton, Screen } from '@/components';
import { KIT, KitId } from '@/lessons/kit';
import { badgeText } from '@/lessons/praise';
import { s } from '@/strings';
import { isModuleN, ModuleN, moduleDone, useStore } from '@/store';
import { colors, fonts } from '@/theme';

// Prototype screen 20: Module 1 badge, with what was added to her Business Kit.
const CHIPS: Record<ModuleN, KitId[]> = { 1: ['map', 'ideas', 'board', 'goals'], 2: ['shop', 'photos', 'poster', 'caption'], 3: ['budget', 'priceSheet', 'saving', 'safeMoney'], 4: ['productCard', 'planCard', 'advert', 'results', 'learned', 'proudWall'] };

const PIECES: ConfettiPiece[] = [
  [34, 70, colors.accent, 20, 'r'],
  [96, 150, colors.gold, -25, 'c'],
  [70, 260, colors.plum, 35, 'r'],
  [24, 360, colors.successFill, 10, 'c'],
  [300, 64, colors.successFill, 0, 'c'],
  [352, 150, colors.accent, -30, 'r'],
  [318, 270, colors.gold, 45, 'r'],
  [360, 370, colors.plum, 60, 'c'],
  [150, 40, colors.gold, 15, 'r'],
  [240, 120, colors.plum, -10, 'c'],
  [340, 660, colors.accent, 25, 'c'],
  [40, 690, colors.gold, -40, 'r'],
];

export default function Badge() {
  const { n } = useLocalSearchParams<{ n: string }>();
  const m = Number(n);
  const finished = useStore((st) => isModuleN(m) && moduleDone(st.lessons, m));
  const answers = useStore((st) => st.answers);
  const addBadge = useStore((st) => st.addBadge);

  useEffect(() => {
    if (finished) addBadge(`module${m}`);
  }, [finished, addBadge, m]);

  if (!isModuleN(m) || !finished) return <Redirect href="/home" />;

  const chips = CHIPS[m].map((id) => KIT.find((k) => k.id === id)!).filter((k) => k.count(answers) !== null);

  const goHome = () => {
    if (router.canDismiss()) router.dismissAll();
    router.replace('/home');
  };
  // After the last module: the course-complete screen.
  const last = m === 4;

  return (
    <Screen
      background={<Confetti pieces={PIECES} big />}
      bottom={
        <BottomBar>
          {last ? <PrimaryButton label={s.badge.next} icon="arrow" onPress={() => router.replace('/complete')} /> : <PrimaryButton label={s.badge.home} icon="home" onPress={goHome} />}
        </BottomBar>
      }>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <ListenButton />
      </View>
      <View style={{ alignItems: 'center', gap: 16, paddingTop: 8 }}>
        <View accessibilityLabel={s.badge.label(m)} accessibilityRole="image" style={{ width: 200, height: 220, alignItems: 'center' }}>
          {/* Ribbons behind the medal. */}
          {[-14, 14].map((r) => (
            <View
              key={r}
              style={{
                position: 'absolute',
                top: 130,
                left: 100 - 17 + (r < 0 ? -22 : 22),
                width: 34,
                height: 76,
                borderBottomLeftRadius: 4,
                borderBottomRightRadius: 4,
                backgroundColor: r < 0 ? colors.accent : colors.coral,
                transform: [{ rotate: `${r}deg` }],
              }}
            />
          ))}
          <View
            style={{
              width: 170,
              height: 170,
              borderRadius: 85,
              backgroundColor: colors.plum,
              borderWidth: 10,
              borderColor: colors.gold,
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 24px rgba(91,42,110,0.3)',
            }}>
            <Icon name="star" size={76} color={colors.white} strokeWidth={2} />
          </View>
        </View>
        <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 34, lineHeight: 40, color: colors.plum, textAlign: 'center' }}>
          {s.badge.title(m)}
        </Text>
        <Text style={{ maxWidth: 300, fontFamily: fonts[700], fontSize: 17, lineHeight: 24, color: colors.muted, textAlign: 'center' }}>{badgeText(m, answers)}</Text>
        {chips.length > 0 && (
          <View style={{ alignItems: 'center', gap: 10, marginTop: 6 }}>
            <Eyebrow>{s.badge.kit.toUpperCase()}</Eyebrow>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
              {chips.map((k) => (
                <Chip key={k.id} small icon={k.icon} label={s.badge.chips[k.id as keyof typeof s.badge.chips]} />
              ))}
            </View>
          </View>
        )}
      </View>
    </Screen>
  );
}
