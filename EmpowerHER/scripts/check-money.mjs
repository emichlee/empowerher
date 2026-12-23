// Checks the Module 3 and Module 4 maths against the worked examples in curriculum.md.
// Run from the EmpowerHER folder: node scripts/check-money.mjs   (Node 22.6+ reads the .ts file directly)
import assert from 'node:assert/strict';

import {
  holdOffer,
  roundHalf,
  budgetTotals,
  bundleProfit,
  bundleSaving,
  costPerItem,
  isEasyNumber,
  jarWeekNow,
  jarWeeks,
  parseAmount,
  plural,
  priceLevel,
  profitPerItem,
  rm,
  rmOrSen,
  splitSales,
  total,
  weekProfit,
} from '../src/lessons/m3/money.ts';
import { clampDays, CORE, dayBoxes, depositFor, endDay, launchDay, launchTasks, orderTotal, planCount, planTasks, planToday, results, resumeStart, soldLittle, stopFor, suggestView, todayTask, weeksOf } from '../src/lessons/m4/sales.ts';
import { EXAMPLES } from '../src/data/examples.ts';

let n = 0;
const check = (name, actual, expected) => {
  assert.deepEqual(actual, expected, name);
  n++;
  console.log(`ok  ${name}: ${JSON.stringify(actual)}`);
};

// Example B: Mariam's batch of 10 jars.
const batch = total([23, 9, 20, 5, 3, 15]);
check('Example B batch total (RM75)', batch, 75);
check('Cost per jar: RM75 / 10 = RM7.50', costPerItem(75, 10), 7.5);
check('Profit per jar: RM12 - RM7.50 = RM4.50', profitPerItem(12, 7.5), 4.5);
check('Week profit: 20 jars at RM12 = RM90', weekProfit(12, 7.5, 20), 90);
check('Bundle: 3 for RM33 gives RM10.50 profit', bundleProfit(3, 33, 7.5), 10.5);
check('Bundle: the buyer saves RM3', bundleSaving(3, 33, 12), 3);
check('Regular price: RM11 - RM7.50 = RM3.50', profitPerItem(11, 7.5), 3.5);
check('Profit game: at RM7 she loses 50 sen', profitPerItem(7, 7.5), -0.5);
check('Profit game words: 50 sen', rmOrSen(0.5), '50 sen');
check('Calculator example (P8): RM40 / 20 pieces = RM2', costPerItem(total([18, 6, 2, 4, 10]), 20), 2);

// Example C: the practice family.
const fam = budgetTotals([1200, 240], [600, 450, 60, 120, 50]);
check('Example C budget: in 1,440, out 1,280, left 160', fam, { in: 1440, out: 1280, left: 160 });
check('Example C words', `${rm(fam.in)} ${rm(fam.out)} ${rm(fam.left)}`, 'RM1,440 RM1,280 RM160');

// 3.3 Two purses: RM240 split into RM120 next batch, RM70 pay, RM50 later.
check('Two purses split', splitSales(240, 120, 70), { business: 170, nextBatch: 120, pay: 70, later: 50 });

// Profit game feedback for Mariam (cost RM7.50, market up to RM15).
check('RM7 is below cost', priceLevel(7, 7.5, 15), 'lose');
check('RM8 is near zero', priceLevel(8, 7.5, 15), 'zero');
check('RM12 is fair', priceLevel(12, 7.5, 15), 'fair');
check('RM18 is very high', priceLevel(18, 7.5, 15), 'high');

// Formatting and input.
check('rm(7.5)', rm(7.5), 'RM7.50');
check('rm(12)', rm(12), 'RM12');
check('parseAmount("RM 7.50")', parseAmount('RM 7.50'), 7.5);
check('parseAmount("1,200")', parseAmount('1,200'), 1200);
check('parseAmount("abc")', parseAmount('abc'), undefined);
check('Easy number RM12', isEasyNumber(12), true);
check('Not an easy number RM11.80', isEasyNumber(11.8), false);
check('Plural box', plural('box'), 'boxes');
check('Plural piece', plural('piece'), 'pieces');

