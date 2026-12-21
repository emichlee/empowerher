import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Icon, IconCircle, tap, VoiceSheet } from '@/components';
import { s } from '@/strings';
import { CHALLENGES, ChallengeId, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { whenText } from './goals';

// "This week" challenges (curriculum.md 1.1 and 1.3): optional, done over several days, never lock a lesson.
// Shown on the lesson-done screen now, and on Home in Phase 5 (new screen N12).

export function ThisWeekCard({ challenge }: { challenge: ChallengeId }) {
  const done = useStore((st) => !!st.answers.thisWeek[challenge]);
  const askRecording = useStore((st) => st.answers.askRecording);
  const plan = useStore((st) => st.answers.firstStep);
  const setAnswers = useStore((st) => st.setAnswers);
  const [recording, setRecording] = useState(false);

  const setDone = (v: boolean) => setAnswers((a) => ({ thisWeek: { ...a.thisWeek, [challenge]: v } }));

  const ask = challenge === 'askSomeone';
  const title = ask ? s.thisWeek.askSomeone : s.thisWeek.firstStep(plan.step);
  const sub = ask ? s.thisWeek.askSub : whenText(plan) || s.thisWeek.firstStepSub;

  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 22, backgroundColor: colors.white }, shadow.card]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={title}
        disabled={!ask}
        onPress={() => {
          tap();
          setRecording(true);
        }}
        style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <IconCircle icon={ask ? 'mic' : 'arrow'} tint={ask ? 'coral' : 'amber'} size={40} iconSize={20} />
        <View style={{ flex: 1, gap: 1 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 16, lineHeight: 21, color: done ? colors.muted : colors.ink }}>{title}</Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 13, color: colors.muted }}>{sub || s.thisWeek.from(CHALLENGES[challenge])}</Text>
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
            setAnswers((a) => ({ askRecording: uri, thisWeek: { ...a.thisWeek, askSomeone: true } }));
            setRecording(false);
          }}
          onDelete={() => setAnswers({ askRecording: undefined })}
        />
      )}
    </View>
  );
}

/** The challenge a lesson adds, if any. */
export function challengeFor(id: string): ChallengeId | undefined {
  return (Object.keys(CHALLENGES) as ChallengeId[]).find((c) => CHALLENGES[c] === id);
}

export function ThisWeekBlock({ challenge }: { challenge: ChallengeId }) {
  return (
    <View style={{ alignSelf: 'stretch', gap: 8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <Text style={{ fontFamily: fonts[900], fontSize: 18, color: colors.plum }}>{s.thisWeek.title}</Text>
        <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.muted }}>{s.thisWeek.optional}</Text>
      </View>
      <ThisWeekCard challenge={challenge} />
    </View>
  );
}
