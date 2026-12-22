// Module 3 maths. The app does all the maths, so she never has to calculate on paper (curriculum.md section 5).
// Pure functions only (no imports), so scripts/check-money.mjs can test them against the worked examples.

/** Round to whole sen, so 33 - 22.5 is 10.5 and never 10.499999. */
export const sen = (n: number) => Math.round(n * 100) / 100;

/** Add up amounts. Empty or missing amounts count as 0. */
export const total = (amounts: readonly (number | undefined | null)[]) => sen(amounts.reduce<number>((a, b) => a + (b ?? 0), 0));

/** Cost of one item: cost of the batch ÷ number of items. RM75 ÷ 10 = RM7.50. */
export const costPerItem = (batchCost: number, items: number) => (items > 0 ? sen(batchCost / items) : 0);

/** Profit on one item: price − cost. RM12 − RM7.50 = RM4.50. */
export const profitPerItem = (price: number, cost: number) => sen(price - cost);

/** Profit in a week, if she sells this many. 20 jars at RM4.50 = RM90. */
export const weekProfit = (price: number, cost: number, perWeek = 20) => sen(profitPerItem(price, cost) * perWeek);

/** Profit on a bundle: bundle price − the cost of the items in it. 3 for RM33 = RM33 − RM22.50 = RM10.50. */
export const bundleProfit = (n: number, bundlePrice: number, cost: number) => sen(bundlePrice - n * cost);

/** What the buyer saves with a bundle: 3 × RM12 − RM33 = RM3. */
export const bundleSaving = (n: number, bundlePrice: number, price: number) => sen(n * price - bundlePrice);

/** A money plan: money in, money out, and what is left. */
export function budgetTotals(moneyIn: readonly (number | undefined)[], moneyOut: readonly (number | undefined)[]) {
  const inn = total(moneyIn);
  const out = total(moneyOut);
  return { in: inn, out, left: sen(inn - out) };
}

/** Two purses (3.3): sales split into the next batch, her fixed pay, and profit kept for later. */
export function splitSales(sales: number, nextBatch: number, pay: number) {
  return { business: sen(sales - pay), nextBatch, pay, later: sen(sales - nextBatch - pay) };
}

/** Round to the nearest 50 sen, an easy number. RM8.10 → RM8. */
export const roundHalf = (n: number) => sen(Math.round(n * 2) / 2);

/**
 * Hold your price (3.2): the numbers in the role play follow her price.
 * The customer asks for about 30% off; the good reply offers a bundle about 10% off.
 * The curriculum's example: a RM10 jar, "Can I pay RM7?", "3 for RM27". If she made her own bundle, the reply uses it.
 */
export function holdOffer(price: number, bundle?: { n: number; price: number }) {
  const ask = Math.max(0.5, roundHalf(price * 0.7));
  if (bundle && bundle.n > 1) return { ask, bundleN: bundle.n, bundlePrice: bundle.price };
  return { ask, bundleN: 3, bundlePrice: roundHalf(3 * price * 0.9) };
}

export type PriceLevel = 'lose' | 'zero' | 'fair' | 'high';

/**
 * Kind feedback for the profit game (curriculum.md 3.2 step 6).
 * lose: below cost. zero: profit near zero (less than 15% of the cost, at least 50 sen).
 * high: above what the market will pay (Mariam: over RM15; her own product: over 2.5 × cost).
 */
export function priceLevel(price: number, cost: number, high: number): PriceLevel {
  const profit = profitPerItem(price, cost);
  if (profit < 0) return 'lose';
  if (profit < Math.max(0.5, cost * 0.15)) return 'zero';
  if (price > high) return 'high';
  return 'fair';
}

/** "RM12", "RM7.50", "RM1,440". */
export function rm(n: number) {
  const v = sen(Math.abs(n));
  const whole = Number.isInteger(v);
  const s = whole ? String(v) : v.toFixed(2);
  const [int, dec] = s.split('.');
  const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${n < 0 ? '−' : ''}RM${withCommas}${dec ? `.${dec}` : ''}`;
}

/** Small amounts in sen, as people say them: "50 sen". RM1 and more: "RM1.50". */
export const rmOrSen = (n: number) => (Math.abs(n) < 1 ? `${Math.round(Math.abs(n) * 100)} sen` : rm(n));

/** An easy number: whole ringgit or 50 sen (curriculum.md 3.2, "Easy numbers"). */
export const isEasyNumber = (n: number) => Number.isInteger(sen(n * 2));

/** Read a typed amount: "12", "7.5", "RM 7.50", "1,200". Empty or not a number: undefined. */
export function parseAmount(text: string): number | undefined {
  const t = text.replace(/rm/gi, '').replace(/,/g, '').trim();
  if (!t) return undefined;
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 ? sen(n) : undefined;
}

/** Plural for units: jar → jars, box → boxes, piece → pieces. */
export const plural = (unit: string, n = 2) => (n === 1 ? unit : /(s|x|ch|sh)$/.test(unit) ? `${unit}es` : `${unit}s`);

/** Local date as "YYYY-MM-DD" (the small jar calendar). */
export function dayKey(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** The Monday of the week that holds this date. */
export function mondayOf(d: Date) {
  const m = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  m.setDate(m.getDate() - ((m.getDay() + 6) % 7));
  return m;
}

/** Parse "YYYY-MM-DD" as a local date. */
export function fromKey(key: string) {
  const [y, mo, d] = key.split('-').map(Number);
  return new Date(y, mo - 1, d);
}

/** The small jar challenge: 4 weeks of 7 days, from the Monday of the week she started. */
export function jarWeeks(start: string) {
  const first = mondayOf(fromKey(start));
  return Array.from({ length: 4 }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const day = new Date(first.getFullYear(), first.getMonth(), first.getDate() + w * 7 + d);
      return dayKey(day);
    }),
  );
}

/** Which week of the 4 today is in (1 to 4), or 5 when the 4 weeks are over. */
export function jarWeekNow(start: string, today: string) {
  const days = Math.round((fromKey(today).getTime() - mondayOf(fromKey(start)).getTime()) / 86400000);
  return Math.max(1, Math.floor(days / 7) + 1);
}
