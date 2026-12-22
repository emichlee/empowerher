import { Href, router } from 'expo-router';
import { ComponentRef, useEffect, useRef, useState } from 'react';
import { Pressable, Switch, Text, View } from 'react-native';

import { BottomBar, Eyebrow, Face, FaceLevel, Field, Icon, IconName, LogoMark, PrimaryButton, RoundButton, Screen, SecondaryButton, Sheet, tap, Title, TopBar } from '@/components';
import { s } from '@/strings';
import { Answers, launchRunning, lookBack, MAX_NICKNAME, useStore } from '@/store';
import { colors, fonts, shadow } from '@/theme';

import { label, LessonCtx } from '../engine';
import { byWork } from '../work';
import { didText } from '../praise';
import { KIT, KitId, kitModule } from '../kit';
import { Pill } from '../m2/ui';
import { Feedback, GREEN_TXT } from '../m3/ui';
import { ChoiceCard } from './l41';
import { KST_COLS, KstNotes, tryIdeas } from './l43';
import { Box, capture, fullDate, M4Note, salesInfo, saveImage, shareImage, todayKey } from './ui';

// Lesson 4.4 What's next for me? (curriculum.md section 6). Screens S18 to S21, then the badge and "course complete".

const M = s.m4;
/** Where the 8 repeated confidence questions start in 4.4 (Do). Keep in step with lessons/index.ts. */
const METER_STEP = 1;

function Next({ onPress, text = s.common.next, icon = 'arrow' as IconName }: { onPress: () => void; text?: string; icon?: IconName }) {
  return (
    <BottomBar>
      <PrimaryButton label={text} icon={icon} onPress={onPress} />
    </BottomBar>
  );
}

