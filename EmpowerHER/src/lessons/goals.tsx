import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import {
  BottomBar,
  Chip,
  Field,
  Grid3,
  Icon,
  IconCircle,
  IconName,
  PickCard,
  PrimaryButton,
  RoundButton,
  Screen,
  SecondaryButton,
  Sheet,
  tap,
  TextButton,
  Title,
  TopBar,
  VoiceSheet,
} from '@/components';
import { s } from '@/strings';
import { FirstStepPlan, useStore } from '@/store';
import { colors, fonts, shadow, Tint } from '@/theme';

import { label, LessonCtx } from './engine';
import { byWork, useWork } from './work';
import { productFor } from './ideas';
import { VisionPreview } from './vision';

type CardId = 'personal' | 'income';
const CARDS: { id: CardId; icon: IconName; tint: Tint }[] = [
  { id: 'personal', icon: 'star', tint: 'amber' },
  { id: 'income', icon: 'coins', tint: 'mint' },
];

/** The goal sentence as plain text, e.g. for My Kit. Empty blanks show as ___. */
export function goalText(card: CardId, goals: Record<string, string>) {
  return s.goals.parts[card].map((p) => (p.startsWith('{') ? goals[p.slice(1, -1)] || '___' : p)).join('');
}

function Blank({ value, onPress }: { value?: string; onPress: () => void }) {
  return (
    <Text
      accessibilityRole="button"
      onPress={onPress}
      suppressHighlighting
      style={{
        backgroundColor: colors.coralBg,
        color: value ? colors.coralText : colors.accent,
        textDecorationLine: 'underline',
        textDecorationColor: colors.accent,
      }}>
      {' '}
      {value || '______'}{' '}
    </Text>
  );
}

// 1.3 Do: my two goals. Fill the gaps (or speak, or write her own way). Prototype screen 14.
export function GoalsScreen({ id, beat, next, back }: LessonCtx) {
  const goals = useStore((st) => st.answers.goals);
  const recs = useStore((st) => st.answers.goalRecordings);
  const own = useStore((st) => st.answers.goalsOwnWords);
  const ideas = useStore((st) => st.answers.ideas);
  const fav = useStore((st) => st.answers.favouriteIdea);
  const setAnswers = useStore((st) => st.setAnswers);
  const work = useWork();
  const [blank, setBlank] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [saying, setSaying] = useState<CardId | null>(null);
  const [writing, setWriting] = useState(false);
  const [ownDraft, setOwnDraft] = useState(own ?? '');

  // What she sells, from her favourite idea's mix (not its business name), e.g. "weekly home meals".
  const favIdea = ideas.find((i) => i.id === fav);
  const favWhat = favIdea ? productFor(favIdea.mix) : undefined;
  const suggestions = (key: string) => {
    const base: readonly string[] = key === 'i2' ? byWork(s.goals.sellSuggestions, work) : (s.goals.suggestions[key] ?? []);
    return key === 'i2' && favWhat ? [favWhat, ...base.filter((b) => b !== favWhat)] : base;
  };

  const openBlank = (key: string) => {
    setDraft(goals[key] ?? '');
    setBlank(key);
  };
  const saveBlank = (value: string) => {
    if (!blank) return;
    const v = value.trim();
    setAnswers((a) => ({ goals: { ...a.goals, [blank]: v } }));
    setBlank(null);
  };

  const hasAny = Object.values(goals).some(Boolean) || !!own || Object.keys(recs).length > 0;

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.goals.save} icon="check" onPress={next} disabled={!hasAny} />
          <TextButton label={s.common.skip} onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.goals.sub}>
        {s.goals.title}
      </Title>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.coralBg }}>
        <Icon name="flower" size={18} color={colors.coralText} />
        <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, lineHeight: 20, color: colors.coralText }}>{s.goals.example}</Text>
      </View>

      {CARDS.map((c) => (
        <View key={c.id} style={[{ gap: 10, padding: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <IconCircle icon={c.icon} tint={c.tint} size={40} iconSize={20} />
            <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{s.goals[c.id]}</Text>
            {recs[c.id] && <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.success }}>{s.goals.recorded}</Text>}
            <RoundButton icon="mic" label={s.goals.sayIt} bg={colors.coralBg} color={colors.coralText} onPress={() => setSaying(c.id)} />
          </View>
          <Text style={{ fontFamily: fonts[800], fontSize: 18, lineHeight: 32, color: colors.ink }}>
            {s.goals.parts[c.id].map((p, i) =>
              p.startsWith('{') ? <Blank key={i} value={goals[p.slice(1, -1)]} onPress={() => openBlank(p.slice(1, -1))} /> : <Text key={i}>{p}</Text>,
            )}
          </Text>
        </View>
      ))}

      {own ? (
        <View style={[{ gap: 6, padding: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{s.goals.myWords}</Text>
          <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 23, color: colors.ink }}>{own}</Text>
        </View>
      ) : null}
      <TextButton label={s.goals.ownWay} icon="pencil" color={colors.plum} onPress={() => setWriting(true)} />

      <Sheet visible={!!blank} onClose={() => setBlank(null)} title={blank ? s.goals.blankTitles[blank] : ''}>
        <Field
          value={draft}
          onChangeText={setDraft}
          keyboardType={blank === 'i1' ? 'number-pad' : 'default'}
          maxLength={blank === 'i1' ? 6 : 50}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={() => saveBlank(draft)}
        />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {blank &&
            suggestions(blank).map((t) => <Chip key={t} icon={blank === 'i1' ? 'coins' : 'bulb'} label={blank === 'i1' ? `RM ${t}` : t} onPress={() => saveBlank(t)} />)}
        </View>
        <PrimaryButton label={s.goals.saveBlank} icon="check" grow={false} onPress={() => saveBlank(draft)} disabled={!draft.trim()} />
      </Sheet>

      <Sheet visible={writing} onClose={() => setWriting(false)} title={s.goals.ownTitle}>
        <Field value={ownDraft} onChangeText={setOwnDraft} placeholder={s.goals.ownPlaceholder} maxLength={300} multiline autoFocus />
        <PrimaryButton
          label={s.goals.saveBlank}
          icon="check"
          grow={false}
          onPress={() => {
            setAnswers({ goalsOwnWords: ownDraft.trim() || undefined });
            setWriting(false);
          }}
        />
      </Sheet>

      {saying && (
        <VoiceSheet
          title={s.goals.sayTitle}
          sub={s.goals.saySub}
          saved={recs[saying]}
          onClose={() => setSaying(null)}
          onKeep={(uri) => {
            setAnswers((a) => ({ goalRecordings: { ...a.goalRecordings, [saying]: uri } }));
            setSaying(null);
          }}
          onDelete={() =>
            setAnswers((a) => {
              const { [saying]: _gone, ...rest } = a.goalRecordings;
              return { goalRecordings: rest };
            })
          }
        />
      )}
    </Screen>
  );
}


