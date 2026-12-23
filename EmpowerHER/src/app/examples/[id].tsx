import { Href, Redirect, router, useLocalSearchParams } from 'expo-router';
import { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { BottomBar, goTab, Icon, IconCircle, IconName, ListenButton, PrimaryButton, Screen, Title, TopBar } from '@/components';
import { ExampleId, EXAMPLES } from '@/data/examples';
import { openLesson } from '@/lessons/engine';
import { Note, WhiteCard } from '@/lessons/m2/ui';
import { budgetTotals, bundleProfit, costPerItem, profitPerItem, rm, total } from '@/lessons/m3/money';
import { MoneyRow, PlumBox } from '@/lessons/m3/ui';
import { PlanLine } from '@/lessons/m4/ui';
import { ExampleArt } from '@/library/art';
import { CapLabel } from '@/library/ui';
import { s } from '@/strings';
import { isUnlocked, useStore } from '@/store';
import { colors, fonts, Tint } from '@/theme';

// One woman's plan, costs, advert and messages. The app adds up the numbers from src/data/examples.ts.
export default function Example() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lessons = useStore((st) => st.lessons);
  const answers = useStore((st) => st.answers);
  if (!(id in EXAMPLES)) return <Redirect href={'/examples' as Href} />;

  const x = s.exampleLib;
  const w = x.women[id as ExampleId];
  const e = EXAMPLES[id as ExampleId];
  const [one, many] = w.unit;
  const batch = total(e.costs.map(([, n]) => n));
  const cost = costPerItem(batch, e.count);
  // Lesson 4.1 is where she makes her own plan.
  const open41 = isUnlocked(lessons, '4.1', answers);

  const plan: [IconName, string, string | undefined][] = [
    [id === 'salma' ? 'scissors' : id === 'hana' ? 'pencil' : 'pot', x.planLabels.sells, w.plan.sells],
    ['users', x.planLabels.who, w.plan.who],
    ['chat', x.planLabels.how, 'how' in w.plan ? w.plan.how : undefined],
    ['star', x.planLabels.goal, w.plan.goal],
    ['flag', x.planLabels.first, w.plan.first],
  ];
  const lines = plan.filter((l): l is [IconName, string, string] => !!l[2]);

  return (
    <Screen
      bottom={
        <BottomBar>
          {!open41 && <Text style={{ fontFamily: fonts[800], fontSize: 15, lineHeight: 20, color: colors.muted, textAlign: 'center' }}>{x.later}</Text>}
          <PrimaryButton label={open41 ? x.makeOwn : x.toLessons} icon="arrow" grow={false} onPress={() => (open41 ? openLesson('4.1') : goTab('/modules' as Href))} />
        </BottomBar>
      }>
      <TopBar label={x.title} onBack={() => (router.canGoBack() ? router.back() : router.replace('/examples' as Href))} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <ExampleArt id={id as ExampleId} size={64} />
        <View style={{ flex: 1 }}>
          <Title size={24} sub={x.pageSub}>
            {w.name}
          </Title>
        </View>
      </View>

      <WhiteCard style={{ gap: 2, paddingTop: 12, paddingBottom: 8 }}>
        <CapLabel>{x.plan}</CapLabel>
        {lines.map(([icon, label, value], i) => (
          <PlanLine key={label} icon={icon} label={label} value={value} last={i === lines.length - 1} />
        ))}
      </WhiteCard>

      <WhiteCard style={{ gap: 2, paddingTop: 12, paddingBottom: 8 }}>
        <CapLabel>{x.costs(e.count, many)}</CapLabel>
        {e.costs.map(([icon, n], i) => (
          <MoneyRow key={w.costs[i]} left={w.costs[i]} right={rm(n)} icon={<Icon name={icon} size={18} color={colors.muted} />} />
        ))}
        <MoneyRow left={x.total} right={rm(batch)} bold line={false} />
      </WhiteCard>
      <PlumBox line={x.oneCosts(one, rm(cost))} big={x.priceProfit(rm(e.price), rm(profitPerItem(e.price, cost)))} right={<Icon name="coins" size={28} color={colors.white} />} />
      <Note icon="box" tone="lilac" text={x.bundle(e.bundle.n, many, rm(e.bundle.price), rm(bundleProfit(e.bundle.n, e.bundle.price, cost)))} />

      <Section label={x.advert}>
        <Says icon="mic" tint="coral" name={x.voiceNote} text={w.advert} />
      </Section>
      <Section label={x.messages}>
        {w.messages.map(([icon, name, text]) => (
          <Says key={name} icon={icon as IconName} tint={icon === 'heart' ? 'yellow' : icon === 'tag' ? 'lilac' : 'mint'} name={name} text={text} />
        ))}
      </Section>
      {id === 'mariam' && <FamilyPlan />}
    </Screen>
  );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={{ gap: 10 }}>
      <CapLabel>{label}</CapLabel>
      {children}
    </View>
  );
}

/** Words she says or sends, with their own Listen button. */
function Says({ icon, name, text, tint }: { icon: IconName; name: string; text: string; tint: Tint }) {
  return (
    <WhiteCard style={{ gap: 8, paddingTop: 12, paddingHorizontal: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, zIndex: 5 }}>
        <IconCircle icon={icon} tint={tint} size={36} iconSize={18} />
        <Text style={{ flex: 1, fontFamily: fonts[900], fontSize: 16, lineHeight: 21, color: colors.plum }}>{name}</Text>
        <ListenButton flat label={`${s.common.listen}: ${name}`} />
      </View>
      <View style={{ paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, borderTopLeftRadius: 6, backgroundColor: '#F3E6EE' }}>
        <Text style={{ fontFamily: fonts[700], fontSize: 16, lineHeight: 23, color: colors.ink }}>{text}</Text>
      </View>
    </WhiteCard>
  );
}

/** The practice family's money plan (curriculum.md section 8, Example C; the same numbers as lesson 3.1). */
function FamilyPlan() {
  const f = s.m3.family;
  const t = budgetTotals(f.income, f.costs.map((c) => c.amount));
  return (
    <WhiteCard style={{ gap: 2, paddingTop: 12, paddingBottom: 12 }}>
      <CapLabel>{s.exampleLib.family}</CapLabel>
      <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted }}>{f.incomeLine}</Text>
      <MoneyRow left={s.m3.budgetCard.moneyIn} right={rm(t.in)} bold />
      {f.costs.map((c) => (
        <MoneyRow key={c.id} left={c.name} right={rm(c.amount)} icon={<Icon name={c.icon as IconName} size={18} color={colors.muted} />} />
      ))}
      <MoneyRow left={s.m3.budgetCard.left} right={rm(t.left)} bold color={colors.plum} line={false} />
      <Text style={{ fontFamily: fonts[700], fontSize: 14, lineHeight: 19, color: colors.muted }}>{f.leftNote}</Text>
    </WhiteCard>
  );
}
