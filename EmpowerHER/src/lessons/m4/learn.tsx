import { Href, router } from 'expo-router';
import { ComponentRef, ReactNode, useRef, useState } from 'react';
import { Text, View } from 'react-native';

import { BottomBar, Eyebrow, Icon, IconName, PlayBar, PrimaryButton, PrivateNote, Screen, SecondaryButton, Sheet, TextButton, Title, TopBar, VoiceSheet } from '@/components';
import { removeMedia } from '@/files';
import { s } from '@/strings';
import { againLessons, Answers, LESSONS, Thought, ThoughtId, TOPIC_LESSON, TopicId, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx, lessonUrl } from '../engine';
import { KitId, madeItems } from '../kit';
import { Dot, Pill } from '../m2/ui';
import { Feedback, GREEN_TXT } from '../m3/ui';
import { ChoiceCard } from './l41';
import { Shapes, Stat } from './l43';
import { Box, capture, M4Note, shareImage, SmallAction, TextSheet } from './ui';

// Lessons 4.3 and 4.4 for "I'm learning for now" (user decision, 22 December 2026; curriculum.md section 6).
// She has no launch to look back at, so she looks back at what she learned about business in the whole course.
// Every step can be skipped, and none needs writing.

const M = s.m4;
const T = M.learn;

function Next({ onPress, text = s.common.next, skip }: { onPress: () => void; text?: string; skip?: () => void }) {
  return (
    <BottomBar>
      <PrimaryButton label={text} icon="arrow" onPress={onPress} />
      {skip && <TextButton label={s.common.skip} onPress={skip} />}
    </BottomBar>
  );
}

const useLearned = () => useStore((st) => st.answers.learned);
function useSetLearned() {
  const setAnswers = useStore((st) => st.setAnswers);
  return (patch: (l: Answers['learned']) => Partial<Answers['learned']>) => setAnswers((a) => ({ learned: { ...a.learned, ...patch(a.learned) } }));
}

// 4.3, 1: well done. Only what she really finished and made.
export function WellScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const lessons = useStore((st) => st.lessons);
  const done = LESSONS.filter((l) => lessons[l].done).length;
  const made = madeItems(a).filter((k) => k.id !== 'learned');
  return (
    <Screen bottom={<Next onPress={next} text={T.well.next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <View style={{ alignItems: 'center', gap: 6, paddingVertical: 18, paddingHorizontal: 16, borderRadius: 28, backgroundColor: colors.plum, overflow: 'hidden' }}>
        <Shapes />
        <Icon name="award" size={36} color={colors.white} />
        <Text accessibilityRole="header" style={{ fontFamily: fonts[900], fontSize: 24, color: colors.white }}>
          {T.well.did}
        </Text>
        <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: '#EBD9F0', textAlign: 'center' }}>{T.well.text}</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Stat label={T.well.lessons} value={String(done)} />
        <Stat label={T.well.madeCount} value={String(made.length)} />
      </View>
      {made.length > 0 && (
        <Box>
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{T.well.made}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {made.map((k) => (
              <Tag key={k.id} icon={k.icon} text={s.kit.items[k.id as KitId]} />
            ))}
          </View>
        </Box>
      )}
    </Screen>
  );
}