/** Small chips: her keep, stop and try picks, and her own voice notes. */
function KstChips({ a }: { a: Answers }) {
  return (
    <View style={{ gap: 8 }}>
      {KST_COLS.map(({ id: c, icon, color: fg, bg }) =>
        a.keepStopTry[c].length ? (
          <View key={c} style={{ gap: 6, padding: 12, borderRadius: 20, backgroundColor: bg }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Icon name={icon} size={16} strokeWidth={3} color={fg} />
              <Text style={{ fontFamily: fonts[900], fontSize: 15, color: fg }}>{M.kst.cols[c]}</Text>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {a.keepStopTry[c].map((t) => (
                <View key={t} style={{ minHeight: 32, paddingHorizontal: 10, justifyContent: 'center', borderRadius: 999, backgroundColor: colors.white }}>
                  <Text style={{ fontFamily: fonts[800], fontSize: 13, color: colors.ink }}>{t}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : null,
      )}
      <KstNotes notes={a.keepStopTry.notes} />
    </View>
  );
}

// Recap: her keep, stop, try.
export function KstRecap({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const any = a.keepStopTry.keep.length + a.keepStopTry.stop.length + a.keepStopTry.try.length + a.keepStopTry.notes.length > 0;
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Eyebrow size={15}>{s.recap.eyebrow}</Eyebrow>
      <Title size={24} sub={M.kstRecap.sub}>
        {M.kstRecap.title}
      </Title>
      {any ? <KstChips a={a} /> : <M4Note icon="star" tone="rose" text={M.kstRecap.none} />}
    </Screen>
  );
}

type Step = NonNullable<Answers['nextStep']>;

// S18: choose my next step. Another round, grow a little, or take a break. She can change it later.
export function NextStepScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const setAnswers = useStore((st) => st.setAnswers);
  const N = M.next;
  const tries = tryIdeas(a);
  const { work } = salesInfo(a);
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={N.sub}>
        {N.title}
      </Title>
      <View style={{ gap: 10 }}>
        {(Object.keys(N.choices) as Step[]).map((k) => {
          const [icon, t, d] = N.choices[k];
          return <ChoiceCard key={k} icon={icon as IconName} title={t} sub={d} on={a.nextStep === k} onPress={() => setAnswers({ nextStep: k })} />;
        })}
      </View>
      {a.nextStep === 'again' && (
        <View style={{ gap: 8 }}>
          {tries.length > 0 && <M4Note icon="bulb" text={`${N.againTries}: ${tries.join(', ')}`} />}
          <KstNotes notes={a.keepStopTry.notes.filter((n) => n.col === 'try')} />
          {/* She picks the goal and the time, and writes the plan herself (app/round.tsx). */}
          {launchRunning(a) ? (
            <M4Note icon="rocket" tone="green" text={N.startedNext} />
          ) : (
            <SecondaryButton label={a.nextRound?.page ? N.planGoOn : N.plan} icon="pencil" onPress={() => router.push('/round' as Href)} />
          )}
        </View>
      )}
      {a.nextStep === 'grow' && (
        <View style={{ gap: 8 }}>
          <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>{N.growHead}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {byWork(N.growSteps, work).map((t, i) => (
              <Pill key={t} label={t} grow={false} on={a.growStep === i} onPress={() => setAnswers({ growStep: i })} />
            ))}
          </View>
        </View>
      )}
      {a.nextStep === 'break' && <Feedback head={N.breakHead} text={N.breakText} />}
      <M4Note icon="refresh" tone="rose" text={M.redo} />
    </Screen>
  );
}

type Levels = readonly (FaceLevel | null)[];
const mean = (list: readonly number[]) => list.reduce((n, x) => n + x, 0) / list.length;

/** The average face of the 8 answers she gave (null if she skipped them all). */
export function meterAverage(answers: Levels): FaceLevel | null {
  const got = answers.filter((x): x is FaceLevel => x !== null);
  return got.length ? (Math.round(mean(got)) as FaceLevel) : null;
}

/** Then and now: compares only the questions she answered both times, so a skipped one never counts against her. */
export function meterChange(before: Levels, after: Levels) {
  const both = before.map((b, i) => [b, after[i] ?? null] as const).filter((p): p is readonly [FaceLevel, FaceLevel] => p[0] !== null && p[1] !== null);
  const [then, now] = [mean(both.map((p) => p[0])), mean(both.map((p) => p[1]))];
  return { both: both.length, up: both.filter(([b, n]) => n > b).length, way: !both.length || then === now ? ('same' as const) : now > then ? ('up' as const) : ('down' as const) };
}

// S19: my confidence, then and now. Everyone has just answered the same 8 questions as in Module 1; kind wording if lower.
export function ThenNowScreen({ id, beat, next, back, jump }: LessonCtx) {
  const a = useStore((st) => st.answers);
  const { meterBefore: before, meterAfter: after } = a;
  const then = meterAverage(before);
  // Older saves have one face for today.
  const now = meterAverage(after) ?? a.confidenceNow ?? null;
  const T = M.thenNow;
  const { way, up } = meterChange(before, after);
  // Kind wording if her score is lower (curriculum.md 4.4 step 3). It says only what she really did.
  const fb = way === 'down' ? T.down : [way === 'up' ? T.up : T.same, didText(a)];
  return (
    <Screen bottom={<Next onPress={next} text={T.kit} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={T.sub}>
        {T.title}
      </Title>
      {now === null ? (
        <>
          <M4Note icon="heart" tone="rose" text={T.noNow} />
          <SecondaryButton label={T.answer} icon="smile" onPress={() => jump('do', METER_STEP)} />
        </>
      ) : (
        <>
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'stretch' }}>
            <FaceBox title={T.then} level={then} />
            <View style={{ justifyContent: 'center' }}>
              <Icon name="arrow" size={28} strokeWidth={3} color={colors.plum} />
            </View>
            <FaceBox title={T.now} level={now} highlight />
          </View>
          {then === null && <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted }}>{T.noThen}</Text>}
          <Feedback head={fb[0]} text={fb[1]} />
          {up > 0 && <M4Note icon="trend" tone="green" text={T.wentUp(up)} />}
          {after.some((x) => x !== null) && (
            <Box style={{ gap: 0, paddingVertical: 8 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingBottom: 6 }}>
                <Text accessibilityRole="header" style={{ flex: 1, fontFamily: fonts[900], fontSize: 16, color: colors.plum }}>
                  {T.each}
                </Text>
                <Text style={[colHead, { width: 58 }]}>{T.then}</Text>
                <View style={{ width: 16 }} />
                <Text style={[colHead, { width: 44 }]}>{T.now}</Text>
              </View>
              {s.meter.statements.map((q, i) => (
                <View
                  key={q}
                  accessible
                  accessibilityLabel={`${q} ${T.then}: ${faceName(before[i])}. ${T.now}: ${faceName(after[i])}.`}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 56, paddingVertical: 6, borderTopWidth: 1.5, borderTopColor: '#F3E6EE' }}>
                  <Text style={{ flex: 1, fontFamily: fonts[800], fontSize: 14, lineHeight: 19, color: colors.ink }}>{q}</Text>
                  <View style={{ width: 58, alignItems: 'center' }}>
                    <SmallFace level={before[i]} />
                  </View>
                  <View style={{ width: 16 }}>
                    <Icon name="arrow" size={16} strokeWidth={3} color={colors.muted} />
                  </View>
                  <View style={{ width: 44, alignItems: 'center' }}>
                    <SmallFace level={after[i]} />
                  </View>
                </View>
              ))}
            </Box>
          )}
        </>
      )}
    </Screen>
  );
}

