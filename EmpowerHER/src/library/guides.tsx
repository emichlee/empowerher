import { Href, router } from 'expo-router';
import { ComponentType, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Icon, IconName, Sheet, tap, useWordHelp } from '@/components';
import { AIApp, AIRules, BeforeYouGo } from '@/lessons/m2/ai';
import { PrivacyId, PrivacySteps, SkillId, SkillSteps } from '@/lessons/m2/l21';
import { Scene, usePrompt } from '@/lessons/m2/l23';
import { LINKS } from '@/lessons/m2/links';
import { LinkRow, Note, ShowMeSheet, WhiteCard, YELLOW_CARD } from '@/lessons/m2/ui';
import { TeachCard } from '@/lessons/m3/ui';
import { byWork, useWork } from '@/lessons/work';
import { s } from '@/strings';
import type { TopicId } from '@/data/library';
import { colors, fonts, shadow } from '@/theme';

import { GoRow, GreenNote, Head, HelpLink, Line, OfficialHelp } from './ui';

// What each Library guide shows. The words are the lessons' own (s.m2, s.m3), so a change in a lesson changes the guide too.
// Order in every guide: what to know first, then our steps, then links that leave the app.

const L = s.library;

/** My phone: tap one to see the steps (lesson 2.1). */
function PhoneGuide() {
  const [open, setOpen] = useState<{ skill: SkillId } | { privacy: PrivacyId } | null>(null);
  const rows: { icon: IconName; text: string; to: { skill: SkillId } | { privacy: PrivacyId } }[] = [
    { icon: 'camera', text: s.m2.steps.photo.title, to: { skill: 'photo' } },
    { icon: 'screen', text: s.m2.steps.screenshot.title, to: { skill: 'screenshot' } },
    { icon: 'mic', text: s.m2.steps.voice.title, to: { skill: 'voice' } },
    { icon: 'lock', text: s.m2.steps.lock.title, to: { privacy: 'lock' } },
    { icon: 'chat', text: s.m2.steps.chatLock.title, to: { privacy: 'chatLock' } },
    { icon: 'logout', text: s.m2.steps.logout.title, to: { privacy: 'logout' } },
  ];
  const close = () => setOpen(null);
  return (
    <>
      <View style={{ gap: 8 }}>
        {rows.map((r) => (
          <GoRow key={r.text} icon={r.icon} text={r.text} onPress={() => setOpen(r.to)} />
        ))}
      </View>
      <OfficialHelp>
        <HelpLink title={L.phone.screenshots} sub={L.phone.screenshotsSub} url={LINKS.screenshotHelp} />
        <HelpLink title={L.phone.chatLock} sub={L.phone.chatLockSub} url={LINKS.chatLock} />
      </OfficialHelp>
      {open && ('skill' in open ? <SkillSteps id={open.skill} onClose={close} /> : <PrivacySteps id={open.privacy} onClose={close} />)}
    </>
  );
}