// Hold your price: the role play follows her price (curriculum.md 3.2 step 8: RM10, "Can I pay RM7?", 3 for RM27).
check('Hold: RM10 jar, customer asks RM7, 3 for RM27', holdOffer(10), { ask: 7, bundleN: 3, bundlePrice: 27 });
check('Hold: RM3 piece, asks RM2, 3 for RM8', holdOffer(3), { ask: 2, bundleN: 3, bundlePrice: 8 });
check('Hold: her own bundle is used (4 for RM10)', holdOffer(3, { n: 4, price: 10 }), { ask: 2, bundleN: 4, bundlePrice: 10 });
check('Round to 50 sen: RM8.10 is RM8', roundHalf(8.1), 8);

// Small jar calendar: 4 weeks of 7 days from the Monday of the start week (Mon 21 Dec 2026).
const weeks = jarWeeks('2026-12-23');
check('Jar week 1 starts on Monday', weeks[0][0], '2026-12-21');
check('Jar has 28 days', weeks.flat().length, 28);
check('Jar last day', weeks[3][6], '2027-01-17');
check('Jar week now (week 2)', jarWeekNow('2026-12-23', '2026-12-30'), 2);
check('Jar is over after 4 weeks', jarWeekNow('2026-12-23', '2027-01-18'), 5);

// ---- Module 4: results from the order board (curriculum.md 4.3 step 2) ----
const order = (o) => ({ id: String(Math.random()), nick: 'A', day: '', sample: false, round: 1, ...o });
// 8 sold at RM12, cost RM7.50: RM96 in, RM60 cost, RM36 profit.
const eight = [order({ qty: 2, total: 24, stage: 'done', paid: true }), order({ qty: 3, total: 36, stage: 'done', paid: true }), order({ qty: 3, total: 36, stage: 'done', paid: true })];
const r8 = results(eight, 7.5);
check('Results: 8 sold', r8.sold, 8);
check('Results: money in RM96', r8.moneyIn, 96);
check('Results: cost 8 x RM7.50 = RM60', r8.cost, 60);
check('Results: profit RM36', r8.profit, 36);
check('Results: nothing unpaid', r8.notPaidTotal, 0);
// Paid means the money is really there: an unpaid order adds to "sold" but not to "money in".
const mixed = [...eight, order({ nick: 'Lina', qty: 1, total: 12, stage: 'ready', paid: false }), order({ qty: 2, total: 24, stage: 'new', paid: false })];
const rm2 = results(mixed, 7.5);
check('Results: a Ready order is not sold yet', rm2.sold, 8);
check('Results: unpaid orders add no money', rm2.moneyIn, 96);
check('Results: not paid yet (Lina, 1 jar)', rm2.notPaid, [{ nick: 'Lina', qty: 1, total: 12 }]);
const owed = results([order({ qty: 2, total: 24, stage: 'done', paid: false })], 7.5);
check('Results: handed over, not paid: cost but no money in', [owed.sold, owed.moneyIn, owed.cost, owed.profit], [2, 0, 15, -15]);
check('Results: empty board', results([], 7.5), { sold: 0, moneyIn: 0, cost: 0, profit: 0, notPaid: [], notPaidTotal: 0 });
check('Sold little: 0 of 10', soldLittle(0, 10), true);
check('Sold little: 3 of 10', soldLittle(3, 10), true);
check('Not little: 8 of 10', soldLittle(8, 10), false);

// Order totals: her price, and her bundle where it fits (3 for RM33).
check('Order: 2 jars at RM12 = RM24', orderTotal(2, 12), 24);
check('Order: 4 jars with 3 for RM33 = RM45', orderTotal(4, 12, { n: 3, price: 33 }), 45);
check('Order: 6 jars with 3 for RM33 = RM66', orderTotal(6, 12, { n: 3, price: 33 }), 66);
check('Deposit: half of RM240 (20 jars) = RM120', depositFor(orderTotal(20, 12)), 120);
check('Deposit: half of RM120 = RM60', depositFor(120), 60);