const colHead = { fontFamily: fonts[800], fontSize: 12, color: colors.muted, textAlign: 'center' } as const;
const faceName = (l?: FaceLevel | null) => (l === null || l === undefined ? M.thenNow.skipped : s.faces[l]);

/** Her face for one question. Skipped: an empty circle. */
function SmallFace({ level }: { level?: FaceLevel | null }) {
  return level === null || level === undefined ? <View style={{ width: 36, height: 36, borderRadius: 18, borderWidth: 2, borderStyle: 'dashed', borderColor: colors.dashed }} /> : <Face level={level} size={36} />;
}

function FaceBox({ title, level, highlight }: { title: string; level: FaceLevel | null; highlight?: boolean }) {
  return (
    <View
      style={[
        { flex: 1, alignItems: 'center', gap: 8, paddingVertical: 16, paddingHorizontal: 10, borderRadius: 26, backgroundColor: colors.white },
        shadow.card,
        highlight && { outlineWidth: 3, outlineStyle: 'solid', outlineColor: colors.successFill },
      ]}>
      <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted }}>{title}</Text>
      {level !== null ? <Face level={level} size={64} /> : <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: '#F3E6EE' }} />}
      <Text style={{ fontFamily: fonts[900], fontSize: 16, color: colors.ink }}>{level !== null ? s.faces[level] : '?'}</Text>
    </View>
  );
}

const SECTIONS: { icon: IconName; fg: string; bg: string }[] = [
  { icon: 'star', fg: colors.plum, bg: '#F7F1FA' },
  { icon: 'phone', fg: '#3F4C8A', bg: '#EEF0FA' },
  { icon: 'coins', fg: '#7A5600', bg: '#FFF6E0' },
  { icon: 'rocket', fg: GREEN_TXT, bg: '#F2FAF5' },
];

const SELLER_ITEMS: KitId[] = ['results', 'proudWall'];
const LEARNER_ITEMS: KitId[] = ['learned'];