/** My shop on WhatsApp: "One phone, one number" first, then the 3 days of steps (lesson 2.2). */
function ShopGuide() {
  const [day, setDay] = useState<number | null>(null);
  const n = s.m2.number;
  const seeIcons: IconName[] = ['users', 'chat', 'phone'];
  const choices: [IconName, readonly [string, string]][] = [
    ['chat', n.choices.normal],
    ['phone', n.choices.second],
    ['shop', n.choices.move],
  ];
  const dayIcons: IconName[] = ['image', 'chat', 'send'];
  return (
    <>
      <WhiteCard style={{ backgroundColor: YELLOW_CARD }}>
        <Head>{n.title}</Head>
        <Text style={{ fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.ink }}>{n.ifMove}</Text>
        {n.sees.map((t, i) => (
          <Line key={t} icon={seeIcons[i]} text={t} tint="yellow" />
        ))}
      </WhiteCard>
      <WhiteCard>
        <Head>{L.shop.choose}</Head>
        {choices.map(([icon, [t, d]]) => (
          <Line key={t} icon={icon} text={t} sub={d === n.choices.move[1] ? undefined : d} />
        ))}
        <Text style={{ fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.muted }}>{n.notSure}</Text>
      </WhiteCard>
      <View style={{ gap: 8 }}>
        <Head>{s.m2.real.title}</Head>
        {s.m2.real.days.map((d, i) => (
          <GoRow key={d.day} icon={dayIcons[i]} text={d.title} sub={d.day} tint="mint" onPress={() => setDay(i)} />
        ))}
      </View>
      <OfficialHelp>
        <HelpLink title={s.m2.real.guide} sub={s.m2.real.guideSub} url={LINKS.waBusinessGuide} />
        <HelpLink title={L.shop.catalog} sub={L.shop.catalogSub} url={LINKS.waCatalogGuide} />
      </OfficialHelp>
      {day !== null && (
        <ShowMeSheet visible onClose={() => setDay(null)} title={s.m2.real.dayLabel(s.m2.real.days[day].day, s.m2.real.days[day].title)} steps={s.m2.real.daySteps[day]} />
      )}
    </>
  );
}

/** Photos and posters: what a good photo looks like, and how to keep photos safe (lesson 2.3). */
function PhotosGuide() {
  const [light, plain] = s.m2.which.pairs[0].good;
  const tips = [light, plain, s.m2.which.pairs[2].good[0], s.m2.which.pairs[3].good[0]];
  return (
    <>
      <WhiteCard>
        <Head>{L.photos.good}</Head>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          {[true, false].map((good) => (
            <View key={String(good)} style={{ flex: 1, gap: 6 }}>
              <Scene pair={0} good={good} />
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <Icon name={good ? 'check' : 'flash'} size={18} strokeWidth={good ? 3 : 2.2} color={good ? colors.success : colors.muted} />
                <Text style={{ fontFamily: fonts[900], fontSize: 15, color: good ? colors.success : colors.muted }}>{good ? L.photos.good : L.photos.noFlash}</Text>
              </View>
            </View>
          ))}
        </View>
        {tips.map(([icon, t]) => (
          <Line key={t} icon={icon as IconName} text={t} tint="mint" />
        ))}
      </WhiteCard>
      <WhiteCard>
        <Head>{s.m2.safePhotos.title}</Head>
        {s.m2.safePhotos.items.map(([icon, t, d]) => (
          <Line key={t} icon={icon as IconName} text={t} sub={d} tint="coral" />
        ))}
      </WhiteCard>
      {/* Canva opens in her phone's own language, so no "In English" here. */}
      <OfficialHelp sub={L.needsNet}>
        <HelpLink title={L.photos.canvaPhone} sub={L.photos.canvaPhoneSub} url={LINKS.canvaPhone} />
        <HelpLink title={L.photos.canvaPoster} sub={L.photos.canvaPosterSub} url={LINKS.canvaPoster} />
      </OfficialHelp>
      <GreenNote text={L.photos.noNeed} />
    </>
  );
}

/** Sell safely: the 4 safe-selling points, then where and how to post (lesson 2.4). */
function SellGuide() {
  const work = useWork();
  const p = s.m2.post;
  const [how, setHow] = useState<number | null>(null);
  const hows: { icon: IconName; title: string; steps: readonly string[] }[] = [
    { icon: 'chat', title: p.howStatus, steps: p.statusSteps },
    { icon: 'users', title: p.howGroup, steps: p.groupSteps },
    { icon: 'book', title: p.howPage, steps: p.pageSteps },
  ];
  return (
    <>
      <WhiteCard style={{ gap: 14 }}>
        {s.m2.quiz.items.map((x) => {
          const [icon, answer] = x.options[x.right];
          return <Line key={x.q} icon={icon as IconName} before={x.q} text={answer} sub={x.more} tint="mint" size={40} />;
        })}
      </WhiteCard>
      <WhiteCard>
        <Head>{s.m2.where.title}</Head>
        {s.m2.where.places.map(([icon, t, d]) => (
          <Line key={t as string} icon={icon as IconName} text={t as string} sub={(d as string) || byWork(s.m2.where.marketplace, work)} />
        ))}
      </WhiteCard>
      <View style={{ gap: 8 }}>
        <Head>{L.sell.howPost}</Head>
        {hows.map((h, i) => (
          <GoRow key={h.title} icon={h.icon} text={h.title} tint="coral" onPress={() => setHow(i)} />
        ))}
      </View>
      {how !== null && <ShowMeSheet visible onClose={() => setHow(null)} title={hows[how].title} steps={hows[how].steps} />}
    </>
  );
}