/** A small word with a picture. Not a button. */
function Tag({ icon, text, bg = colors.bg }: { icon: IconName; text: string; bg?: string }) {
  return (
    <View style={{ minHeight: 34, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: bg, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <Icon name={icon} size={15} color={colors.plum} />
      <Text style={{ flexShrink: 1, fontFamily: fonts[800], fontSize: 14, color: colors.ink }}>{text}</Text>
    </View>
  );
}

const TOPICS = Object.keys(TOPIC_LESSON) as TopicId[];
const knownTopics = (l: Answers['learned']) => TOPICS.filter((t) => l.know[t] === 'know');

// 4.3, 2: what I know now. "I know this" or "See it again" for the 9 business topics of the course.
export function KnowScreen({ id, beat, next, back }: LessonCtx) {
  const l = useLearned();
  const set = useSetLearned();
  const n = knownTopics(l).length;
  const again = TOPICS.some((t) => l.know[t] === 'again');
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={T.know.sub}>
        {T.know.title}
      </Title>
      <View style={{ gap: 10 }}>
        {TOPICS.map((t) => {
          const [icon, name] = T.know.topics[t];
          const pick = (v: 'know' | 'again') => set((x) => ({ know: { ...x.know, [t]: x.know[t] === v ? undefined : v }, seen: x.seen?.filter((y) => y !== TOPIC_LESSON[t]) }));
          return (
            <Box key={t} style={{ gap: 10, paddingVertical: 12, paddingHorizontal: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Dot icon={icon as IconName} bg="#E7DDF4" color={colors.plum} size={40} iconSize={20} />
                <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 16, lineHeight: 21, color: colors.ink }}>{name}</Text>
              </View>
              <View accessibilityLabel={name} style={{ flexDirection: 'row', gap: 8 }}>
                <Pill label={T.know.yes} icon="check" on={l.know[t] === 'know'} onPress={() => pick('know')} />
                <Pill label={T.know.again} icon="refresh" on={l.know[t] === 'again'} onPress={() => pick('again')} />
              </View>
            </Box>
          );
        })}
      </View>
      {n > 0 && <Feedback head={T.know.knowHead(n)} />}
      {again && <M4Note icon="refresh" tone="rose" text={T.know.againText} />}
    </Screen>
  );
}

const THOUGHTS = Object.keys(T.thoughts.prompts) as ThoughtId[];
const hasThought = (t?: Thought) => !!t && (t.picks.length > 0 || !!t.text || !!t.recording);

// 4.3, 3: my thoughts. Tap an idea, say it, or write it.
export function ThoughtsScreen({ id, beat, next, back }: LessonCtx) {
  const l = useLearned();
  const set = useSetLearned();
  const [say, setSay] = useState<ThoughtId | null>(null);
  const [write, setWrite] = useState<ThoughtId | null>(null);
  const change = (t: ThoughtId, patch: Partial<Thought>) => set((x) => ({ thoughts: { ...x.thoughts, [t]: { picks: [], ...x.thoughts[t], ...patch } } }));
  const any = THOUGHTS.some((t) => hasThought(l.thoughts[t]));
  return (
    <Screen bottom={<Next onPress={next} skip={any ? undefined : next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={T.thoughts.sub}>
        {T.thoughts.title}
      </Title>
      {THOUGHTS.map((t) => {
        const [icon, title] = T.thoughts.prompts[t];
        const mine = l.thoughts[t];
        const picks = mine?.picks ?? [];
        return (
          <Box key={t} style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Dot icon={icon as IconName} bg={colors.coralBg} color={colors.coralText} size={40} iconSize={20} />
              <Text accessibilityRole="header" style={{ flex: 1, fontFamily: fonts[900], fontSize: 17, lineHeight: 22, color: colors.plum }}>
                {title}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {T.thoughts.ideas[t].map((idea) => {
                const on = picks.includes(idea);
                return <Pill key={idea} grow={false} icon={on ? 'check' : undefined} label={idea} on={on} onPress={() => change(t, { picks: on ? picks.filter((p) => p !== idea) : [...picks, idea] })} />;
              })}
            </View>
            {mine?.text ? <Text style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>“{mine.text}”</Text> : null}
            {mine?.recording ? <PlayBar uri={mine.recording} label={title} /> : null}
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <SmallAction icon="mic" text={T.thoughts.say} name={`${title}. ${T.thoughts.say}`} onPress={() => setSay(t)} />
              <SmallAction icon="pencil" text={T.thoughts.write} name={`${title}. ${T.thoughts.write}`} onPress={() => setWrite(t)} />
            </View>
          </Box>
        );
      })}
      <PrivateNote />
      {say && (
        <VoiceSheet
          title={T.thoughts.prompts[say][1]}
          saved={l.thoughts[say]?.recording}
          maxSec={60}
          onClose={() => setSay(null)}
          onKeep={(uri) => {
            change(say, { recording: uri });
            setSay(null);
          }}
          onDelete={() => {
            removeMedia(l.thoughts[say]?.recording);
            change(say, { recording: undefined });
          }}
        />
      )}
      <TextSheet visible={!!write} title={write ? T.thoughts.prompts[write][1] : ''} value={write ? l.thoughts[write]?.text : undefined} onClose={() => setWrite(null)} onSave={(v) => write && change(write, { text: v })} max={120} />
    </Screen>
  );
}

type ForMe = NonNullable<Answers['learned']['forMe']>;

// 4.3, 4: is business for me? Every answer is OK. "Not for me" goes straight to her card.
export function ForMeScreen({ id, beat, next, back }: LessonCtx) {
  const forMe = useLearned().forMe;
  const set = useSetLearned();
  const go = () => (forMe === 'notForMe' ? router.push(lessonUrl(id, 'show')) : next());
  return (
    <Screen bottom={<Next onPress={go} skip={forMe ? undefined : go} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={T.forMe.sub}>
        {T.forMe.title}
      </Title>
      <View style={{ gap: 10 }}>
        {(Object.keys(T.forMe.choices) as ForMe[]).map((k) => {
          const [icon, t] = T.forMe.choices[k];
          return <ChoiceCard key={k} icon={icon as IconName} title={t} on={forMe === k} onPress={() => set(() => ({ forMe: k }))} />;
        })}
      </View>
      {forMe && <Feedback head={T.forMe.replies[forMe][0]} text={T.forMe.replies[forMe][1]} />}
    </Screen>
  );
}

type HelpId = keyof typeof T.help.items;

// 4.3, 5: what would help me start? Each pick shows where the help is.
export function HelpScreen({ id, beat, next, back }: LessonCtx) {
  const help = useLearned().help;
  const set = useSetLearned();
  return (
    <Screen bottom={<Next onPress={next} skip={help.length ? undefined : next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={T.help.sub}>
        {T.help.title}
      </Title>
      <View style={{ gap: 10 }}>
        {(Object.keys(T.help.items) as HelpId[]).map((k) => {
          const [icon, t, tip] = T.help.items[k];
          const on = help.includes(k);
          return <ChoiceCard key={k} icon={icon as IconName} title={t} sub={on ? tip : undefined} on={on} onPress={() => set((x) => ({ help: on ? x.help.filter((h) => h !== k) : [...x.help, k] }))} />;
        })}
      </View>
    </Screen>
  );
}

/** "What I learned": her card (4.3 Show, 4.4 recap, My Kit). Voice notes stay on the phone: the picture only says she has one. */
export function LearnedCard({ a }: { a: Answers }) {
  const l = a.learned;
  const known = knownTopics(l);
  const again = againLessons(l).map((id) => TOPICS.find((t) => TOPIC_LESSON[t] === id)!);
  const helps = l.help.filter((h): h is HelpId => h in T.help.items);
  const empty = !known.length && !again.length && !THOUGHTS.some((t) => hasThought(l.thoughts[t])) && !l.forMe && !helps.length;
  return (
    <View style={{ gap: 10, padding: 16, borderRadius: 26, backgroundColor: colors.bg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.plum, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="book" size={24} color={colors.white} />
        </View>
        <Text accessibilityRole="header" style={{ flex: 1, fontFamily: fonts[900], fontSize: 20, color: colors.plum }}>
          {T.card.title}
        </Text>
      </View>
      {empty && <Text style={{ fontFamily: fonts[700], fontSize: 15, lineHeight: 21, color: colors.muted }}>{T.card.empty}</Text>}
      {known.length > 0 && (
        <CardPart icon="check" title={T.card.know} color={GREEN_TXT}>
          <Tags list={known.map((t) => T.know.topics[t] as readonly [string, string])} />
        </CardPart>
      )}
      {THOUGHTS.map((t) => {
        const mine = l.thoughts[t];
        if (!mine || !hasThought(mine)) return null;
        const [icon, title] = T.thoughts.prompts[t];
        return (
          <CardPart key={t} icon={icon as IconName} title={title}>
            {[...mine.picks, ...(mine.text ? [mine.text] : [])].map((x) => (
              <Text key={x} style={{ fontFamily: fonts[800], fontSize: 16, lineHeight: 22, color: colors.ink }}>
                {x}
              </Text>
            ))}
            {mine.recording && <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted }}>{T.card.voice}</Text>}
          </CardPart>
        );
      })}
      {l.forMe && (
        <CardPart icon="heart" title={T.card.forMe}>
          <Tags list={[T.forMe.choices[l.forMe]]} />
        </CardPart>
      )}
      {helps.length > 0 && l.forMe !== 'notForMe' && (
        <CardPart icon="hand" title={T.card.help}>
          <Tags list={helps.map((h) => [T.help.items[h][0], T.help.items[h][1]] as const)} />
        </CardPart>
      )}
      {again.length > 0 && (
        <CardPart icon="refresh" title={T.card.again}>
          <Tags list={again.map((t) => T.know.topics[t] as readonly [string, string])} />
        </CardPart>
      )}
    </View>
  );
}

function CardPart({ icon, title, color = colors.plum, children }: { icon: IconName; title: string; color?: string; children: ReactNode }) {
  return (
    <View style={[{ gap: 8, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Icon name={icon} size={16} strokeWidth={2.6} color={color} />
        <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 14, color }}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

const Tags = ({ list }: { list: readonly (readonly [string, string])[] }) => (
  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
    {list.map(([icon, text]) => (
      <Tag key={text} icon={icon as IconName} text={text} bg="#F7F1FA" />
    ))}
  </View>
);

/** Her voice notes, to play (never in the shared picture). */
export function LearnedVoices({ a }: { a: Answers }) {
  return (
    <>
      {THOUGHTS.map((t) => {
        const uri = a.learned.thoughts[t]?.recording;
        return uri ? <PlayBar key={t} uri={uri} label={T.thoughts.prompts[t][1]} /> : null;
      })}
    </>
  );
}

// 4.3 Show: her "What I learned" card. She can share it with her CSB group if she wants.
export function LearnedCardScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const ref = useRef<ComponentRef<typeof View>>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const share = async () => {
    setMsg(null);
    const image = await capture(ref);
    if (!image || !(await shareImage(image, 'what-i-learned.png'))) setMsg(M.card.cantShare);
  };
  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SecondaryButton label={T.card.share} icon="share" onPress={share} />
            <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 22, color: colors.muted }}>{T.card.sub}</Text>
      <View ref={ref} collapsable={false} style={{ marginHorizontal: -8 }}>
        <LearnedCard a={a} />
      </View>
      <LearnedVoices a={a} />
      {msg && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>{msg}</Text>}
      <PrivateNote />
    </Screen>
  );
}

// ---- 4.4 ----

// Recap: what she learned.
export function LearnedRecap({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Eyebrow size={15}>{s.recap.eyebrow}</Eyebrow>
      <Title size={24} sub={T.recap.sub}>
        {T.recap.title}
      </Title>
      <View style={{ marginHorizontal: -8 }}>
        <LearnedCard a={a} />
      </View>
    </Screen>
  );
}

type LearnNext = NonNullable<Answers['learnNext']>;

// S18 for "I'm learning for now": try it for real, keep learning, or keep it for later.
// "Try it for real" waits until she finishes the course, so she also answers the confidence questions and gets her certificate.
export function LearnNextScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const setAnswers = useStore((st) => st.setAnswers);
  const N = T.next;
  const again = againLessons(a.learned);
  const ready = a.learnNext !== 'real' || !!a.realPath;
  return (
    <Screen bottom={<Next onPress={next} skip={a.learnNext && ready ? undefined : next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={M.next.sub}>
        {M.next.title}
      </Title>
      <View style={{ gap: 10 }}>
        {(Object.keys(N.choices) as LearnNext[]).map((k) => {
          const [icon, t, d] = N.choices[k];
          return <ChoiceCard key={k} icon={icon as IconName} title={t} sub={d} on={a.learnNext === k} onPress={() => setAnswers({ learnNext: k })} />;
        })}
      </View>
      {a.learnNext === 'real' && (
        <View style={{ gap: 10 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{N.realHead}</Text>
          <RealChoices value={a.realPath} onPick={(p) => setAnswers({ realPath: p })} />
          {a.realPath && <Feedback head={M.path.sellHead} text={N.realNote} />}
        </View>
      )}
      {a.learnNext === 'keep' &&
        (again.length ? (
          <Box>
            <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{N.keepHead}</Text>
            {again.map((l) => (
              <Text key={l} style={{ fontFamily: fonts[800], fontSize: 15, lineHeight: 21, color: colors.ink }}>
                {label(l)}: {s.lesson.names[l]}
              </Text>
            ))}
            <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 20, color: colors.muted }}>{N.keepNote}</Text>
          </Box>
        ) : (
          <M4Note icon="book" tone="rose" text={N.keepNone} />
        ))}
      {a.learnNext === 'later' && <Feedback head={N.laterHead} text={N.laterText} />}
    </Screen>
  );
}

/** Selling or a service, for "Try it for real". */
export function RealChoices({ value, onPick }: { value?: 'sell' | 'service'; onPick: (p: 'sell' | 'service') => void }) {
  return (
    <View style={{ gap: 10 }}>
      {(['sell', 'service'] as const).map((p) => {
        const [icon, t, d] = M.path.choices[p];
        return <ChoiceCard key={p} icon={icon as IconName} title={t} sub={d} on={value === p} onPress={() => onPick(p)} />;
      })}
    </View>
  );
}

/** Start Module 4 for real: her choice changes, and lesson 4.1 opens for her own work. */
export function useStartForReal() {
  const choosePath = useStore((st) => st.choosePath);
  return (path: 'sell' | 'service') => {
    choosePath(path);
    router.push(lessonUrl('4.1', 'watch') as Href);
  };
}

/** "I want to try it": pick selling or a service, then lesson 4.1. */
export function TryRealSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const [path, setPath] = useState<'sell' | 'service' | undefined>();
  const start = useStartForReal();
  const S = M.launchSteps;
  return (
    <Sheet visible={visible} onClose={onClose} title={S.tryTitle} sub={S.trySub}>
      <RealChoices value={path} onPick={setPath} />
      <PrimaryButton
        label={S.tryGo}
        icon="arrow"
        grow={false}
        disabled={!path}
        onPress={() => {
          onClose();
          if (path) start(path);
        }}
      />
    </Sheet>
  );
}