// ---- 1.3 First-step plan ------------------------------------------------------------------

type TimeId = keyof typeof s.firstStep.times;
const TIMES: { id: TimeId; icon: IconName }[] = [
  { id: 'morning', icon: 'sun' },
  { id: 'afternoon', icon: 'sunset' },
  { id: 'evening', icon: 'moon' },
  { id: 'nap', icon: 'child' },
];

type BarrierId = keyof typeof s.ifThen.barriers;
const BARRIERS: { id: BarrierId; icon: IconName }[] = [
  { id: 'time', icon: 'clock' },
  { id: 'children', icon: 'child' },
  { id: 'money', icon: 'coins' },
  { id: 'shy', icon: 'smile' },
  { id: 'phone', icon: 'phone' },
  { id: 'other', icon: 'pencil' },
];

/** "Tuesday, nap time" */
export function whenText(plan: FirstStepPlan) {
  const day = plan.day !== undefined ? s.firstStep.dayNames[Number(plan.day)] : undefined;
  const time = plan.time ? s.firstStep.times[plan.time as TimeId]?.toLowerCase() : undefined;
  return s.thisWeek.when(day, time);
}

/** "If I have no time, I will do it at nap time." */
export function ifThenText(plan: FirstStepPlan) {
  if (!plan.barrier || !plan.ifThen) return '';
  return `${s.ifThen.ifs[plan.barrier as BarrierId] ?? s.ifThen.ifs.other}${s.ifThen.will}${plan.ifThen}.`;
}

function useFirstStep() {
  const plan = useStore((st) => st.answers.firstStep);
  const setAnswers = useStore((st) => st.setAnswers);
  const set = (p: Partial<FirstStepPlan>) => setAnswers((a) => ({ firstStep: { ...a.firstStep, ...p } }));
  return { plan, set };
}

