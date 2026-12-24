import type { Href } from 'expo-router';

import { useStore } from '@/store';

import { ONLINE, WEB_ACCOUNTS } from './config';
import { useOnline } from './store';

export * from './api';
export * from './config';
export * from './store';
export * from './sync';

/** The set-up pages she still needs, in order: account (web test version), nickname, sharing. Then `done`. */
export function nextSetup(done: Href): Href {
  const on = useOnline.getState();
  if (WEB_ACCOUNTS && !on.account && !on.withoutAccount) return '/account';
  if (!useStore.getState().onboarded) return '/setup';
  if (ONLINE && on.share === undefined) return '/share';
  return done;
}
