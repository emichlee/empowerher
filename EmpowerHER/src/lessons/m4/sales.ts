import type { Order, PlanStep, RoundPlan } from '../../store';

// Pure functions for Module 4 (curriculum.md section 6). Checked by scripts/check-money.mjs.
// No imports apart from types, so Node can load this file directly. (sen, dayKey and fromKey are the same as in m3/money.ts.)

const sen = (n: number) => Math.round(n * 100) / 100;
const p2 = (n: number) => String(n).padStart(2, '0');
const dayKey = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const fromKey = (key: string) => {
  const [y, mo, d] = key.split('-').map(Number);
  return new Date(y, mo - 1, d);
};

// ---- Orders and results (4.2 and 4.3) ----

/** The total for an order: her bundle where it fits, the rest at her price. "3 for RM33": 4 jars = RM33 + RM12. */
export function orderTotal(qty: number, price: number, bundle?: { n: number; price: number }) {
  if (qty <= 0 || price < 0) return 0;
  if (bundle && bundle.n > 1 && bundle.price > 0) {
    const sets = Math.floor(qty / bundle.n);
    return sen(sets * bundle.price + (qty - sets * bundle.n) * price);
  }
  return sen(qty * price);
}

/** Half first for a big order (4.2 step 5). */
export const depositFor = (total: number) => sen(total / 2);

export type Results = {
  /** Items handed over (orders in Done). */
  sold: number;
  /** Money from paid orders only: paid means the money is really there. */
  moneyIn: number;
  /** Items sold × her cost per item (3.2). */
  cost: number;
  profit: number;
  /** Orders handed over or ready, but not paid yet (a gentle reminder). */
  notPaid: { nick: string; qty: number; total: number }[];
  notPaidTotal: number;
};

/** Add up the order board (4.3 step 2). */
export function results(orders: readonly Order[], costPerItem: number): Results {
  const sold = orders.filter((o) => o.stage === 'done').reduce((n, o) => n + o.qty, 0);
  const moneyIn = sen(orders.filter((o) => o.paid).reduce((n, o) => n + o.total, 0));
  const cost = sen(sold * costPerItem);
  const notPaid = orders.filter((o) => !o.paid && o.stage !== 'new').map((o) => ({ nick: o.nick, qty: o.qty, total: o.total }));
  return { sold, moneyIn, cost, profit: sen(moneyIn - cost), notPaid, notPaidTotal: sen(notPaid.reduce((n, o) => n + o.total, 0)) };
}

/** "Sold little": nothing, or less than a third of her goal. Then 4.3 says this is normal and goes to keep, stop, try. */
export const soldLittle = (sold: number, goal: number) => sold === 0 || (goal > 0 && sold < goal / 3);

// ---- Launch length (4.1 step 7) ----

export const MIN_DAYS = 3;
export const MAX_DAYS = 84;
/** Slider stops: 1 to 6 weeks, then "My own". */
export const WEEK_STOPS = [1, 2, 3, 4, 5, 6] as const;

export const clampDays = (d: number) => Math.min(MAX_DAYS, Math.max(MIN_DAYS, Math.round(d)));

/** The slider stop for a length: 0 to 5 for 1 to 6 weeks, 6 for her own length. */
export const stopFor = (days: number) => (days % 7 === 0 && days / 7 >= 1 && days / 7 <= 6 ? days / 7 - 1 : 6);

/** The last day of a launch that starts on `start` (inclusive): 2 weeks from Tue 22 Dec ends on Mon 4 Jan. */
export function endDay(start: string, days: number) {
  const d = fromKey(start);
  d.setDate(d.getDate() + days - 1);
  return dayKey(d);
}

/** Whole days from a to b ("YYYY-MM-DD"). */
export function daysBetween(a: string, b: string) {
  return Math.round((fromKey(b).getTime() - fromKey(a).getTime()) / 86400000);
}