// Launch length: 2 weeks from Tue 22 Dec 2026 ends on Mon 4 Jan 2027; slider stops.
check('Launch: 2 weeks from 22 Dec ends 4 Jan', endDay('2026-12-22', 14), '2027-01-04');
check('Launch: 3 days from 22 Dec ends 24 Dec', endDay('2026-12-22', 3), '2026-12-24');
check('Launch: 2 weeks is stop 1', stopFor(14), 1);
check('Launch: 8 weeks is "My own"', stopFor(56), 6);
check('Launch: 10 days is "My own"', stopFor(10), 6);
check('Launch: at least 3 days', clampDays(1), 3);
check('Launch: at most 12 weeks', clampDays(100), 84);

// Launch tasks spread over her time (curriculum.md section 6, "How the time frame changes the tasks").
const kinds = (d) => launchTasks(d).map((t) => t.kind);
const lastDay = (d) => Math.max(...launchTasks(d).map((t) => t.day));
check('Tasks: 1 week = the 10 core tasks', kinds(7), [...CORE]);
check('Tasks: 1 week, 1 or 2 a day', [0, 1, 2, 3, 4, 5, 6].map((d) => launchTasks(7).filter((t) => t.day === d).length), [1, 2, 1, 2, 1, 2, 1]);
check('Tasks: 2 weeks = 10 core + post again and follow up', kinds(14), [...CORE.slice(0, 9), 'week2Post', 'week2Follow', 'count']);
check('Tasks: 2 weeks, the extras are in week 2', launchTasks(14).filter((t) => t.kind.startsWith('week2')).every((t) => t.day >= 7), true);
check('Tasks: under 1 week = tasks 1, 2, 3, 5, 6, 10', kinds(4), ['advert', 'post', 'batch', 'handOver', 'ask', 'count']);
check('Tasks: 4 weeks = 2 weeks, then 3 + 2 small tasks, then count', kinds(28).slice(11), ['postTwice', 'follow2', 'updateBoard', 'postTwice', 'addProud', 'count']);
check('Tasks: the last task is on the last day (4 weeks)', lastDay(28), 27);
check('Tasks: the last task is on the last day (8 weeks)', [launchTasks(56).at(-1).kind, lastDay(56)], ['count', 55]);
check('Tasks: keys are unique (12 weeks)', new Set(launchTasks(84).map((t) => t.key)).size, launchTasks(84).length);
check('Tasks: days never go backwards (17 days)', launchTasks(17).every((t, i, l) => i === 0 || t.day >= l[i - 1].day), true);
// A missed day is never a failure: today's task is the first one not ticked.
check('Today: day 5, nothing ticked, still task 1', todayTask(launchTasks(14), {}, 5).task.kind, 'advert');
check('Today: ticked ahead is "coming up"', todayTask(launchTasks(14), { advert: 1, post: 1 }, 0), { task: launchTasks(14)[2], early: true });
check('Today: all ticked', todayTask(launchTasks(3), Object.fromEntries(launchTasks(3).map((t) => [t.key, 1])), 2), undefined);
check('Launch day 5', launchDay('2026-12-22', '2026-12-27'), 5);
check('Launch day stays put while paused', launchDay('2026-12-22', '2026-12-30', '2026-12-25'), 3);
check('Resume after a 4-day pause moves the start on', resumeStart('2026-12-22', '2026-12-25', '2026-12-29'), '2026-12-26');