// 1.3 Do: my first step and when (new screen N7). Skippable.
export function FirstStepScreen({ id, beat, next, back }: LessonCtx) {
  const { plan, set } = useFirstStep();
  const recording = useStore((st) => st.answers.goalRecordings.first);
  const setAnswers = useStore((st) => st.setAnswers);
  const [editing, setEditing] = useState(false);
  const [saying, setSaying] = useState(false);
  const [draft, setDraft] = useState('');

  const save = (v: string) => {
    set({ step: v.trim() || undefined });
    setEditing(false);
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={s.common.skipShort} onPress={next} />
            <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.firstStep.sub}>
        {s.firstStep.title}
      </Title>
      <View style={[{ gap: 10, padding: 16, borderRadius: 24, backgroundColor: colors.white }, shadow.card]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <IconCircle icon="arrow" tint="amber" size={40} iconSize={20} />
          <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{s.firstStep.what}</Text>
          {recording && <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.success }}>{s.goals.recorded}</Text>}
          <RoundButton icon="mic" label={s.goals.sayIt} bg={colors.coralBg} color={colors.coralText} onPress={() => setSaying(true)} />
        </View>
        <Text style={{ fontFamily: fonts[800], fontSize: 18, lineHeight: 32, color: colors.ink }}>
          {s.firstStep.parts.map((p, i) =>
            p.startsWith('{') ? (
              <Blank
                key={i}
                value={plan.step}
                onPress={() => {
                  setDraft(plan.step ?? '');
                  setEditing(true);
                }}
              />
            ) : (
              <Text key={i}>{p}</Text>
            ),
          )}
        </Text>
      </View>

      <View style={{ gap: 10 }}>
        <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{s.firstStep.when}</Text>
        <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 5 }}>
          {s.firstStep.days.map((d, i) => {
            const on = plan.day === String(i);
            return (
              <Pressable
                key={d}
                accessibilityRole="radio"
                aria-selected={on}
                accessibilityLabel={s.firstStep.dayNames[i]}
                onPress={() => {
                  tap();
                  set({ day: String(i) });
                }}
                style={[{ flex: 1, height: 44, borderRadius: 14, backgroundColor: on ? colors.plum : colors.white, alignItems: 'center', justifyContent: 'center' }, shadow.card]}>
                <Text style={{ fontFamily: fonts[900], fontSize: 13, color: on ? colors.white : colors.ink }}>{d}</Text>
              </Pressable>
            );
          })}
        </View>
        <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 8 }}>
          {TIMES.map((tm) => {
            const on = plan.time === tm.id;
            return (
              <Pressable
                key={tm.id}
                accessibilityRole="radio"
                aria-selected={on}
                accessibilityLabel={s.firstStep.times[tm.id]}
                onPress={() => {
                  tap();
                  set({ time: tm.id });
                }}
                style={[
                  { flex: 1, height: 76, borderRadius: 20, backgroundColor: on ? colors.accentBg : colors.white, alignItems: 'center', justifyContent: 'center', gap: 4 },
                  shadow.card,
                  on && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
                ]}>
                <Icon name={tm.icon} size={24} color={colors.plum} />
                <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.ink }}>{s.firstStep.times[tm.id]}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Sheet visible={editing} onClose={() => setEditing(false)} title={s.firstStep.blankTitle}>
        <Field value={draft} onChangeText={setDraft} maxLength={50} autoFocus returnKeyType="done" onSubmitEditing={() => save(draft)} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {s.firstStep.suggestions.map((t) => (
            <Chip key={t} icon="bulb" label={t} onPress={() => save(t)} />
          ))}
        </View>
        <PrimaryButton label={s.goals.saveBlank} icon="check" grow={false} onPress={() => save(draft)} disabled={!draft.trim()} />
      </Sheet>

      {saying && (
        <VoiceSheet
          title={s.firstStep.sayTitle}
          sub={s.goals.saySub}
          saved={recording}
          onClose={() => setSaying(false)}
          onKeep={(uri) => {
            setAnswers((a) => ({ goalRecordings: { ...a.goalRecordings, first: uri } }));
            setSaying(false);
          }}
          onDelete={() =>
            setAnswers((a) => {
              const { first: _gone, ...rest } = a.goalRecordings;
              return { goalRecordings: rest };
            })
          }
        />
      )}
    </Screen>
  );
}

