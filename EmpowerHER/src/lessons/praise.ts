import { s } from '@/strings';
import { Answers, LessonId, lookBack, ModuleN } from '@/store';

import { KIT } from './kit';

// Praise is always true: it names only what she really made or did, never what she skipped.

const joinAnd = (list: string[]) => (list.length < 2 ? (list[0] ?? '') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);

// Things a lesson makes that need a closer look than "is it in her kit?".
const REALLY_MADE: Record<string, (a: Answers) => boolean> = {
  voice: (a) => !!a.introRecording,
  budget: (a) => Object.keys(a.myPlan).length > 0,
  priceSheet: (a) => !!a.priceSheet.saved && a.priceSheet.price !== undefined && !a.priceSheet.mariam,
  proudWall: (a) => a.proud.length > 0,
};

/** The line on "Lesson done!": well done, and where to find what she made. */
export function doneText(id: LessonId, a: Answers): string {
  const learn = a.path === 'learn';
  const base = (learn && s.lesson.doneLearn[id]) || s.lesson.doneText[id];
  if (id === '3.3') return a.jar.start ? s.lesson.jarOnHome : base;
  // 4.3 makes a results card and a proud wall, or a "What I learned" card.
  const other = lookBack(a) === 'learning' ? ['results', 'proudWall'] : ['learned'];
  const canMake = KIT.filter((k) => k.lesson === id && s.lesson.things[k.id] && !other.includes(k.id));
  const made = canMake.filter((k) => k.count(a) !== null && (REALLY_MADE[k.id]?.(a) ?? true));
  if (made.length) return s.lesson.inKit(joinAnd(made.map((k) => s.lesson.things[k.id][0])), made.length > 1 || s.lesson.things[made[0].id][1]);
  // She skipped the making: that is fine, and she can come back.
  return canMake.length ? `${base} ${s.lesson.addLater}` : base;
}

/** Did she sell to a real customer (any round), practise ("I'm learning for now"), or try? */
export function sellingDone(a: Answers): 'sold' | 'practised' | 'tried' {
  // Round 0 is the practice board in 4.2.
  if (a.orders.some((o) => !o.sample && o.round > 0 && o.stage === 'done')) return 'sold';
  return lookBack(a) === 'learning' ? 'practised' : 'tried';
}

const B = s.badge.says;

/** The badge words: one short sentence for each thing she did in the module. */
export function badgeText(m: ModuleN, a: Answers): string {
  if (m === 1) {
    const own = [a.skills.length > 0 && B.strengths, a.ideas.length > 0 && B.idea, !!a.firstStep.step && B.firstStep].filter(Boolean);
    return [...own, own.length < 3 && B.talked].filter(Boolean).join(' ');
  }
  if (m === 2) {
    const have: string[] = [];
    if (a.shop.name || a.shop.product) have.push(B.shop);
    if (Object.values(a.photos).some(Boolean)) have.push(B.photos);
    if (a.poster.saved) have.push(B.poster);
    // "You have a shop, photos and a poster."
    return [B.phone, a.scam.some(Boolean) && B.scam, have.length > 0 && B.have(joinAnd(have))].filter(Boolean).join(' ');
  }
  // "You know where your money goes" only when no line is unknown to her.
  const knows = Object.keys(a.myPlan).length > 0 && !Object.values(a.myPlanLeftOut ?? {}).includes('unknown');
  if (m === 3) return [knows ? B.moneyMine : B.money, B.price, !!a.jar.start && B.jar, a.wallet.length > 0 && B.pay].filter(Boolean).join(' ');
  const learn = lookBack(a) === 'learning';
  return [learn ? B.plannedLearn : B.planned, B[sellingDone(a)], (learn ? a.learnNext : a.nextStep) ? B.nextStep : B.learned].join(' ');
}

/** "You planned, sold and learned." or practised, or tried. */
export const didText = (a: Answers) => s.m4.thenNow.did[sellingDone(a)];