/** Price and saving: the price checks, holding a price, and the 3 money rules (lessons 3.1 to 3.3). */
function PriceGuide() {
  const saveIcons: IconName[] = ['home', 'jar', 'star'];
  return (
    <>
      <WhiteCard>
        <Head>{L.price.find}</Head>
        {L.price.checks.map(([icon, t]) => (
          <Line key={t} icon={icon as IconName} text={t} tint="amber" />
        ))}
      </WhiteCard>
      <GoRow icon="jar" text={L.price.example} tint="coral" onPress={() => router.push('/examples/mariam' as Href)} />
      <WhiteCard>
        <Head>{s.m3.holdTips.title}</Head>
        {s.m3.holdTips.tips.map(([icon, t]) => (
          <Line key={t} icon={icon as IconName} text={t} />
        ))}
      </WhiteCard>
      <WhiteCard>
        <Head>{L.price.save}</Head>
        {s.m3.parts.rules.map((t, i) => (
          <Line key={t} icon={saveIcons[i]} text={t} tint="mint" />
        ))}
      </WhiteCard>
      <Note icon="heart" tone="lilac" text={s.m3.jar.safe} />
    </>
  );
}

/** Scams and loan sharks: signs, what to do, and people she trusts. No police contacts (curriculum.md, "Police and hotlines"). */
function ScamsGuide() {
  const [shark, setShark] = useState(false);
  const g = s.m3.signs;
  const signIcons: IconName[] = ['lock', 'clock', 'users'];
  return (
    <>
      <WhiteCard style={{ backgroundColor: YELLOW_CARD }}>
        <Head>{L.scams.scam}</Head>
        {s.m2.signs.items.map((t, i) => (
          <Line key={t} icon={signIcons[i]} text={t} tint="yellow" />
        ))}
      </WhiteCard>
      <WhiteCard>
        <Head>{s.m2.signs.then}</Head>
        {s.m2.signs.steps.map(([icon, t, d]) => (
          <Line key={t} icon={icon as IconName} text={t} sub={d} tint="mint" />
        ))}
      </WhiteCard>
      <View style={{ gap: 8 }}>
        <GoRow icon="coins" text={L.scams.shark} sub={L.scams.sharkSub} tint="coral" onPress={() => setShark(true)} />
        <LinkRow icon="globe" title={s.m2.signs.unhcr} sub={`${s.m2.signs.unhcrSub}. ${L.needsNet}`} url={LINKS.unhcrScams} />
      </View>
      <Sheet visible={shark} onClose={() => setShark(false)} title={L.scams.shark} sub={g.sub}>
        <WhiteCard>
          {g.items.map(([icon, t]) => (
            <Line key={t} icon={icon as IconName} text={t} tint="coral" />
          ))}
        </WhiteCard>
        <Head>{g.whatToDo}</Head>
        <TeachCard icon="x" title={g.dont} tint="coral" />
        <TeachCard icon="users" title={g.ask} tint="lilac" />
        <TeachCard icon="heart" title={g.danger} text={g.dangerDo} />
        <LinkRow icon="globe" title={g.unhcr} sub={g.unhcrSub} url={LINKS.unhcrContact} />
      </Sheet>
    </>
  );
}

