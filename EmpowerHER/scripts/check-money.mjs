// Checks the Module 3 maths against the worked examples in curriculum.md.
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

console.log(`\nAll ${n} maths checks passed.`);
