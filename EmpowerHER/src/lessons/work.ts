import { Answers, useStore, WorkKind } from '@/store';

// What kind of work she does, so the app never assumes she cooks (user decision, 22 December 2026).
// Words that change with the work live in strings/en.ts as { any, food, things, service }.

/** Pick the words for her kind of work. "any" is the neutral wording, used when the app does not know. */
export function byWork<R extends { any: unknown }>(words: R, kind?: WorkKind): R[keyof R] {
  return (kind && kind in words ? words[kind as keyof R] : words.any) as R[keyof R];
}

/** Her favourite idea's cards say what she does, when it is clear. */
function kindOfMix(mix: string[]): WorkKind | undefined {
  const has = (k: string) => mix.includes(k);
  if (has('cooking')) return 'food';
  // "Alterations and repairs" (lesson 1.2 examples) is a service.
  if (has('sewing')) return has('talking') ? 'service' : 'things';
  if (has('drawing')) return 'things';
  return ['fixing', 'children', 'organising', 'phone', 'talking'].some(has) ? 'service' : undefined;
}

/**
 * Food, things she makes, or a service. Undefined: the app does not know, so it uses neutral words.
 * What she told the app last and most clearly comes first: the service button (4.1), her shop (2.2), her idea (1.2), her cards (1.1).
 */
export function workKind(a: Answers): WorkKind | undefined {
  if (a.path === 'service') return 'service';
  const idea = a.ideas.find((i) => i.id === a.favouriteIdea);
  const fromIdea = idea && kindOfMix(idea.mix);
  switch (a.shop.category) {
    case 'food':
      return 'food';
    case 'crafts':
      return 'things';
    case 'service':
      return 'service';
    // These can be things or a service (clothes or repairs, soap or henna), so the words stay neutral unless her idea is a service.
    case 'sewing':
    case 'beauty':
    case 'other':
      return fromIdea === 'service' ? 'service' : undefined;
  }
  if (idea) return fromIdea;
  const food = a.skills.includes('cooking');
  const things = a.skills.includes('sewing') || a.skills.includes('drawing');
  return food === things ? undefined : food ? 'food' : 'things';
}

export const useWork = () => useStore((st) => workKind(st.answers));
