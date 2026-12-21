import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { Chip, Grid3, gridCell, Icon, IconCircle, PlayBar, PrivateNote, Screen, Title, TopBar } from '@/components';
import { GoalCardView } from '@/lessons/goals';
import { mixLabel, yesCount } from '@/lessons/ideas';
import { kitItem } from '@/lessons/kit';
import { skillInfo } from '@/lessons/skills';
import { VisionPreview } from '@/lessons/vision';
import { s } from '@/strings';
import { Answers, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

// One saved item from My Kit, read-only. She changes it by doing the lesson again.
export default function KitItem() {
  const { item } = useLocalSearchParams<{ item: string }>();
  const answers = useStore((st) => st.answers);
  const k = kitItem(item);
  if (!k) return <Redirect href="/kit" />;

  return (
    <Screen>
      <TopBar label={s.home.nav.kit} onBack={() => (router.canGoBack() ? router.back() : router.replace('/kit'))} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <IconCircle icon={k.icon} tint={k.tint} size={52} iconSize={26} />
        <View style={{ flex: 1 }}>
          <Title sub={s.kit.from(k.lesson)}>{s.kit.items[k.id]}</Title>
        </View>
      </View>
      <Body id={k.id} a={answers} />
      <PrivateNote />
    </Screen>
  );
}

function Box({ children }: { children: ReactNode }) {
  return <View style={[{ gap: 12, padding: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>{children}</View>;
}

const line = { fontFamily: fonts[800], fontSize: 16, lineHeight: 23, color: colors.ink } as const;
const muted = { fontFamily: fonts[700], fontSize: 14, lineHeight: 20, color: colors.muted } as const;

function Recording({ uri }: { uri?: string }) {
  return uri ? <PlayBar uri={uri} /> : <Text style={muted}>{s.kit.noRecording}</Text>;
}

function Body({ id, a }: { id: string; a: Answers }) {
  switch (id) {
    case 'map': {
      const cards = a.skills.filter((k) => !k.startsWith('voice:'));
      const voices = a.skills.filter((k) => k.startsWith('voice:'));
      return (
        <>
          <Grid3 count={cards.length}>
            {cards.map((key) => {
              const info = skillInfo(key);
              return (
                <View
                  key={key}
                  accessibilityLabel={info.name}
                  style={[gridCell, { height: 96, padding: 8, borderRadius: 22, alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: colors.white }, shadow.card]}>
                  <Icon name={info.icon} size={28} color={colors.plum} />
                  <Text numberOfLines={2} style={{ fontFamily: fonts[800], fontSize: 13, lineHeight: 16, color: colors.ink, textAlign: 'center' }}>
                    {info.name}
                  </Text>
                </View>
              );
            })}
          </Grid3>
          {voices.map((key) => (
            <PlayBar key={key} uri={key.slice(6)} label={s.skills.voiceCard} />
          ))}
        </>
      );
    }
    case 'voice':
      return (
        <Box>
          {a.introRecording ? (
            <PlayBar uri={a.introRecording} />
          ) : (
            <>
              <Text style={muted}>{s.kit.pickedCard}</Text>
              {a.introCard && <Chip icon={skillInfo(a.introCard).icon} label={skillInfo(a.introCard).name} />}
            </>
          )}
        </Box>
      );
    case 'ask':
      return (
        <Box>
          <Text style={muted}>{s.thisWeek.askSub}</Text>
          <Recording uri={a.askRecording} />
        </Box>
      );
    case 'pitch':
      return (
        <Box>
          <Recording uri={a.pitchRecording} />
        </Box>
      );
    case 'ideas':
      return (
        <View style={{ gap: 10 }}>
          {[...a.ideas]
            .sort((x, y) => Number(y.id === a.favouriteIdea) - Number(x.id === a.favouriteIdea))
            .map((idea) => {
              const fav = idea.id === a.favouriteIdea;
              return (
                <View
                  key={idea.id}
                  style={[
                    { gap: 6, padding: 16, borderRadius: 24, backgroundColor: colors.white },
                    shadow.card,
                    fav && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum },
                  ]}>
                  {fav && (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <Icon name="star" size={16} color={colors.coralText} />
                      <Text style={{ fontFamily: fonts[900], fontSize: 13, color: colors.coralText }}>{s.kit.favourite}</Text>
                    </View>
                  )}
                  <Text style={{ fontFamily: fonts[900], fontSize: 18, lineHeight: 23, color: colors.plum }}>{idea.name}</Text>
                  <Text style={muted}>{mixLabel(idea.mix)}</Text>
                  {idea.check.some((c) => c !== null) && (
                    <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.success }}>{s.ideas.yesCount(yesCount(idea))}</Text>
                  )}
                  {idea.nameRecording && <PlayBar uri={idea.nameRecording} />}
                </View>
              );
            })}
        </View>
      );
    case 'board':
      return (
        <Box>
          <VisionPreview />
        </Box>
      );
    case 'goals':
      return <GoalCardView showVision={false} />;
    case 'practice':
      return (
        <View style={{ gap: 10 }}>
          {[...a.practice]
            .sort((x, y) => y.at - x.at)
            .map((run) => {
              const script = s.practice.scripts[run.situation];
              return (
                <Box key={run.at}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Icon name={run.mode === 'say' ? 'mic' : 'chat'} size={18} color={colors.plum} />
                    <Text style={[line, { flex: 1 }]}>{s.kit.practiceRun(s.practice.situations[run.situation], s.practice.levels[run.level])}</Text>
                  </View>
                  {run.mode === 'say' ? (
                    <Recording uri={run.recording} />
                  ) : (
                    (run.picks ?? []).map((p, i) => (
                      <Text key={i} style={muted}>
                        {script?.turns[i]?.replies[p]?.text}
                      </Text>
                    ))
                  )}
                </Box>
              );
            })}
        </View>
      );
    default:
      return null;
  }
}