/** Touch 'n Go: the lesson 3.4 rules first, then the links (CLAUDE.md, "Money"). Nothing connects to a real e-wallet. */
function TngGuide() {
  const r = s.m3.real;
  return (
    <>
      {/* TODO: check with CSB that these rules are still current (Malaysia started a new refugee registration system in 2026). */}
      <WhiteCard style={{ backgroundColor: YELLOW_CARD, gap: 12 }}>
        <Head>{r.first}</Head>
        {r.rules.map(([icon, t]) => (
          <Line key={t} icon={icon as IconName} text={t} tint="yellow" />
        ))}
      </WhiteCard>
      {/* The Touch 'n Go handbook is the Malay page, so no "In English" here. */}
      <OfficialHelp sub={L.needsNet}>
        <HelpLink title={r.unhcr} sub={r.unhcrSub} url={LINKS.tngUnhcr} />
        <HelpLink title={r.tng} sub={r.tngSub} url={LINKS.tngGuide} />
        <LinkRow icon="phone" title={r.getApp} sub={s.m2.opensStore} url={LINKS.tngApp} primary />
      </OfficialHelp>
    </>
  );
}

/** AI helpers: the warnings, then ChatGPT and Gemini. The warnings show again before either app opens. */
function AIGuide() {
  const [going, setGoing] = useState<AIApp | null>(null);
  const [words, setWords] = useState(false);
  const { card, prompt } = usePrompt();
  return (
    <>
      <AIRules title={L.ai.first} />
      <View style={{ gap: 10 }}>
        <Head>{L.ai.open}</Head>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {(['chatgpt', 'gemini'] as const).map((app) => (
            <Pressable
              key={app}
              accessibilityRole="button"
              accessibilityLabel={s.m2.ai[app]}
              onPress={() => {
                tap();
                setGoing(app);
              }}
              style={({ pressed }) => [
                { flex: 1, minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 22, backgroundColor: colors.plum, opacity: pressed ? 0.9 : 1 },
                shadow.button,
              ]}>
              <Text style={{ fontFamily: fonts[900], fontSize: 18, color: colors.white }}>{s.m2.ai[app]}</Text>
              <Icon name="link" size={20} color={colors.white} />
            </Pressable>
          ))}
        </View>
      </View>
      <View style={{ gap: 10 }}>
        <GoRow icon="copy" text={L.ai.words} sub={L.ai.wordsSub} expanded={words} onPress={() => setWords(!words)} />
        {words && card}
      </View>
      <GreenNote text={L.ai.noNeed} />
      <BeforeYouGo going={going} onClose={() => setGoing(null)} prompt={words ? prompt : undefined} />
    </>
  );
}

/** Words: every word in the glossary. Opens the same word card as in the lessons. */
function WordsGuide() {
  const show = useWordHelp((st) => st.show);
  return (
    <View style={{ gap: 8 }}>
      {(Object.keys(s.glossary) as (keyof typeof s.glossary)[]).map((key) => (
        <GoRow key={key} icon={s.glossary[key].icon as IconName} text={s.glossary[key].word} tint="coral" onPress={() => show(key)} />
      ))}
    </View>
  );
}

export const GUIDES: Record<TopicId, { sub?: string; Comp: ComponentType }> = {
  phone: { sub: L.phone.sub, Comp: PhoneGuide },
  shop: { sub: L.shop.sub, Comp: ShopGuide },
  photos: { Comp: PhotosGuide },
  sell: { sub: L.sell.sub, Comp: SellGuide },
  price: { Comp: PriceGuide },
  scams: { Comp: ScamsGuide },
  tng: { sub: s.m3.eWallet.sub, Comp: TngGuide },
  ai: { sub: L.ai.sub, Comp: AIGuide },
  words: { sub: L.words.sub, Comp: WordsGuide },
};
