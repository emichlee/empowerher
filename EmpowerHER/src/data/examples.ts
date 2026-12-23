import type { IconName } from '../components/Icon';

// The numbers behind the 3 examples (curriculum.md section 8). The words are in strings/en.ts (s.examples.women).
// No other imports, so scripts/check-money.mjs can test them. TODO: check with CSB — Salma's and Hana's prices.

export type ExampleId = 'mariam' | 'salma' | 'hana';

type Example = {
  /** Costs of one batch, in RM, with an icon. Same order as the names in s.examples.women[id].costs. */
  costs: readonly (readonly [IconName, number])[];
  /** How many jars, jobs or cards the costs are for. */
  count: number;
  price: number;
  bundle: { n: number; price: number };
};

export const EXAMPLES: Record<ExampleId, Example> = {
  mariam: {
    costs: [['pot', 23], ['pot', 9], ['jar', 20], ['tag', 5], ['flame', 3], ['clock', 15]],
    count: 10,
    price: 12,
    bundle: { n: 3, price: 33 },
  },
  salma: {
    costs: [['scissors', 10], ['flash', 2], ['bus', 3], ['clock', 25]],
    count: 5,
    price: 13,
    bundle: { n: 3, price: 36 },
  },
  hana: {
    costs: [['image', 8], ['pencil', 7], ['bag', 3], ['bus', 2], ['clock', 15]],
    count: 10,
    price: 6,
    bundle: { n: 5, price: 28 },
  },
};

export const EXAMPLE_IDS = Object.keys(EXAMPLES) as ExampleId[];
