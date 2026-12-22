import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Icon, IconCircle, IconName, tap, VoiceSheet } from '@/components';
import { s } from '@/strings';
import { Answers, CHALLENGES, ChallengeId, useStore } from '@/store';
import { colors, fonts, shadow, Tint } from '@/theme';

import { whenText } from './goals';
import { JarCard } from './m3/l33';

// "This week" challenges (curriculum.md 1.1 and 1.3): optional, done over several days, never lock a lesson.
// Shown on the lesson-done screen now, and on Home in Phase 5 (new screen N12).

export function ThisWeekCard({ challenge }: { challenge: ChallengeId }) {
  // The small jar has its own card: a 4-week calendar (3.3, screen P16).
  if (challenge === 'smallJar') return <JarCard />;
  return <TickCard challenge={challenge} />;
}

function TickCard({ challenge }: { challenge: ChallengeId }) {
  const done = useStore((st) => !!st.answers.thisWeek[challenge]);
  const askRecording = useStore((st) => st.answers.askRecording);
  const plan = useStore((st) => st.answers.firstStep);
  const setAnswers = useStore((st) => st.setAnswers);
  const [recording, setRecording] = useState(false);

  const setDone = (v: boolean) => setAnswers((a) => ({ thisWeek: { ...a.thisWeek, [challenge]: v } }));

  const ask = challenge === 'askSomeone';
  const { icon, tint } = LOOK[challenge];
  const [title, sub] =
    challenge === 'askSomeone'
      ? [s.thisWeek.askSomeone, s.thisWeek.askSub]
      : challenge === 'firstStep'
        ? [s.thisWeek.firstStep(plan.step), whenText(plan) || s.thisWeek.firstStepSub]
        : challenge === 'labelsCatalog'
          ? [s.thisWeek.labelsCatalog, s.thisWeek.labelsCatalogSub]
          : [s.thisWeek.post3, s.thisWeek.post3Sub];

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          paddingVertical: 12,
          paddingHorizontal: 14,
          borderRadius: 22,
          backgroundColor: colors.white,
        },
        shadow.card,
      ]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={title}
        disabled={!ask}
        onPress={() => {
          tap();
          setRecording(true);
        }}
        style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <IconCircle icon={icon} tint={tint} size={40} iconSize={20} />
        <View style={{ flex: 1, gap: 1 }}>
          <Text
            style={{
              fontFamily: fonts[900],
              fontSize: 16,
              lineHeight: 21,
              color: done ? colors.muted : colors.ink,
            }}>
            {title}
          </Text>
          <Text
            style={{
              fontFamily: fonts[700],
              fontSize: 13,
              color: colors.muted,
            }}>
            {sub || s.thisWeek.from(CHALLENGES[challenge])}
          </Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="checkbox"
        aria-checked={done}
        accessibilityLabel={s.thisWeek.tick(title)}
        onPress={() => {
          tap();
          setDone(!done);
        }}
        hitSlop={6}
        style={{
          width: 32,
          height: 32,
          borderRadius: 10,
          borderWidth: 2.5,
          borderColor: done ? colors.successFill : colors.dashed,
          backgroundColor: done ? colors.successFill : colors.white,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {done && <Icon name="check" size={18} strokeWidth={3.2} color={colors.white} />}
      </Pressable>
      {recording && (
        <VoiceSheet
          title={s.thisWeek.askSomeone}
          sub={s.thisWeek.askSub}
          saved={askRecording}
          onClose={() => setRecording(false)}
          onKeep={(uri) => {
            setAnswers((a) => ({
              askRecording: uri,
              thisWeek: { ...a.thisWeek, askSomeone: true },
            }));
            setRecording(false);
          }}
          onDelete={() => setAnswers({ askRecording: undefined })}
        />
      )}
    </View>
  );
}

const LOOK: Record<ChallengeId, { icon: IconName; tint: Tint }> = {
  askSomeone: { icon: 'mic', tint: 'coral' },
  firstStep: { icon: 'arrow', tint: 'amber' },
  labelsCatalog: { icon: 'list', tint: 'lilac' },
  post3: { icon: 'chat', tint: 'mint' },
  smallJar: { icon: 'jar', tint: 'mint' },
};

/** The challenge a lesson adds, if any. Labels and catalog only if she set up WhatsApp Business for real. */
export function challengeFor(id: string, answers: Answers): ChallengeId | undefined {
  const c = (Object.keys(CHALLENGES) as ChallengeId[]).find((k) => CHALLENGES[k] === id);
  if (c === 'labelsCatalog' && !answers.shop.real) return undefined;
  return c;
}

export function ThisWeekBlock({ challenge }: { challenge: ChallengeId }) {
  return (
    <View style={{ alignSelf: 'stretch', gap: 8 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'baseline',
          justifyContent: 'space-between',
        }}>
        <Text style={{ fontFamily: fonts[900], fontSize: 18, color: colors.plum }}>{s.thisWeek.title}</Text>
        <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{s.thisWeek.optional}</Text>
      </View>
      <ThisWeekCard challenge={challenge} />
    </View>
  );
}
