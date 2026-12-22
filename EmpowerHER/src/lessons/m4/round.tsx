import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { DashedButton, Field, Icon, PlayBar, PrimaryButton, Sheet, tap, VoiceSheet } from '@/components';
import { removeMedia } from '@/files';
import { s } from '@/strings';
import { Answers, PlanStep, RoundPlan, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { byWork } from '../work';
import { Pill } from '../m2/ui';
import { tryIdeas } from './l43';
import { planToday, PlanTask } from './sales';
import { newId, salesInfo, SmallAction } from './ui';

// Her own plan for a next round: the empty template (app/round.tsx), and her steps on the Home card (m4/launch.tsx).

const R = s.m4.round;

/** Her "try" picks as step ideas (words only), then short ideas for her kind of work. */
function stepIdeas(a: Answers) {
  const tries = tryIdeas(a).filter((t) => t !== s.m4.kst.ownNote);
  return { tries, ideas: byWork(R.step.list, salesInfo(a).work) as readonly string[] };
}

/** One empty box of the template: "On Monday, I will…". She adds steps, or leaves it empty. */
export function PlanBox({ title, prompt, steps, onChange }: { title: string; prompt: string; steps: PlanStep[]; onChange: (s: PlanStep[]) => void }) {
  const [adding, setAdding] = useState(false);
  const [saying, setSaying] = useState(false);
  const add = (x: Omit<PlanStep, 'id'>) => onChange([...steps, { id: newId(), ...x }]);
  const remove = (x: PlanStep) => {
    removeMedia(x.recording);
    onChange(steps.filter((y) => y.id !== x.id));
  };
  return (
    <View style={[{ gap: 8, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 22, backgroundColor: colors.white }, shadow.card]}>
      <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>
        {title}
      </Text>
      <Text style={{ fontFamily: fonts[700], fontSize: 15, color: colors.muted }}>{prompt}</Text>
      {steps.map((x) => (
        <View key={x.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 48, paddingLeft: x.recording ? 0 : 12, borderRadius: 16, backgroundColor: '#F7F1FA' }}>
          <View style={{ flex: 1 }}>
            {x.recording ? <PlayBar uri={x.recording} label={R.plan.voice} /> : <Text style={{ paddingVertical: 8, fontFamily: fonts[800], fontSize: 16, lineHeight: 21, color: colors.ink }}>{x.text}</Text>}
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${R.plan.remove}. ${x.text ?? R.plan.voice}`}
            onPress={() => {
              tap();
              remove(x);
            }}
            style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="trash" size={20} color={colors.muted} />
          </Pressable>
        </View>
      ))}
      <View style={{ flexDirection: 'row' }} accessibilityLabel={title}>
        <DashedButton label={R.plan.add} icon="plus" onPress={() => setAdding(true)} />
      </View>
      {adding && (
        <StepSheet
          title={prompt}
          onClose={() => setAdding(false)}
          onAdd={(text) => {
            add({ text });
            setAdding(false);
          }}
          onSay={() => {
            setAdding(false);
            setSaying(true);
          }}
        />
      )}
      {saying && (
        <VoiceSheet
          title={prompt}
          maxSec={30}
          onClose={() => setSaying(false)}
          onKeep={(uri) => {
            add({ recording: uri });
            setSaying(false);
          }}
        />
      )}
    </View>
  );
}

/** Add one step: write it, say it, or open some ideas. */
function StepSheet({ title, onClose, onAdd, onSay }: { title: string; onClose: () => void; onAdd: (text: string) => void; onSay: () => void }) {
  const a = useStore((st) => st.answers);
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const { tries, ideas } = stepIdeas(a);
  const save = () => draft.trim() && onAdd(draft.trim());
  return (
    <Sheet visible onClose={onClose} title={title}>
      <Field value={draft} onChangeText={setDraft} maxLength={80} accessibilityLabel={title} placeholder={R.step.write} returnKeyType="done" onSubmitEditing={save} />
      <PrimaryButton label={R.step.save} icon="check" grow={false} disabled={!draft.trim()} onPress={save} />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <SmallAction icon="mic" text={R.step.say} onPress={onSay} />
        <SmallAction icon="bulb" text={R.step.ideas} onPress={() => setOpen(!open)} />
      </View>
      {open && (
        <View style={{ gap: 10 }}>
          {tries.length > 0 && (
            <>
              <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{R.step.tries}</Text>
              <Ideas list={tries} onPick={onAdd} />
            </>
          )}
          <Ideas list={ideas.filter((t) => !tries.includes(t))} onPick={onAdd} />
        </View>
      )}
    </Sheet>
  );
}

const Ideas = ({ list, onPick }: { list: readonly string[]; onPick: (t: string) => void }) => (
  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
    {list.map((t) => (
      <Pill key={t} label={t} icon="plus" grow={false} on={false} onPress={() => onPick(t)} />
    ))}
  </View>
);

/** Her goal in a few words: "Sell 15 jars", her own words, or "My goal, in my voice". */
export function roundGoal(plan: Pick<RoundPlan, 'goalKind' | 'goalText' | 'goalVoice'>, numberText: string) {
  if (plan.goalKind === 'number') return numberText;
  return plan.goalText || (plan.goalVoice ? R.goal.voice : R.ready.noGoal);
}

/** A tick row on the Home card: one step she wrote or said. */
function StepRow({ t, on, onToggle }: { t: PlanTask; on: boolean; onToggle: () => void }) {
  const name = t.step.text ?? R.plan.voice;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <Pressable
        accessibilityRole="checkbox"
        aria-checked={on}
        accessibilityLabel={name}
        onPress={() => {
          tap();
          onToggle();
        }}
        style={{ flex: t.step.recording ? undefined : 1, minWidth: 44, minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ width: 30, height: 30, borderRadius: 10, borderWidth: 2, borderColor: on ? colors.successFill : colors.dashed, backgroundColor: on ? colors.successFill : colors.white, alignItems: 'center', justifyContent: 'center' }}>
          {on && <Icon name="check" size={18} strokeWidth={3.4} color={colors.white} />}
        </View>
        {!t.step.recording && <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 17, lineHeight: 22, color: on ? colors.muted : colors.ink }}>{name}</Text>}
      </Pressable>
      {t.step.recording && (
        <View style={{ flex: 1 }}>
          <PlayBar uri={t.step.recording} label={name} />
        </View>
      )}
    </View>
  );
}

/** Her steps for today, this week, or both. Open steps from before stay, and are never shown as missed. */
export function RoundToday({ tasks, ticks, day, weekday, onToggle }: { tasks: PlanTask[]; ticks: Answers['launch']['ticks']; day: number; weekday: number; onToggle: (key: string) => void }) {
  const C = R.card;
  const { today, thisWeek, earlier, next } = planToday(tasks, ticks, day);
  const rows = (list: PlanTask[]) => list.map((t) => <StepRow key={t.key} t={t} on={!!ticks[t.key]} onToggle={() => onToggle(t.key)} />);
  const byDay = tasks.some((t) => t.kind === 'day');
  const anyNow = today.length + thisWeek.length > 0;
  if (!tasks.length) return <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>{C.noSteps}</Text>;
  return (
    <View style={{ gap: 12 }}>
      {today.length > 0 && <Part title={C.today(R.weekdays[weekday])}>{rows(today)}</Part>}
      {thisWeek.length > 0 && <Part title={C.week(Math.floor(day / 7) + 1)}>{rows(thisWeek)}</Part>}
      {byDay && !today.length && <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>{C.nothing}</Text>}
      {!anyNow && !byDay && <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>{next ? C.nothing : C.allDone}</Text>}
      {!today.length && next && (
        <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.muted }}>
          {C.next} {next.kind === 'day' ? R.weekdays[(weekday + next.day - day) % 7] : R.plan.weekN(next.week + 1)}. {next.step.text ?? R.plan.voice}
        </Text>
      )}
      {earlier.length > 0 && <Part title={C.earlier}>{rows(earlier)}</Part>}
    </View>
  );
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 2 }}>
      <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 14, color: colors.coralText }}>
        {title}
      </Text>
      {children}
    </View>
  );
}