/** The Business Kit page: every piece from Modules 1 to 4, in sections. Tap a piece to open (and share) it. */
export function KitSections({ a }: { a: Answers }) {
  const learn = lookBack(a) === 'learning';
  return (
    <View style={{ gap: 8 }}>
      {SECTIONS.map((sec, i) => {
        // Her results are for selling, "What I learned" is for learning. The other one shows only if she has made it.
        const items = KIT.filter((k) => kitModule(k) === i + 1 && k.id !== 'certificate' && (!(learn ? SELLER_ITEMS : LEARNER_ITEMS).includes(k.id) || k.count(a) !== null));
        return (
          <View key={i} style={{ gap: 8, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 22, backgroundColor: sec.bg }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={sec.icon} size={18} color={sec.fg} />
              </View>
              <Text accessibilityRole="header" style={{ flex: 1, fontFamily: fonts[900], fontSize: 16, color: sec.fg }}>
                {i === 3 && learn ? s.kit.sectionLearn : s.kit.sections[i]}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {items.map((k) => {
                const made = k.count(a) !== null;
                const name = s.kit.items[k.id];
                return (
                  <Pressable
                    key={k.id}
                    accessibilityRole="button"
                    accessibilityLabel={made ? name : `${name}. ${M.kitPage.empty}`}
                    disabled={!made}
                    onPress={() => {
                      tap();
                      router.push(`/kit/${k.id}` as Href);
                    }}
                    style={{ minHeight: 44, paddingHorizontal: 12, borderRadius: 999, backgroundColor: made ? colors.white : 'transparent', borderWidth: made ? 0 : 1.5, borderColor: '#D9C3E0', flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                    <Icon name={k.icon} size={14} color={made ? sec.fg : '#9A84A3'} />
                    <Text style={{ fontFamily: fonts[800], fontSize: 13, color: made ? colors.ink : '#9A84A3' }}>{name}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        );
      })}
    </View>
  );
}

// S20: my Business Kit, everything she made.
export function KitPageScreen({ id, beat, next, back }: LessonCtx) {
  const a = useStore((st) => st.answers);
  return (
    <Screen bottom={<Next onPress={next} text={M.kitPage.cert} icon="award" />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <Title size={24} sub={M.kitPage.sub}>
        {M.kitPage.title}
      </Title>
      <KitSections a={a} />
    </Screen>
  );
}

const BADGES: { icon: IconName; fg: string; bg: string }[] = [
  { icon: 'star', fg: colors.plum, bg: '#E7DDF4' },
  { icon: 'phone', fg: '#3F4C8A', bg: '#E3E6F6' },
  { icon: 'coins', fg: '#7A5600', bg: '#FFF1C2' },
  { icon: 'rocket', fg: GREEN_TXT, bg: '#DDF0E5' },
];

/** The course certificate. Her nickname shows unless she switches it off. */
export function CertificateView({ nickname, showName, badges, date }: { nickname: string; showName: boolean; badges: string[]; date: string }) {
  const C = M.cert;
  const named = showName && !!nickname;
  return (
    <View
      style={{
        alignItems: 'center',
        gap: 10,
        paddingVertical: 22,
        paddingHorizontal: 18,
        borderRadius: 24,
        backgroundColor: colors.white,
        borderWidth: 3,
        borderColor: colors.accent,
        outlineWidth: 6,
        outlineStyle: 'solid',
        outlineColor: '#FFE1D9',
        margin: 6,
      }}>
      {/* TODO: check with CSB — whether the CSB logo may be used on the certificate. Until then only the EmpowerHER logo and CSB's name. */}
      <LogoMark height={36} />
      <Text style={{ fontFamily: fonts[900], fontSize: 13, letterSpacing: 1.3, color: colors.coralText }}>{C.eyebrow.toUpperCase()}</Text>
      {named ? (
        <>
          <Text style={{ fontFamily: fonts[700], fontSize: 16, color: colors.muted }}>{C.intro}</Text>
          <Text style={{ fontFamily: fonts[900], fontSize: 30, lineHeight: 36, color: colors.plum, textAlign: 'center' }}>{nickname}</Text>
          <Text style={{ fontFamily: fonts[800], fontSize: 17, lineHeight: 23, color: colors.ink, textAlign: 'center' }}>{C.finished}</Text>
        </>
      ) : (
        <>
          <Text style={{ fontFamily: fonts[900], fontSize: 26, lineHeight: 32, color: colors.plum, textAlign: 'center' }}>
            Empower<Text style={{ color: colors.coral }}>HER</Text> Online
          </Text>
          <Text style={{ fontFamily: fonts[800], fontSize: 17, lineHeight: 23, color: colors.ink, textAlign: 'center' }}>{C.finishedNoName}</Text>
        </>
      )}
      <View accessibilityLabel={C.badges(badges.length)} style={{ flexDirection: 'row', gap: 8 }}>
        {BADGES.map((b, i) => {
          const got = badges.includes(`module${i + 1}`);
          return (
            <View key={i} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: got ? b.bg : '#F3E6EE', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={b.icon} size={20} color={got ? b.fg : '#B9A6C1'} />
            </View>
          );
        })}
      </View>
      <Text style={{ fontFamily: fonts[700], fontSize: 14, color: colors.muted, textAlign: 'center' }}>
        {fullDate(date)} · {C.csb}
      </Text>
    </View>
  );
}

/** Her nickname for the certificate. It is optional at set-up, so she can add or change it here. */
function NicknameSheet({ onClose }: { onClose: () => void }) {
  const nickname = useStore((st) => st.nickname);
  const setProfile = useStore((st) => st.setProfile);
  const setAnswers = useStore((st) => st.setAnswers);
  const [draft, setDraft] = useState(nickname);
  const save = () => {
    if (!draft.trim()) return;
    setProfile({ nickname: draft.trim() });
    setAnswers({ certName: true });
    onClose();
  };
  return (
    <Sheet visible onClose={onClose} title={M.cert.nameTitle} sub={s.setup.sub}>
      <Field value={draft} onChangeText={setDraft} maxLength={MAX_NICKNAME} autoFocus autoCapitalize="words" autoComplete="off" returnKeyType="done" onSubmitEditing={save} accessibilityLabel={s.setup.nickname} placeholder={s.setup.nickname} />
      <PrimaryButton label={s.common.save} icon="check" grow={false} disabled={!draft.trim()} onPress={save} />
    </Sheet>
  );
}

/** The certificate with its name switch, Save and Share (4.4 Show, and My Kit). */
export function CertificateBlock() {
  const a = useStore((st) => st.answers);
  const nickname = useStore((st) => st.nickname.trim());
  const badges = useStore((st) => st.badges);
  const setAnswers = useStore((st) => st.setAnswers);
  const ref = useRef<ComponentRef<typeof View>>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [naming, setNaming] = useState(false);
  const C = M.cert;
  // With no nickname there is nothing to show, so the switch is off and turning it on asks for one.
  const nameOn = a.certName && !!nickname;
  const showName = (on: boolean) => (on && !nickname ? setNaming(true) : setAnswers({ certName: on }));
  // Badges for every module she has finished (the Module 4 badge comes after this lesson's Feel).
  const lessons = useStore((st) => st.lessons);
  const shown = [...new Set([...badges, ...(lessons['4.3'].done ? ['module4'] : [])])];

  useEffect(() => {
    if (!a.certMade) setAnswers({ certMade: todayKey() });
  }, [a.certMade, setAnswers]);

  const save = async () => {
    setMsg(null);
    const image = await capture(ref);
    const r = image ? await saveImage(image) : 'failed';
    if (r === 'web' && image) await shareImage(image, 'certificate.png');
    setMsg(r === 'saved' ? C.saved : r === 'web' ? C.webSave : r === 'shared' ? null : M.card.cantShare);
  };
  const share = async () => {
    setMsg(null);
    const image = await capture(ref);
    if (!image || !(await shareImage(image, 'certificate.png'))) setMsg(M.card.cantShare);
  };
  return (
    <View style={{ gap: 14 }}>
      <View ref={ref} collapsable={false} style={{ backgroundColor: colors.bg, padding: 4 }}>
        <CertificateView nickname={nickname} showName={a.certName} badges={shown} date={a.certMade ?? todayKey()} />
      </View>
      <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 20, backgroundColor: colors.white }, shadow.card]}>
        {/* The words work like the switch, so the whole row can be tapped. Screen readers use the switch. */}
        <Pressable
          accessible={false}
          focusable={false}
          onPress={() => {
            tap();
            showName(!nameOn);
          }}
          style={{ flex: 1, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#F3E6EE', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="eye" size={18} color={colors.plum} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: fonts[800], fontSize: 16, color: colors.ink }}>{C.showName}</Text>
            <Text numberOfLines={nickname ? 1 : 2} style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted }}>
              {nickname || C.noName}
            </Text>
          </View>
        </Pressable>
        {!!nickname && <RoundButton icon="pencil" label={C.changeName} iconSize={18} withShadow={false} onPress={() => setNaming(true)} />}
        <Switch
          accessibilityLabel={nickname ? C.showName : `${C.showName}. ${C.noName}`}
          value={nameOn}
          onValueChange={showName}
          trackColor={{ false: '#D9C3E0', true: colors.successFill }}
          thumbColor={colors.white}
          {...({ activeThumbColor: colors.white } as object)}
        />
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <SecondaryButton label={C.save} icon="download" grow onPress={save} />
        <SecondaryButton label={C.share} icon="share" grow onPress={share} />
      </View>
      {msg && <Text style={{ fontFamily: fonts[800], fontSize: 14, color: colors.muted, textAlign: 'center' }}>{msg}</Text>}
      {naming && <NicknameSheet onClose={() => setNaming(false)} />}
    </View>
  );
}

// S21: my certificate.
export function CertScreen({ id, beat, next, back }: LessonCtx) {
  return (
    <Screen bottom={<Next onPress={next} />}>
      <TopBar label={label(id)} beat={beat} onBack={back} />
      <CertificateBlock />
    </Screen>
  );
}