export function addDays(key: string, n: number) {
  const d = fromKey(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

// ---- Launch tasks (curriculum.md section 6, "Launch") ----

/** The 10 core tasks, in order, then the small extra tasks. */
export const CORE = ['advert', 'post', 'batch', 'orders', 'handOver', 'ask', 'followUp', 'postAgain', 'proud', 'count'] as const;
export const EXTRA = ['week2Post', 'week2Follow', 'postTwice', 'follow2', 'updateBoard', 'addProud'] as const;
export type TaskKind = (typeof CORE)[number] | (typeof EXTRA)[number];
/** One task on a day of the launch (day 0 is the first day). key is unique in the plan. */
export type LaunchTask = { key: string; kind: TaskKind; day: number };

/** Spread tasks evenly from the first day to the last, so the last task is on the last day. */
function spread(kinds: readonly TaskKind[], days: number, from = 0): LaunchTask[] {
  const n = kinds.length;
  return kinds.map((kind, i) => ({ key: kind, kind, day: from + (n === 1 ? days - 1 : Math.round((i * (days - 1)) / (n - 1))) }));
}

/**
 * Her daily tasks over her chosen time:
 * - under 1 week: tasks 1, 2, 3, 5, 6 and 10 only;
 * - 1 week to under 2: the 10 core tasks, about 1 or 2 a day;
 * - 2 weeks: the 10 core tasks spread out, plus "Post again" and "Follow up" in week 2;
 * - longer: the same in the first 2 weeks, then 2 or 3 small tasks each extra week, and "Count what's left" on the last day.
 */
export function launchTasks(days: number): LaunchTask[] {
  const d = clampDays(days);
  if (d < 7) return spread(['advert', 'post', 'batch', 'handOver', 'ask', 'count'], d);
  if (d < 14) return spread(CORE, d);
  const two: TaskKind[] = [...CORE.slice(0, 9), 'week2Post', 'week2Follow'];
  if (d === 14) return spread([...two, 'count'], 14);
  const plan = spread(two, 14);
  // Extra weeks: 3 small tasks in odd weeks, 2 in even weeks, spread over the days that week has.
  for (let w = 0, from = 14; from < d - 1; w++, from += 7) {
    const len = Math.min(7, d - 1 - from);
    const kinds: TaskKind[] = w % 2 === 0 ? ['postTwice', 'follow2', 'updateBoard'] : ['postTwice', 'addProud'];
    const take = kinds.slice(0, Math.max(1, Math.min(kinds.length, len)));
    take.forEach((kind, i) => plan.push({ key: `${kind}-${w + 3}`, kind, day: from + Math.floor((i * len) / take.length) }));
  }
  plan.push({ key: 'count', kind: 'count', day: d - 1 });
  return plan;
}

/**
 * Today's task: the first one she hasn't ticked, so a missed day is never a failure (she picks up where she is).
 * Before its day comes, it is shown as "coming up".
 */
export function todayTask(tasks: readonly LaunchTask[], ticked: Readonly<Record<string, unknown>>, dayIndex: number) {
  const task = tasks.find((t) => !ticked[t.key]);
  return task ? { task, early: task.day > dayIndex } : undefined;
}

/** Which day of the launch it is (0 = first day), counting pauses. */
export function launchDay(start: string, today: string, pausedOn?: string) {
  return Math.max(0, daysBetween(start, pausedOn ?? today));
}

/** After a pause, the launch moves on by the days she paused, so nothing is missed. */
export const resumeStart = (start: string, pausedOn: string, today: string) => addDays(start, Math.max(0, daysBetween(pausedOn, today)));

// ---- Her own round plan (4.4 "Do another round"; user decision, 22 December 2026) ----
// From round 2 she writes the plan. The app gives the template: a box for each day, for each week, or both.

/** How many weeks a round touches: 5 days = 1, 2 weeks = 2, 10 days = 2. */
export const weeksOf = (days: number) => Math.ceil(clampDays(days) / 7);

/** The app suggests one way to plan: day by day for up to 2 weeks, week by week for longer. */
export const suggestView = (days: number): 'day' | 'week' => (days <= 14 ? 'day' : 'week');

/** The day boxes, first day first: 5 days from a Tuesday = Tue to Sat. A round over 1 week has 7 boxes, which come back every week. 0 = Sunday. */
export function dayBoxes(days: number, start: string): number[] {
  const first = fromKey(start).getDay();
  return Array.from({ length: Math.min(7, clampDays(days)) }, (_, i) => (first + i) % 7);
}

/** One step of her plan on one day (or in one week). key is unique, and stays the same if the round is paused and moves on. */
export type PlanTask = { key: string; step: PlanStep; kind: 'day' | 'week'; day: number; week: number };

/** Every step in the round, in order. */
export function planTasks(plan: Pick<RoundPlan, 'day' | 'week' | 'view'>, days: number, start: string): PlanTask[] {
  const d = clampDays(days);
  const first = fromKey(start).getDay();
  const out: PlanTask[] = [];
  const boxes = dayBoxes(d, start);
  for (let w = 0; w < weeksOf(d); w++) {
    if (plan.view !== 'day') for (const step of plan.week[w] ?? []) out.push({ key: `${step.id}-w${w}`, step, kind: 'week', day: w * 7, week: w });
    if (plan.view === 'week') continue;
    for (let i = 0; i < 7 && w * 7 + i < d; i++) for (const step of plan.day[(first + i) % 7] ?? []) out.push({ key: `${step.id}-w${w}`, step, kind: 'day', day: w * 7 + i, week: w });
  }
  // A short round that starts later than she planned: steps for a day outside the round move to the last day, so none is lost.
  if (plan.view !== 'week' && d < 7)
    for (let wd = 0; wd < 7; wd++) if (!boxes.includes(wd)) for (const step of plan.day[wd] ?? []) out.push({ key: `${step.id}-w0`, step, kind: 'day', day: d - 1, week: 0 });
  return out;
}

/**
 * What to show on Home: today's steps, this week's steps, and earlier steps that are still open (she can do them or leave them).
 * With nothing for today, "next" is the next step to come.
 */
export function planToday(tasks: readonly PlanTask[], ticked: Readonly<Record<string, unknown>>, dayIndex: number) {
  const week = Math.floor(dayIndex / 7);
  const today = tasks.filter((t) => t.kind === 'day' && t.day === dayIndex);
  const thisWeek = tasks.filter((t) => t.kind === 'week' && t.week === week);
  const earlier = tasks.filter((t) => !ticked[t.key] && (t.kind === 'day' ? t.day < dayIndex && t.day > dayIndex - 7 : t.week < week));
  const next = tasks.find((t) => !ticked[t.key] && (t.kind === 'day' ? t.day > dayIndex : t.week > week));
  return { today, thisWeek, earlier, next };
}

/** How many steps are in the plan, and how many she has ticked. */
export const planCount = (tasks: readonly PlanTask[], ticked: Readonly<Record<string, unknown>>) => ({ done: tasks.filter((t) => ticked[t.key]).length, of: tasks.length });
