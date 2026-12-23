import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { BottomBar, Icon, IconName, PrimaryButton, Screen, tap, Title, TopBar, WatchedStrip } from '@/components';
import { s } from '@/strings';
import { ScamAnswer, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from '../engine';
import { LINKS } from './links';
import { Dot, LabelRow, LinkRow, myOs, Note, ResultBox, ShowMeSheet, TickBox, WhiteCard } from './ui';

// Lesson 2.1 Phone basics and staying safe (curriculum.md section 4). Screens M2 to M7.

export type SkillId = keyof typeof s.m2.skills.items;
const SKILLS: { id: SkillId; icon: IconName }[] = [
  { id: 'photo', icon: 'camera' },
  { id: 'gallery', icon: 'image' },
  { id: 'screenshot', icon: 'screen' },
  { id: 'voice', icon: 'mic' },
  { id: 'google', icon: 'globe' },
];

/** Show me steps for one skill. */
export function SkillSteps({ id, onClose, onDone }: { id: SkillId; onClose: () => void; onDone?: () => void }) {
  if (id === 'screenshot') {
    const st = s.m2.steps.screenshot;
    return (
      <ShowMeSheet
        visible
        onClose={onClose}
        onDone={onDone}
        title={st.title}
        sub={st.sub}
        android={st.android}
        iphone={st.iphone}
        drawPhone
        help={{ label: myOs() === 'iphone' ? st.helpIphone : st.helpAndroid, url: LINKS.screenshotHelp }}
      />
    );
  }
  const st = s.m2.steps[id];
  return <ShowMeSheet visible onClose={onClose} onDone={onDone} title={st.title} steps={st.steps} />;
}

// M2: skill check. "I can" or "Show me" for each skill.
export function SkillCheckScreen({ id, beat, next, back }: LessonCtx) {
  const skills = useStore((st) => st.answers.phoneSkills);
  const setAnswers = useStore((st) => st.setAnswers);
  const [open, setOpen] = useState<SkillId | null>(null);
  const set = (k: SkillId, v: 'yes' | 'show') => setAnswers((a) => ({ phoneSkills: { ...a.phoneSkills, [k]: v } }));
  const allYes = SKILLS.every((k) => skills[k.id] === 'yes');

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <WatchedStrip text={s.m2.watchedStrip['2.1']} onPress={back} />
      <Title size={24} sub={s.m2.skills.sub}>
        {s.m2.skills.title}
      </Title>
      <View style={{ gap: 10 }}>
        {SKILLS.map((k) => {
          const v = skills[k.id];
          const name = s.m2.skills.items[k.id];
          return (
            <View key={k.id} style={[{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10, paddingLeft: 12, paddingRight: 10, borderRadius: 22, backgroundColor: colors.white }, shadow.card]}>
              <Dot icon={k.icon} bg="#E7DDF4" color={colors.plum} size={36} iconSize={18} />
              <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 15, lineHeight: 19, color: colors.ink }}>{name}</Text>
              <Pressable
                accessibilityRole="checkbox"
                aria-checked={v === 'yes'}
                accessibilityLabel={`${s.m2.iCan}: ${name}`}
                onPress={() => {
                  tap();
                  set(k.id, 'yes');
                }}
                style={[
                  { height: 44, paddingHorizontal: 11, borderRadius: 999, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: v === 'yes' ? colors.successBg : '#F6EEF2' },
                  v === 'yes' && { outlineWidth: 2.5, outlineStyle: 'solid', outlineColor: colors.successFill },
                ]}>
                <Icon name="check" size={16} strokeWidth={3} color={v === 'yes' ? colors.success : colors.muted} />
                <Text style={{ fontFamily: fonts[800], fontSize: 14, color: v === 'yes' ? colors.success : colors.muted }}>{s.m2.iCan}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${s.m2.showMe}: ${name}`}
                onPress={() => {
                  tap();
                  if (v !== 'yes') set(k.id, 'show');
                  setOpen(k.id);
                }}
                style={{ height: 44, paddingHorizontal: 11, borderRadius: 999, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: v === 'show' ? colors.coral : colors.coralBg }}>
                <Icon name="play" size={14} color={v === 'show' ? colors.white : colors.coralText} />
                <Text style={{ fontFamily: fonts[800], fontSize: 14, color: v === 'show' ? colors.white : colors.coralText }}>{s.m2.showMe}</Text>
              </Pressable>
            </View>
          );
        })}
      </View>
      {allYes && <Note icon="star" tone="lilac" text={s.m2.skills.allDone} />}
      {open && <SkillSteps id={open} onClose={() => setOpen(null)} onDone={() => set(open, 'yes')} />}
    </Screen>
  );
}

export type PrivacyId = keyof typeof s.m2.private.items;
const PRIVACY: PrivacyId[] = ['lock', 'chatLock', 'logout', 'deleteData'];

/** Show me steps for one privacy item. */
export function PrivacySteps({ id, onClose, onDone }: { id: PrivacyId; onClose: () => void; onDone?: () => void }) {
  const st = s.m2.steps;
  if (id === 'lock') return <ShowMeSheet visible onClose={onClose} onDone={onDone} title={st.lock.title} android={st.lock.android} iphone={st.lock.iphone} />;
  if (id === 'chatLock')
    return <ShowMeSheet visible onClose={onClose} onDone={onDone} title={st.chatLock.title} steps={st.chatLock.steps} help={{ label: st.chatLock.help, url: LINKS.chatLock }} />;
  if (id === 'logout') return <ShowMeSheet visible onClose={onClose} onDone={onDone} title={st.logout.title} steps={st.logout.steps} />;
  return (
    <ShowMeSheet
      visible
      onClose={onClose}
      onDone={onDone}
      title={st.deleteData.title}
      steps={st.deleteData.steps}
      extra={
        <LinkRow
          icon="gear"
          title={st.deleteData.open}
          dashed
          onPress={() => {
            onClose();
            router.push('/settings');
          }}
        />
      }
    />
  );
}

// M4: keep my phone private. A checklist, each with Show me steps.
export function PrivateScreen({ id, beat, next, back }: LessonCtx) {
  const privacy = useStore((st) => st.answers.privacy);
  const setAnswers = useStore((st) => st.setAnswers);
  const [open, setOpen] = useState<PrivacyId | null>(null);
  const set = (k: PrivacyId, v: 'done' | 'later') => setAnswers((a) => ({ privacy: { ...a.privacy, [k]: v } }));

  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.m2.private.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.m2.private.sub}>
        {s.m2.private.title}
      </Title>
      <View style={{ gap: 10 }}>
        {PRIVACY.map((k) => {
          const on = privacy[k] === 'done';
          const name = s.m2.private.items[k];
          return (
            <View key={k} style={[{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingLeft: 12, paddingRight: 10, borderRadius: 22, backgroundColor: colors.white }, shadow.card]}>
              <TickBox on={on} label={s.m2.private.tick(name)} onPress={() => set(k, on ? 'later' : 'done')} />
              <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 16, lineHeight: 21, color: on ? colors.muted : colors.ink }}>{name}</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`${s.m2.showMe}: ${name}`}
                onPress={() => {
                  tap();
                  setOpen(k);
                }}
                style={{ height: 44, paddingHorizontal: 12, borderRadius: 999, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.coralBg }}>
                <Icon name="play" size={14} color={colors.coralText} />
                <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.coralText }}>{s.m2.showMe}</Text>
              </Pressable>
            </View>
          );
        })}
      </View>
      <Note icon="help" tone="lilac" text={s.m2.private.note} />
      {open && <PrivacySteps id={open} onClose={() => setOpen(null)} onDone={() => set(open, 'done')} />}
    </Screen>
  );
}

const CARDS = s.m2.scam.cards;

export type ScamCard = { title: string; from: string; icon: string; text: string; answer: ScamAnswer; why: string; todo: string; sign?: string; receipt?: string };

export const scamScore = (answers: (ScamAnswer | null)[], cards: readonly ScamCard[] = CARDS) => cards.filter((c, i) => answers[i] === c.answer).length;

// M5 and M6: real or scam? 8 cards. After each, kind feedback and the warning sign.
export function ScamScreen(ctx: LessonCtx) {
  const answers = useStore((st) => st.answers.scam);
  const setAnswers = useStore((st) => st.setAnswers);
  return <ScamGame ctx={ctx} cards={CARDS} answers={answers} save={(scam) => setAnswers({ scam })} />;
}

/** The Real or scam game, also used for the money cards in lesson 3.4. Saves after every answer. */
export function ScamGame({
  ctx: { id, beat, next, back },
  cards,
  answers,
  save,
}: {
  ctx: LessonCtx;
  cards: readonly ScamCard[];
  answers: (ScamAnswer | null)[];
  save: (answers: (ScamAnswer | null)[]) => void;
}) {
  // Start at the first card she hasn't answered.
  const firstOpen = cards.findIndex((_, i) => !answers[i]);
  const [i, setI] = useState(firstOpen < 0 ? cards.length : firstOpen);
  const [showing, setShowing] = useState(false);

  const answer = (v: ScamAnswer) => {
    const list = [...answers];
    while (list.length < cards.length) list.push(null);
    list[i] = v;
    save(list);
    setShowing(true);
  };

  if (i >= cards.length) {
    const score = scamScore(answers, cards);
    return (
      <Screen
        bottom={
          <BottomBar>
            <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
          </BottomBar>
        }>
        <TopBar label={label(id)} beat={beat} onBack={back} />
        <LabelRow label={s.m2.scam.eyebrow} meta={s.m2.of(cards.length, cards.length)} />
        <ResultBox tone="good" icon="star" title={s.m2.scam.scoreTitle} text={`${s.m2.scam.score(score, cards.length)} ${s.m2.scam.scoreSub}`} />
        <LinkRow
          icon="refresh"
          title={s.m2.scam.playAgain}
          dashed
          onPress={() => {
            save([]);
            setI(0);
            setShowing(false);
          }}
        />
      </Screen>
    );
  }

  const card = cards[i];
  const picked = answers[i];
  const right = picked === card.answer;
  const meta = s.m2.of(i + 1, cards.length);

  if (showing && picked) {
    const title = card.answer === 'scam' ? (right ? s.m2.scam.goodScam : s.m2.scam.trickyScam) : right ? s.m2.scam.goodReal : s.m2.scam.trickyReal;
    return (
      <Screen
        bottom={
          <BottomBar>
            <PrimaryButton
              label={s.m2.scam.nextMessage}
              icon="arrow"
              onPress={() => {
                setShowing(false);
                setI(i + 1);
              }}
            />
          </BottomBar>
        }>
        <TopBar label={label(id)} beat={beat} onBack={() => setShowing(false)} />
        <LabelRow label={s.m2.scam.eyebrow} meta={meta} />
        <ResultBox tone="good" icon={right ? 'check' : 'eye'} title={title} text={card.why} />
        <ResultBox tone="coral" icon="bulb" title={s.m2.whatToDo} text={card.todo} />
        {card.sign ? <Note icon="warn" text={card.sign} /> : null}
      </Screen>
    );
  }

  return (
    <Screen
      bottom={
        <BottomBar>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <AnswerButton kind="real" onPress={() => answer('real')} />
            <AnswerButton kind="scam" onPress={() => answer('scam')} />
          </View>
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={i > 0 ? () => setI(i - 1) : back} />
      <LabelRow label={s.m2.scam.eyebrow} meta={meta} />
      <Title size={24}>{card.title}</Title>
      <WhiteCard style={{ padding: 16, borderRadius: 28 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Dot icon={card.icon as IconName} bg="#E7DDF4" color={colors.plum} />
          <Text style={{ fontFamily: fonts[900], fontSize: 15, color: colors.muted }}>{card.from}</Text>
        </View>
        <View style={{ paddingVertical: 14, paddingHorizontal: 16, borderRadius: 22, borderTopLeftRadius: 6, backgroundColor: '#F6EEF2' }}>
          <Text style={{ fontFamily: fonts[800], fontSize: 19, lineHeight: 27, color: colors.ink }}>{card.text}</Text>
        </View>
      </WhiteCard>
      {card.receipt ? (
        <View style={{ alignSelf: 'center', width: 200, padding: 14, borderRadius: 18, backgroundColor: colors.white, borderWidth: 2, borderColor: colors.inputBorder, alignItems: 'center', gap: 6 }}>
          <Icon name="check" size={28} strokeWidth={3} color={colors.successFill} />
          <Text style={{ fontFamily: fonts[900], fontSize: 14, color: colors.ink }}>{s.m2.scam.receipt}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 22, color: colors.plum }}>{card.receipt}</Text>
          <Text style={{ fontFamily: fonts[700], fontSize: 12, color: colors.muted }}>{s.m2.scam.receiptTag}</Text>
        </View>
      ) : null}
    </Screen>
  );
}

function AnswerButton({ kind, onPress }: { kind: ScamAnswer; onPress: () => void }) {
  const real = kind === 'real';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={s.m2.scam[kind]}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [
        { flex: 1, height: 64, borderRadius: 22, backgroundColor: real ? colors.successBg : colors.coralBg, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: pressed ? 0.85 : 1 },
        shadow.card,
      ]}>
      <Icon name={real ? 'check' : 'warn'} size={22} strokeWidth={real ? 3 : 2.2} color={real ? colors.success : colors.coralText} />
      <Text style={{ fontFamily: fonts[900], fontSize: 18, color: real ? colors.success : colors.coralText }}>{s.m2.scam[kind]}</Text>
    </Pressable>
  );
}

// M7: what to do. The 3 warning signs, then calm steps with people she trusts. No police contacts (curriculum.md 2.1 step 5).
export function SignsScreen({ id, beat, next, back }: LessonCtx) {
  const icons: IconName[] = ['lock', 'clock', 'coins'];
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.common.next} icon="arrow" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.m2.signs.sub}>
        {s.m2.signs.title}
      </Title>
      <WhiteCard>
        {s.m2.signs.items.map((t, i) => (
          <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Dot icon={icons[i]} bg={colors.coralBg} color={colors.coralText} />
            <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 16, lineHeight: 21, color: colors.ink }}>{t}</Text>
          </View>
        ))}
      </WhiteCard>
      <Text style={{ fontFamily: fonts[900], fontSize: 17, color: colors.plum }}>{s.m2.signs.then}</Text>
      <View style={{ gap: 10 }}>
        {s.m2.signs.steps.map(([icon, t, d]) => (
          <View key={t} style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
            <Dot icon={icon as IconName} bg={colors.successBg} color={colors.success} />
            <View style={{ flex: 1, gap: 1 }}>
              <Text style={{ fontFamily: fonts[900], fontSize: 16, lineHeight: 21, color: colors.ink }}>{t}</Text>
              {d ? <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted }}>{d}</Text> : null}
            </View>
          </View>
        ))}
        <LinkRow icon="globe" title={s.m2.signs.unhcr} sub={s.m2.signs.unhcrSub} url={LINKS.unhcrScams} />
      </View>
    </Screen>
  );
}

/** Her phone safety card: skill check, checklist and game score (2.1 Show, and My Kit). */
export function SafetyCard() {
  const a = useStore((st) => st.answers);
  const skills = SKILLS.filter((k) => a.phoneSkills[k.id] === 'yes').length;
  const privacy = PRIVACY.filter((k) => a.privacy[k] === 'done').length;
  const score = scamScore(a.scam);
  const rows: [IconName, string][] = [
    ['phone', s.m2.safetyCard.skills(skills, SKILLS.length)],
    ['lock', s.m2.safetyCard.privacy(privacy, PRIVACY.length)],
    ['shield', s.m2.safetyCard.scam(score, CARDS.length)],
  ];
  return (
    <WhiteCard style={{ gap: 14, padding: 18 }}>
      {rows.map(([icon, t]) => (
        <View key={t} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Dot icon={icon} bg={colors.successBg} color={colors.success} />
          <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 16, lineHeight: 21, color: colors.ink }}>{t}</Text>
        </View>
      ))}
    </WhiteCard>
  );
}

// 2.1 Show: her skill check, checklist and score are saved.
export function SafetyCardScreen({ id, beat, next, back }: LessonCtx) {
  return (
    <Screen
      bottom={
        <BottomBar>
          <PrimaryButton label={s.m2.safetyCard.save} icon="check" onPress={next} />
        </BottomBar>
      }>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={s.m2.safetyCard.sub}>
        {s.m2.safetyCard.title}
      </Title>
      <SafetyCard />
    </Screen>
  );
}