// 1.3 Do: "If something stops me" (new screen N8). A suggested answer she can keep or change. Skippable.
export function IfThenScreen({ id, beat, next, back }: LessonCtx) {
  const { plan, set } = useFirstStep();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const barrier = plan.barrier as BarrierId | undefined;

  const pick = (b: BarrierId) => {
    set({ barrier: b, ifThen: s.ifThen.answers[b] || undefined });
    if (!s.ifThen.answers[b]) {
      setDraft('');
      setEditing(true);
    }
  };
  const save = () => {
    set({ ifThen: draft.trim() || undefined });
    setEditing(false);
  };

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={s.common.skipShort} onPress={next} />
            <PrimaryButton label={s.ifThen.save} icon="check" onPress={next} disabled={!barrier} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.ifThen.sub}>
        {s.ifThen.title}
      </Title>
      <Grid3 count={BARRIERS.length}>
        {BARRIERS.map((b) => (
          <PickCard key={b.id} role="radio" height={88} name={s.ifThen.barriers[b.id]} icon={b.icon} on={barrier === b.id} onPress={() => pick(b.id)} />
        ))}
      </Grid3>
      {barrier && (
        <View
          style={[
            { gap: 10, padding: 16, borderRadius: 24, backgroundColor: colors.white },
            shadow.card,
            { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.accent },
          ]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <IconCircle icon="bulb" tint="yellow" size={40} iconSize={20} />
            <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{s.ifThen.plan}</Text>
            <RoundButton
              icon="pencil"
              label={s.common.change}
              bg={colors.chipDim}
              onPress={() => {
                setDraft(plan.ifThen ?? '');
                setEditing(true);
              }}
            />
          </View>
          <Text style={{ fontFamily: fonts[800], fontSize: 18, lineHeight: 32, color: colors.ink }}>
            {s.ifThen.ifs[barrier]}
            {s.ifThen.will}
            <Blank
              value={plan.ifThen}
              onPress={() => {
                setDraft(plan.ifThen ?? '');
                setEditing(true);
              }}
            />
            .
          </Text>
        </View>
      )}

      <Sheet visible={editing} onClose={() => setEditing(false)} title={s.ifThen.changeTitle}>
        <Field value={draft} onChangeText={setDraft} maxLength={60} autoFocus returnKeyType="done" onSubmitEditing={save} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {Object.values(s.ifThen.answers)
            .filter(Boolean)
            .map((t) => (
              <Chip
                key={t}
                icon="bulb"
                label={t}
                onPress={() => {
                  set({ ifThen: t });
                  setEditing(false);
                }}
              />
            ))}
        </View>
        <PrimaryButton label={s.common.save} icon="check" grow={false} onPress={save} disabled={!draft.trim()} />
      </Sheet>
    </Screen>
  );
}

// ---- The goal card ------------------------------------------------------------------------

function Section({ icon, tint, title, children }: { icon: IconName; tint: Tint; title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <IconCircle icon={icon} tint={tint} size={32} iconSize={16} />
        <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.plum }}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

const lineStyle = { fontFamily: fonts[800], fontSize: 16, lineHeight: 23, color: colors.ink } as const;
const emptyStyle = { fontFamily: fonts[700], fontSize: 15, color: colors.muted } as const;

/** Her goal card: vision board, two goals, first-step plan. Used in 1.3 Show and the 1.4 recap. */
export function GoalCardView({ showVision = true }: { showVision?: boolean }) {
  const a = useStore((st) => st.answers);
  const goals = CARDS.filter((c) => Object.keys(a.goals).some((k) => k.startsWith(c.id === 'personal' ? 'p' : 'i') && a.goals[k]));
  const plan = a.firstStep;
  const when = whenText(plan);
  const ifThen = ifThenText(plan);
  return (
    <View style={[{ gap: 16, padding: 18, borderRadius: 28, backgroundColor: colors.white }, shadow.card]}>
      {showVision && (
        <Section icon="image" tint="lilac" title={s.goalCard.vision}>
          {a.vision.length ? <VisionPreview /> : <Text style={emptyStyle}>{s.goalCard.empty}</Text>}
        </Section>
      )}
      <Section icon="star" tint="amber" title={s.goalCard.goals}>
        {goals.length || a.goalsOwnWords ? (
          <>
            {goals.map((c) => (
              <Text key={c.id} style={lineStyle}>
                {goalText(c.id, a.goals)}
              </Text>
            ))}
            {a.goalsOwnWords ? <Text style={lineStyle}>{a.goalsOwnWords}</Text> : null}
          </>
        ) : (
          <Text style={emptyStyle}>{s.goalCard.empty}</Text>
        )}
      </Section>
      <Section icon="arrow" tint="coral" title={s.goalCard.plan}>
        {plan.step || when || ifThen ? (
          <>
            {plan.step && <Text style={lineStyle}>{s.firstStep.parts.map((p) => (p.startsWith('{') ? plan.step : p)).join('')}</Text>}
            {when ? <Text style={[lineStyle, { color: colors.muted }]}>{when}</Text> : null}
            {ifThen ? <Text style={lineStyle}>{ifThen}</Text> : null}
          </>
        ) : (
          <Text style={emptyStyle}>{s.goalCard.empty}</Text>
        )}
      </Section>
    </View>
  );
}

// 1.3 Show: her goal card, saved with the vision board and the first-step plan.
export function GoalCardScreen({ id, beat, next, back }: LessonCtx) {
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.goalCard.save} icon="check" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.goalCard.sub}>
        {s.goalCard.title}
      </Title>
      <GoalCardView />
    </Screen>
  );
}
