import { Pressable, Text, View } from 'react-native';

import { BottomBar, Eyebrow, Grid3, Icon, IconCircle, ListenButton, PickCard, PrimaryButton, Screen, tap, Title, TopBar } from '@/components';
import { s } from '@/strings';
import { useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from './engine';
import { GoalCardView } from './goals';
import { mixLabel } from './ideas';
import { skillInfo } from './skills';

// Recap: the first step of Watch in lessons 1.2 to 1.4. One or two taps on what she made last time.

function RecapScreen({ ctx, title, sub, children }: { ctx: LessonCtx; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={ctx.next} />
        </BottomBar>
      }>
      <TopBar label={label(ctx.id)} beat={ctx.beat} onBack={ctx.back} />
      <Eyebrow size={15}>{s.recap.eyebrow}</Eyebrow>
      <Title size={24} sub={sub}>
        {title}
      </Title>
      {children}
    </Screen>
  );
}

function Note({ text }: { text: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 24, backgroundColor: colors.successBg }}>
      <IconCircle icon="star" size={40} iconSize={20} bg={colors.successFill} color={colors.white} />
      <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>{text}</Text>
    </View>
  );
}

// 1.2 Recap: her skills map. "Tap the card you are most proud of." (new screen N4)
export function MapRecap(ctx: LessonCtx) {
  const picked = useStore((st) => st.answers.skills);
  const proud = useStore((st) => st.answers.proudSkill);
  const setAnswers = useStore((st) => st.setAnswers);
  return (
    <RecapScreen ctx={ctx} title={s.recap.mapTitle} sub={picked.length ? s.recap.mapSub : undefined}>
      {picked.length ? (
        <Grid3 count={picked.length}>
          {picked.map((k) => {
            const info = skillInfo(k);
            return <PickCard key={k} role="radio" name={info.name} icon={info.icon} on={proud === k} onPress={() => setAnswers({ proudSkill: k })} />;
          })}
        </Grid3>
      ) : (
        <Note text={s.recap.noCards} />
      )}
      {proud && picked.includes(proud) && <Note text={s.recap.proud(skillInfo(proud).name)} />}
    </RecapScreen>
  );
}

// 1.3 Recap: her favourite idea. Keep it or choose another.
export function IdeaRecap(ctx: LessonCtx) {
  const ideas = useStore((st) => st.answers.ideas);
  const fav = useStore((st) => st.answers.favouriteIdea);
  const setAnswers = useStore((st) => st.setAnswers);
  const favIdea = ideas.find((i) => i.id === fav);
  const others = ideas.filter((i) => i.id !== fav);

  return (
    <RecapScreen ctx={ctx} title={s.recap.ideaTitle} sub={ideas.length ? s.recap.ideaSub : undefined}>
      {!favIdea ? (
        <Note text={s.recap.noIdea} />
      ) : (
        <>
          <View
            style={[
              { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 24, backgroundColor: colors.white },
              shadow.card,
              { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.plum },
            ]}>
            <IconCircle icon="heart" size={50} iconSize={24} bg={colors.plum} color={colors.white} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 19, lineHeight: 24, color: colors.ink }}>{favIdea.name}</Text>
              <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted }}>{mixLabel(favIdea.mix)}</Text>
            </View>
            <Icon name="check" size={22} strokeWidth={3} color={colors.success} />
          </View>
          {others.length > 0 && (
            <View style={{ gap: 8 }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{s.recap.choose}</Text>
              {others.map((idea) => (
                <Pressable
                  key={idea.id}
                  accessibilityRole="radio"
                  aria-selected={false}
                  accessibilityLabel={s.ideas.fav(idea.name)}
                  onPress={() => {
                    tap();
                    setAnswers({ favouriteIdea: idea.id });
                  }}
                  style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
                  <IconCircle icon="heart" size={40} iconSize={20} bg={colors.chipDim} color={colors.muted} />
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.ink }}>{idea.name}</Text>
                    <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{mixLabel(idea.mix)}</Text>
                  </View>
                </Pressable>
              ))}
            </View>
          )}
        </>
      )}
    </RecapScreen>
  );
}

// 1.4 Recap: her goal card, read aloud (Listen is a placeholder for now).
export function GoalRecap(ctx: LessonCtx) {
  const a = useStore((st) => st.answers);
  const empty = !Object.values(a.goals).some(Boolean) && !a.goalsOwnWords && !a.firstStep.step;
  return (
    <RecapScreen ctx={ctx} title={s.recap.goalTitle} sub={empty ? s.recap.noGoal : s.recap.goalSub}>
      {!empty && (
        <>
          <View style={{ alignSelf: 'flex-start' }}>
            <ListenButton variant="pill" />
          </View>
          <GoalCardView showVision={false} />
        </>
      )}
    </RecapScreen>
  );
}