// Her own round plan (4.4). 22 December 2026 is a Tuesday (2). 0 = Sunday.
const st = (id) => ({ id, text: id });
const TUE = '2026-12-22';
check('Round: 5 days from Tuesday = 5 day boxes', dayBoxes(5, TUE), [2, 3, 4, 5, 6]);
check('Round: 6 weeks = 7 day boxes', dayBoxes(42, TUE), [2, 3, 4, 5, 6, 0, 1]);
check('Round: weeks in 5 days, 10 days, 6 weeks', [weeksOf(5), weeksOf(10), weeksOf(42)], [1, 2, 6]);
check('Round: the app suggests days for 2 weeks, weeks for 4', [suggestView(14), suggestView(28)], ['day', 'week']);
const plan = { view: 'both', day: { 2: [st('post')], 6: [st('sell')] }, week: { 0: [st('ask')], 1: [st('count')] } };
const where = (list) => list.map((t) => [t.step.id, t.kind, t.day]);
check('Round: both, 2 weeks: day steps come back each week', where(planTasks(plan, 14, TUE)), [['ask', 'week', 0], ['post', 'day', 0], ['sell', 'day', 4], ['count', 'week', 7], ['post', 'day', 7], ['sell', 'day', 11]]);
check('Round: day by day shows no week steps', where(planTasks({ ...plan, view: 'day' }, 5, TUE)), [['post', 'day', 0], ['sell', 'day', 4]]);
check('Round: week by week shows no day steps', where(planTasks({ ...plan, view: 'week' }, 14, TUE)), [['ask', 'week', 0], ['count', 'week', 7]]);
check('Round: started 2 days late, no step is lost', where(planTasks({ ...plan, view: 'day' }, 3, '2026-12-24')), [['sell', 'day', 2], ['post', 'day', 2]]);
check('Round: an empty plan is fine', planTasks({ view: 'both', day: {}, week: {} }, 14, TUE), []);
const all = planTasks(plan, 14, TUE);
check('Round: keys are unique', new Set(all.map((t) => t.key)).size, all.length);
// Paused on Thursday for 3 days: the days move on, and the ticks still belong to the same steps.
check('Round: keys stay the same after a pause', planTasks(plan, 14, '2026-12-25').map((t) => t.key).sort(), all.map((t) => t.key).sort());
const now = (ticks, day) => { const t = planToday(all, ticks, day); return [where(t.today), where(t.thisWeek), where(t.earlier), t.next?.step.id]; };
check('Round: day 1', now({}, 0), [[['post', 'day', 0]], [['ask', 'week', 0]], [], 'sell']);
check('Round: day 3, nothing for today, the first step is still open', now({}, 2), [[], [['ask', 'week', 0]], [['post', 'day', 0]], 'sell']);
check('Round: week 2, an open week step stays, old day steps go', now({ 'sell-w0': 1 }, 7), [[['post', 'day', 7]], [['count', 'week', 7]], [['ask', 'week', 0]], 'sell']);
check('Round: steps done', planCount(all, { 'post-w0': 1, 'ask-w0': 1, other: 1 }), { done: 2, of: 6 });

// The 3 examples (curriculum.md section 8, and src/data/examples.ts). The adverts say the same prices.
const example = ({ costs, count, price, bundle }) => {
  const batch = total(costs.map(([, rm]) => rm));
  const one = costPerItem(batch, count);
  return { batch, one, profit: profitPerItem(price, one), bundle: bundleProfit(bundle.n, bundle.price, one), saves: bundleSaving(bundle.n, bundle.price, price) };
};
check('Example: Mariam, 10 jars at RM12, 3 for RM33', example(EXAMPLES.mariam), { batch: 75, one: 7.5, profit: 4.5, bundle: 10.5, saves: 3 });
check('Example: Salma, 5 jobs at RM13, 3 for RM36', example(EXAMPLES.salma), { batch: 40, one: 8, profit: 5, bundle: 12, saves: 3 });
check('Example: Hana, 10 cards at RM6, 5 for RM28', example(EXAMPLES.hana), { batch: 35, one: 3.5, profit: 2.5, bundle: 10.5, saves: 2 });
check('Example: the practice family has RM160 left', budgetTotals([1200, 240], [600, 450, 120, 60, 50]), { in: 1440, out: 1280, left: 160 });

console.log(`\nAll ${n} maths checks passed.`);
